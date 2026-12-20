/**
 * 从主数据源 src/data/places.json 派生地图图层 public/data/features.geojson。
 * 用法：npm run data:build
 * - 仅收录经纬度齐全的点位；无坐标条目不上地图，但仍可在卡片/详情页展示。
 * - 追加 src/data/geo-extras.json 中的非点位要素（Polygon / 聚合 Point）。
 */
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const root = path.resolve(__dirname, '..')

const placesPath = path.join(root, 'src', 'data', 'places.json')
const extrasPath = path.join(root, 'src', 'data', 'geo-extras.json')
const outPath = path.join(root, 'public', 'data', 'features.geojson')

const places = JSON.parse(fs.readFileSync(placesPath, 'utf-8'))
const extras = JSON.parse(fs.readFileSync(extrasPath, 'utf-8'))

const features = places
  .filter((p) => p.longitude != null && p.latitude != null)
  .map((p) => ({
    type: 'Feature',
    properties: {
      id: p.id,
      name: p.name,
      category: p.category,
      theme: p.theme ?? '',
      tags: p.tags ?? [],
      description: p.description ?? ''
    },
    geometry: {
      type: 'Point',
      coordinates: [p.longitude, p.latitude]
    }
  }))

// 为附加要素分配续接主表的稳定 id（自身已带 id 则保留）
const maxId = places.reduce((m, p) => Math.max(m, p.id ?? 0), 0)
const extrasWithId = extras.map((f, i) => ({
  ...f,
  properties: { id: f.properties?.id ?? maxId + i + 1, ...f.properties }
}))

const featureCollection = {
  type: 'FeatureCollection',
  features: [...features, ...extrasWithId]
}

fs.mkdirSync(path.dirname(outPath), { recursive: true })
fs.writeFileSync(outPath, JSON.stringify(featureCollection, null, 2) + '\n', 'utf-8')

console.log(`[data:build] 写入 ${path.relative(root, outPath)}：${features.length} 个点位 + ${extrasWithId.length} 个附加要素，共 ${featureCollection.features.length} 个要素。`)
