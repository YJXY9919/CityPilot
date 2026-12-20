/**
 * 校验主数据源 src/data/places.json 的完整性与合法性。
 * 用法：npm run data:validate（npm run build 前会自动执行）。
 * 校验项：id 唯一、必填字段、分类合法、标签类型、评分范围、坐标范围与成对、图片路径存在。
 */
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const root = path.resolve(__dirname, '..')

const placesPath = path.join(root, 'src', 'data', 'places.json')
const publicDir = path.join(root, 'public')

const VALID_CATEGORIES = ['学习', '美食', '摄影', '运动', '放松']
// 武汉市大致经纬度范围（留足余量）
const LNG_RANGE = [113.5, 115.1]
const LAT_RANGE = [29.9, 31.4]

const places = JSON.parse(fs.readFileSync(placesPath, 'utf-8'))
const errors = []
const ids = new Set()

function err(idx, field, msg) {
  errors.push(`#${idx} ${field}: ${msg}`)
}

places.forEach((p, i) => {
  const idx = p.id ?? `(index ${i})`

  if (typeof p.id !== 'number' || !Number.isInteger(p.id) || p.id <= 0) {
    err(idx, 'id', '必须为正整数')
  } else if (ids.has(p.id)) {
    err(idx, 'id', '重复')
  } else {
    ids.add(p.id)
  }

  if (!p.name || typeof p.name !== 'string') err(idx, 'name', '必填字符串')
  if (!VALID_CATEGORIES.includes(p.category)) err(idx, 'category', `非法分类「${p.category}」，允许：${VALID_CATEGORIES.join('/')}`)
  if (!Array.isArray(p.tags) || !p.tags.every((t) => typeof t === 'string')) err(idx, 'tags', '必须为字符串数组')
  if (typeof p.description !== 'string' || !p.description.trim()) err(idx, 'description', '必填字符串')

  const hasLng = p.longitude != null
  const hasLat = p.latitude != null
  if (hasLng !== hasLat) {
    err(idx, 'coordinates', '经纬度必须成对出现或同时为空')
  } else if (hasLng) {
    if (!(p.longitude >= LNG_RANGE[0] && p.longitude <= LNG_RANGE[1])) err(idx, 'longitude', `超出武汉范围 ${p.longitude}`)
    if (!(p.latitude >= LAT_RANGE[0] && p.latitude <= LAT_RANGE[1])) err(idx, 'latitude', `超出武汉范围 ${p.latitude}`)
  }

  if (p.rating != null && (typeof p.rating !== 'number' || p.rating < 0 || p.rating > 5)) {
    err(idx, 'rating', '必须为 0–5 的数字或 null')
  }

  if (p.image) {
    const imgPath = path.join(publicDir, p.image)
    if (!fs.existsSync(imgPath)) err(idx, 'image', `图片不存在 ${p.image}`)
  }
})

// === 与地图图层 features.geojson 的一致性校验 ===
const geoPath = path.join(root, 'public', 'data', 'features.geojson')
if (!fs.existsSync(geoPath)) {
  errors.push(`features.geojson: 文件不存在 ${geoPath}`)
} else {
  let geo
  try {
    geo = JSON.parse(fs.readFileSync(geoPath, 'utf-8'))
  } catch (e) {
    errors.push(`features.geojson: 解析失败 ${e.message}`)
  }
  if (geo) {
    const geoIds = new Set()
    ;(geo.features ?? []).forEach((f) => {
      const gid = f.properties?.id
      if (typeof gid !== 'number' || !Number.isInteger(gid) || gid <= 0) {
        errors.push(`features.geojson: 要素「${f.properties?.name ?? '?'}」id 非法`)
      } else if (geoIds.has(gid)) {
        errors.push(`features.geojson: id ${gid} 重复`)
      } else {
        geoIds.add(gid)
      }
      if (!f.properties?.name) errors.push(`features.geojson: id ${gid} 缺少 name`)
      if (!f.properties?.description) errors.push(`features.geojson: id ${gid} 缺少 description`)
    })

    const byId = new Map((geo.features ?? []).map((f) => [f.properties.id, f]))
    places.forEach((p) => {
      if (p.longitude == null || p.latitude == null) return // 无坐标点位不上地图
      const f = byId.get(p.id)
      if (!f) {
        errors.push(`#${p.id} ${p.name}: 有坐标但未出现在 features.geojson`)
        return
      }
      const [lng, lat] = f.geometry?.coordinates ?? []
      if (lng == null || lat == null) {
        errors.push(`#${p.id} ${p.name}: 图层要素缺少坐标`)
      } else if (Math.abs(lng - p.longitude) > 0.0005 || Math.abs(lat - p.latitude) > 0.0005) {
        errors.push(`#${p.id} ${p.name}: 图层坐标与主表不一致 (${lng}, ${lat})`)
      }
      if (f.properties.name !== p.name) {
        errors.push(`#${p.id}: 图层名称「${f.properties.name}」与主表「${p.name}」不一致`)
      }
    })
  }
}

if (errors.length) {
  console.error(`[data:validate] 校验失败，共 ${errors.length} 个问题：`)
  errors.forEach((e) => console.error('  - ' + e))
  process.exit(1)
}

console.log(`[data:validate] 校验通过：${places.length} 条地点，id 唯一，字段、坐标与地图图层一致。`)
