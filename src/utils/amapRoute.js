/**
 * 高德步行路径规划封装（纯静态前端直连）
 *
 * 输入/输出均为项目统一的 WGS-84 经纬度 [lng, lat]（EPSG:4326）。
 * 内部完成 WGS→GCJ 纠偏、调用高德 walking 接口、解析道路 polyline、GCJ→WGS 回纠。
 *
 * 注意：
 * - 高德 Web 服务 key 经 VITE_AMAP_KEY 注入；纯静态打包后 key 会内联进客户端 bundle，
 *   需在高德控制台为该 key 配置域名白名单与配额限额。
 * - 一条 n 个点的路线串行发起 n-1 次步行规划请求，段间节流，同一起终点对在会话内缓存。
 * - 触发短时 QPS 限流时退避重试一次；日配额超限或某段无法规划则抛错，由调用方回退直线。
 */

import { wgs84ToGcj02, gcj02ToWgs84 } from './coord.js'

const AMAP_KEY = import.meta.env.VITE_AMAP_KEY || ''
const WALKING_URL = 'https://restapi.amap.com/v3/direction/walking'

/** 相邻段之间的节流间隔（毫秒），规避免费账号低 QPS */
const SEGMENT_GAP_MS = 300
/** 限流退避等待（毫秒），重试一次 */
const RETRY_BACKOFF_MS = 600

/** 短时 QPS / 频次类错误，可退避重试；日配额超限不在此列 */
const RETRYABLE_RE = /(QPS_HAS_EXCEEDED|ACCESS_TOO_FREQUENT)/

/** 起终点对缓存：key -> { points, distance, duration } */
const segmentCache = new Map()

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms))

/** 解析高德 polyline："lng,lat;lng,lat" -> [[lng,lat], ...] */
function parsePolyline(polyline) {
  return polyline
    .split(';')
    .map((pt) => {
      const [lng, lat] = pt.split(',').map(Number)
      return [lng, lat]
    })
    .filter(([lng, lat]) => Number.isFinite(lng) && Number.isFinite(lat))
}

/** 单次相邻段规划（不含重试与缓存） */
async function fetchSegment(wgsFrom, wgsTo) {
  const [flng, flat] = wgs84ToGcj02(wgsFrom[0], wgsFrom[1])
  const [tlng, tlat] = wgs84ToGcj02(wgsTo[0], wgsTo[1])

  if (!AMAP_KEY) throw new Error('未配置 VITE_AMAP_KEY')

  const url =
    `${WALKING_URL}?origin=${flng.toFixed(6)},${flat.toFixed(6)}` +
    `&destination=${tlng.toFixed(6)},${tlat.toFixed(6)}&key=${encodeURIComponent(AMAP_KEY)}`

  const res = await fetch(url)
  if (!res.ok) throw new Error(`高德请求失败 HTTP ${res.status}`)
  const data = await res.json()

  if (data.status !== '1' || !data.route || !data.route.paths || !data.route.paths.length) {
    const info = data.info || '高德未返回可行走路线'
    const err = new Error(`${info}${data.infocode ? `（${data.infocode}）` : ''}`)
    err.retryable = RETRYABLE_RE.test(info)
    throw err
  }

  const path = data.route.paths[0]
  const gcjPoints = []
  for (const step of path.steps || []) {
    if (step.polyline) gcjPoints.push(...parsePolyline(step.polyline))
  }
  if (!gcjPoints.length) throw new Error('路线几何为空')

  const wgsPoints = gcjPoints.map(([lng, lat]) => gcj02ToWgs84(lng, lat))
  return {
    points: wgsPoints,
    distance: Number(path.distance) || 0,
    duration: Number(path.duration) || 0
  }
}

/** 规划单个相邻段（带缓存与限流退避重试） */
async function planOneSegment(wgsFrom, wgsTo) {
  const [flng, flat] = wgs84ToGcj02(wgsFrom[0], wgsFrom[1])
  const [tlng, tlat] = wgs84ToGcj02(wgsTo[0], wgsTo[1])
  const cacheKey = `${flng.toFixed(6)},${flat.toFixed(6)}->${tlng.toFixed(6)},${tlat.toFixed(6)}`
  if (segmentCache.has(cacheKey)) return segmentCache.get(cacheKey)

  let result
  try {
    result = await fetchSegment(wgsFrom, wgsTo)
  } catch (err) {
    if (err.retryable) {
      await sleep(RETRY_BACKOFF_MS)
      result = await fetchSegment(wgsFrom, wgsTo) // 仍失败则抛出，由上层兜底
    } else {
      throw err
    }
  }

  segmentCache.set(cacheKey, result)
  return result
}

/**
 * 沿真实道路规划整条观光路线。
 * @param {Array<[number,number]>} wgsPath WGS-84 有序经纬度路径（4326）
 * @returns {Promise<{points:Array<[number,number]>, distance:number, duration:number}>}
 *   points 为沿道路的 WGS-84 坐标串；distance 单位米，duration 单位秒。
 */
export async function planWalkingRoute(wgsPath) {
  if (!AMAP_KEY) throw new Error('未配置 VITE_AMAP_KEY')
  if (wgsPath.length < 2) {
    return { points: wgsPath, distance: 0, duration: 0 }
  }

  const allPoints = []
  let totalDistance = 0
  let totalDuration = 0

  for (let i = 0; i < wgsPath.length - 1; i++) {
    if (i > 0) await sleep(SEGMENT_GAP_MS) // 段间节流，避免突发 QPS
    const seg = await planOneSegment(wgsPath[i], wgsPath[i + 1])
    // 相邻段首尾相接，去掉与上一段重复的收尾点，避免坐标串折返
    if (i > 0 && allPoints.length) seg.points.shift()
    allPoints.push(...seg.points)
    totalDistance += seg.distance
    totalDuration += seg.duration
  }

  return { points: allPoints, distance: totalDistance, duration: totalDuration }
}
