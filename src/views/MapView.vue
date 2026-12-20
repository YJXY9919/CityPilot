<script setup>
import { onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { useRoute } from 'vue-router'
import { assetUrl } from '../utils/assets.js'
import 'ol/ol.css'
import Map from 'ol/Map.js'
import View from 'ol/View.js'
import Overlay from 'ol/Overlay.js'
import TileLayer from 'ol/layer/Tile.js'
import VectorLayer from 'ol/layer/Vector.js'
import XYZ from 'ol/source/XYZ.js'
import VectorSource from 'ol/source/Vector.js'
import GeoJSON from 'ol/format/GeoJSON.js'
import Feature from 'ol/Feature.js'
import LineString from 'ol/geom/LineString.js'
import { fromLonLat, toLonLat } from 'ol/proj.js'
import { Circle as CircleStyle, Fill, Stroke, Style, Text } from 'ol/style.js'
import { planWalkingRoute } from '../utils/amapRoute.js'

// === State ===
const route = useRoute()
const mapContainer = ref(null)
const popupRef = ref(null)
let map = null
let popupOverlay = null

let vectorBaseLayer = null
let vectorLabelLayer = null
let imageBaseLayer = null
let imageLabelLayer = null
let geojsonLayer = null
let routeLayer = null
let pointSource = null
let routeSource = null

const TDT_KEY = ref('5b25fbc5ec2fd5b2355c37e295ded797')
const baseMapType = ref('vector')
const geojsonVisible = ref(true)
const selectedFeature = ref(null)
const popupData = ref(null)
const loadError = ref(null)
const currentScene = ref('全部')
const allRawFeatures = ref([])

// === Scene Definitions（与主表 category 五分类对齐，配色对齐全局分类色） ===
const scenes = [
  { id: '全部', icon: 'all', label: '全部', color: '#2D5F7E' },
  { id: '学习', icon: 'study', label: '学习充电', color: '#5B7F95' },
  { id: '美食', icon: 'food', label: '美食探店', color: '#E8724A' },
  { id: '摄影', icon: 'photo', label: '摄影打卡', color: '#7C5CBF' },
  { id: '运动', icon: 'sport', label: '运动健身', color: '#4CAF84' },
  { id: '放松', icon: 'relax', label: '休闲放松', color: '#5FA8D4' },
]

const selectedRoute = ref(null)

// === Classic themed routes（ids 关联主表 places.json） ===
const classicRoutes = [
  { id: 'classic', icon: 'landmark', label: '江城经典', desc: '一日看尽江城精华', ids: [12, 20, 21, 13, 35], color: '#2D5F7E' },
  { id: 'academic', icon: 'cap', label: '学府巡礼', desc: '高校博物馆深度游', ids: [1, 4, 3, 5, 6], color: '#5B7F95' },
  { id: 'foodie', icon: 'bowl', label: '美食探店', desc: '从早吃到晚不重样', ids: [12, 13, 14, 15, 17], color: '#E8724A' },
  { id: 'lakeside', icon: 'waves', label: '东湖漫游', desc: '湖光山色放松身心', ids: [31, 25, 32, 36], color: '#5FA8D4' },
  { id: 'hankou', icon: 'colonnade', label: '汉口寻迹', desc: '百年老城旧时光', ids: [24, 14, 34, 33, 22], color: '#7C5CBF' },
  { id: 'sports', icon: 'run', label: '活力运动', desc: '挥汗打卡挑战自我', ids: [26, 30, 31, 29], color: '#4CAF84' },
]

const sceneColors = {
  '学习': '#5B7F95', '美食': '#E8724A', '摄影': '#7C5CBF',
  '运动': '#4CAF84', '放松': '#5FA8D4', '全部': '#2D5F7E'
}

// === 线条风 SVG 图标（stroke 描边，currentColor 继承文字色） ===
const lineIcons = {
  all: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"/>',
  study: '<path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v15H6.5A2.5 2.5 0 0 0 4 20.5z"/><path d="M4 5.5v15"/><path d="M9 7h7M9 11h5"/>',
  food: '<path d="M4 11h16a8 8 0 0 1-16 0z"/><path d="M12 11v9"/><path d="M8 3v4M12 3v4M16 3v4"/>',
  photo: '<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M8 7l1.5-3h5L16 7"/><circle cx="12" cy="13.5" r="3.5"/>',
  sport: '<circle cx="6" cy="17" r="3"/><circle cx="18" cy="17" r="3"/><path d="M6 17l4-7h5l3 7M9 10h4"/>',
  relax: '<path d="M5 19C5 9 12 4 20 4c0 8-5 15-15 15z"/><path d="M5 19c4-4 8-8 11-11"/>',
  landmark: '<path d="M5 21h14"/><path d="M7 21V9l5-5 5 5v12"/><path d="M12 4v17"/>',
  cap: '<path d="M2 9l10-5 10 5-10 5z"/><path d="M6 11.5V16c0 1.5 3 3 6 3s6-1.5 6-3v-4.5"/>',
  bowl: '<path d="M4 11h16a8 8 0 0 1-16 0z"/><path d="M12 11v9"/><path d="M8 3v4M12 3v4M16 3v4"/>',
  waves: '<path d="M3 8c2.5-2 5.5-2 8 0s5.5 2 8 0"/><path d="M3 13c2.5-2 5.5-2 8 0s5.5 2 8 0"/><path d="M3 18c2.5-2 5.5-2 8 0s5.5 2 8 0"/>',
  colonnade: '<path d="M3 21h18"/><path d="M5 21V8l7-4 7 4v13"/><path d="M8 12v5M12 12v5M16 12v5"/>',
  run: '<circle cx="15" cy="5" r="2"/><path d="M13 9l-3 3 2 4M13 9l4 2 3-1M10 12l-4 1M12 16l-1 5"/>',
  map: '<path d="M9 4L3 6v14l6-2 6 2 6-2V4l-6 2z"/><path d="M9 4v14M15 6v14"/>',
  satellite: '<rect x="7" y="7" width="10" height="10" rx="2"/><path d="M17 7l3-3M7 7L4 4"/><circle cx="12" cy="12" r="2"/>'
}

// === Road routing: draw along real walkable roads, fall back to straight line ===
let routeRequestSeq = 0
async function drawRoadRoute(coords3857) {
  const seq = ++routeRequestSeq
  const wgsPath = coords3857.map((c) => toLonLat(c))
  try {
    const { points } = await planWalkingRoute(wgsPath)
    if (seq !== routeRequestSeq) return // 已有更新的路线选择，丢弃过期响应
    routeSource.clear()
    routeSource.addFeature(new Feature({ geometry: new LineString(points.map((p) => fromLonLat(p))) }))
  } catch (err) {
    console.warn('道路规划失败，回退直线连线:', err)
    if (seq !== routeRequestSeq) return
    routeSource.clear()
    routeSource.addFeature(new Feature({ geometry: new LineString(coords3857) }))
  }
}

// === Nearest-neighbor auto-routing ===
function computeRoute(points) {
  if (points.length < 2) return []
  const remaining = [...points]
  const ordered = [remaining.shift()]
  while (remaining.length) {
    let nearestIdx = 0
    let nearestDist = Infinity
    const last = ordered[ordered.length - 1]
    for (let i = 0; i < remaining.length; i++) {
      const dx = remaining[i][0] - last[0]
      const dy = remaining[i][1] - last[1]
      const dist = dx * dx + dy * dy
      if (dist < nearestDist) { nearestDist = dist; nearestIdx = i }
    }
    ordered.push(remaining.splice(nearestIdx, 1)[0])
  }
  return ordered
}

function matchesScene(f, scene) {
  if (scene === '全部') return true
  const tags = f.get('tags') || []
  return f.get('category') === scene || tags.includes(scene)
}

// === Scene Filter: hide unrelated points & regenerate route ===
function applySceneFilter(scene) {
  if (!pointSource || !routeSource) return
  routeRequestSeq++ // 作废在途的旧路线请求
  const isAll = scene === '全部'

  // --- Points + Polygon ---
  pointSource.clear()
  for (const f of allRawFeatures.value) {
    if (matchesScene(f, scene)) pointSource.addFeature(f)
  }

  // --- Auto route: nearest-neighbor (skip for "全部" - too many points)
  routeSource.clear()
  if (!isAll) {
    const visiblePoints = pointSource.getFeatures()
      .filter(f => f.getGeometry().getType() === 'Point')
      .map(f => f.getGeometry().getCoordinates())
    if (visiblePoints.length >= 2) {
      const ordered = computeRoute(visiblePoints)
      drawRoadRoute(ordered)
    }
  }

  // Clear selection
  selectedRoute.value = null
  selectedFeature.value = null
  popupData.value = null
  if (popupOverlay) popupOverlay.setPosition(undefined)
}

function selectScene(scene) {
  currentScene.value = scene
  selectedRoute.value = null
  applySceneFilter(scene)
}

function applyRouteFilter(route) {
  if (!pointSource || !routeSource) return
  routeRequestSeq++ // 作废在途的旧路线请求

  selectedRoute.value = route.id

  pointSource.clear()
  routeSource.clear()

  const ids = route.ids
  const orderedFeatures = []
  for (const id of ids) {
    const f = allRawFeatures.value.find(r => r.get('id') === id && r.getGeometry().getType() === 'Point')
    if (f) {
      pointSource.addFeature(f)
      orderedFeatures.push(f)
    }
  }

  if (orderedFeatures.length >= 2) {
    const coords = orderedFeatures.map(f => f.getGeometry().getCoordinates())
    drawRoadRoute(coords)
  }

  selectedFeature.value = null
  popupData.value = null
  if (popupOverlay) popupOverlay.setPosition(undefined)
}

// === Style ===
function getFeatureStyle(feature) {
  const category = feature.get('category') || '全部'
  const name = feature.get('name') || ''
  const geomType = feature.getGeometry().getType()
  const fid = feature.get('id')
  const isSelected = selectedFeature.value && selectedFeature.value.id === fid
  const primaryColor = sceneColors[category] || '#6366f1'

  if (geomType === 'Point') {
    return new Style({
      image: new CircleStyle({
        radius: isSelected ? 11 : 8,
        fill: new Fill({ color: primaryColor }),
        stroke: new Stroke({ color: '#ffffff', width: isSelected ? 3 : 2 }),
      }),
      text: new Text({
        text: name,
        font: isSelected ? 'bold 13px "Microsoft YaHei", sans-serif' : '12px "Microsoft YaHei", sans-serif',
        fill: new Fill({ color: isSelected ? primaryColor : '#1e293b' }),
        stroke: new Stroke({ color: '#ffffff', width: 3 }),
        offsetY: -18,
      }),
    })
  } else if (geomType === 'LineString') {
    return new Style({
      stroke: new Stroke({ color: primaryColor, width: 4, lineDash: [8, 4] }),
    })
  } else if (geomType === 'Polygon') {
    return new Style({
      fill: new Fill({ color: primaryColor + '20' }),
      stroke: new Stroke({ color: primaryColor, width: 2 }),
    })
  }
  return new Style({})
}

// === Tianditu ===
function createTiandituSource(layerType) {
  return new XYZ({
    url: `https://t0.tianditu.gov.cn/DataServer?T=${layerType}&x={x}&y={y}&l={z}&tk=${TDT_KEY.value}`,
    maxZoom: 18,
    crossOrigin: 'anonymous',
  })
}

function initMapLayers() {
  vectorBaseLayer = new TileLayer({ source: createTiandituSource('vec_w'), visible: baseMapType.value === 'vector' })
  vectorLabelLayer = new TileLayer({ source: createTiandituSource('cva_w'), visible: baseMapType.value === 'vector' })
  imageBaseLayer = new TileLayer({ source: createTiandituSource('img_w'), visible: baseMapType.value === 'image' })
  imageLabelLayer = new TileLayer({ source: createTiandituSource('cia_w'), visible: baseMapType.value === 'image' })

  pointSource = new VectorSource()
  routeSource = new VectorSource()
  routeLayer = new VectorLayer({ source: routeSource, style: getFeatureStyle, visible: geojsonVisible.value, zIndex: 1 })
  geojsonLayer = new VectorLayer({ source: pointSource, style: getFeatureStyle, visible: geojsonVisible.value, zIndex: 2 })

  // Load GeoJSON
  fetch(assetUrl('/data/features.geojson'))
    .then(res => res.json())
    .then(data => {
      const gf = new GeoJSON()
      const all = gf.readFeatures(data, { dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857' })

      allRawFeatures.value = all
      applySceneFilter(currentScene.value)

      // Fit extent
      const extent = pointSource.getExtent()
      if (extent && isFinite(extent[0])) {
        map.getView().fit(extent, { padding: [60, 60, 60, 380], duration: 800, maxZoom: 14 })
      }

      // Handle ?place=<id> query param（hash 路由下走 route.query）
      const placeId = Number(route.query.place)
      if (placeId) {
        const target = all.find(f => f.get('id') === placeId && f.getGeometry().getType() === 'Point')
        if (target) {
          const coords = target.getGeometry().getCoordinates()
          map.getView().animate({ center: coords, zoom: 15, duration: 600 })
          selectedFeature.value = { id: target.get('id'), name: target.get('name'), category: target.get('category'), description: target.get('description') }
          popupData.value = { ...selectedFeature.value }
          popupOverlay.setPosition(coords)
        }
      }
    })
    .catch(err => {
      console.error('GeoJSON加载失败:', err)
      loadError.value = '数据加载失败，请确认 public/data/features.geojson 存在。'
    })
  }

  // === Watchers ===
watch(baseMapType, t => {
  const v = t === 'vector'
  if (vectorBaseLayer) vectorBaseLayer.setVisible(v)
  if (vectorLabelLayer) vectorLabelLayer.setVisible(v)
  if (imageBaseLayer) imageBaseLayer.setVisible(!v)
  if (imageLabelLayer) imageLabelLayer.setVisible(!v)
})
watch(geojsonVisible, v => {
  if (geojsonLayer) geojsonLayer.setVisible(v)
  if (routeLayer) routeLayer.setVisible(v)
})
watch(selectedFeature, () => {
  if (geojsonLayer) geojsonLayer.changed()
  if (routeLayer) routeLayer.changed()
})

// === Interaction ===
function selectFeatureAtMap(event) {
  const feature = map.forEachFeatureAtPixel(event.pixel, f => f)
  if (feature && feature.getGeometry().getType() === 'Point') {
    const id = feature.get('id')
    const name = feature.get('name')
    const category = feature.get('category')
    const description = feature.get('description')
    selectedFeature.value = { id, name, category, description }
    popupData.value = { id, name, category, description }
    popupOverlay.setPosition(feature.getGeometry().getCoordinates())
  } else {
    selectedFeature.value = null
    popupData.value = null
    popupOverlay.setPosition(undefined)
  }
}

// === Lifecycle ===
onMounted(() => {
  initMapLayers()

  map = new Map({
    target: mapContainer.value,
    layers: [vectorBaseLayer, vectorLabelLayer, imageBaseLayer, imageLabelLayer, routeLayer, geojsonLayer],
    view: new View({ center: fromLonLat([114.340, 30.555]), zoom: 12 }),
  })

  popupOverlay = new Overlay({
    element: popupRef.value,
    autoPan: { animation: { duration: 250 } },
    offset: [0, -20],
  })
  map.addOverlay(popupOverlay)

  map.on('singleclick', selectFeatureAtMap)
  map.on('pointermove', e => {
    const hit = map.hasFeatureAtPixel(e.pixel, f => f.getGeometry().getType() === 'Point')
    map.getTargetElement().style.cursor = hit ? 'pointer' : ''
  })
})

onBeforeUnmount(() => {
  if (map) { map.setTarget(undefined); map = null }
})
</script>

<template>
  <div class="page">
    <aside ref="sidebarRef" class="sidebar">
      <div class="brand">
        <span class="brand-icon">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <path d="M9 4L3 6v14l6-2 6 2 6-2V4l-6 2z" />
            <path d="M9 4v14M15 6v14" />
          </svg>
        </span>
        <div>
          <h1>城市探索助手</h1>
          <p class="subtitle">发现武汉 · 探索不一样的江城</p>
        </div>
      </div>

      <section class="card">
        <h2 class="card-title">今天想做什么</h2>
        <div class="scene-grid">
          <button
            v-for="s in scenes" :key="s.id"
            class="scene-btn" :class="{ active: currentScene === s.id && !selectedRoute }"
            :style="currentScene === s.id && !selectedRoute ? { backgroundColor: s.color, borderColor: s.color } : {}"
            @click="selectScene(s.id)"
          >
            <span class="btn-icon">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" v-html="lineIcons[s.icon]"></svg>
            </span>
            <span class="btn-label">{{ s.label }}</span>
          </button>
        </div>
      </section>

      <section class="card">
        <h2 class="card-title">经典路线</h2>
        <div class="route-list">
          <button
            v-for="r in classicRoutes" :key="r.id"
            class="route-btn" :class="{ active: selectedRoute === r.id }"
            :style="selectedRoute === r.id ? { backgroundColor: r.color, borderColor: r.color } : {}"
            @click="applyRouteFilter(r)"
          >
            <span class="btn-icon">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" v-html="lineIcons[r.icon]"></svg>
            </span>
            <div class="route-info">
              <span class="route-label">{{ r.label }}</span>
              <span class="route-desc">{{ r.desc }}</span>
            </div>
          </button>
        </div>
      </section>

      <section class="card">
        <h2 class="card-title">地图设置</h2>
        <div class="toggle-row">
          <button class="btn-toggle" :class="{ active: baseMapType === 'vector' }" @click="baseMapType = 'vector'">
            <span class="btn-icon sm"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" v-html="lineIcons.map"></svg></span>
            矢量
          </button>
          <button class="btn-toggle" :class="{ active: baseMapType === 'image' }" @click="baseMapType = 'image'">
            <span class="btn-icon sm"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" v-html="lineIcons.satellite"></svg></span>
            卫星
          </button>
        </div>
        <label class="switch">
          <input type="checkbox" v-model="geojsonVisible" />
          <span class="switch-label">显示标注</span>
        </label>
      </section>

      <div class="error-box" v-if="loadError">{{ loadError }}</div>
    </aside>

    <section ref="mapContainer" class="map-container"></section>

    <div ref="popupRef" class="ol-popup" v-show="popupData">
      <div class="popup-content">
        <button class="popup-close" @click="popupData = null; selectedFeature = null; popupOverlay?.setPosition(undefined)">×</button>
        <h3 class="popup-name">{{ popupData?.name }}</h3>
        <span class="popup-category" :style="{ backgroundColor: sceneColors[popupData?.category] || '#2D5F7E' }">{{ popupData?.category }}</span>
        <p class="popup-desc">{{ popupData?.description }}</p>
      </div>
      <div class="popup-arrow"></div>
    </div>
  </div>
</template>

<style scoped>
.page { height: 100%; display: grid; grid-template-columns: 360px 1fr; }
.sidebar { padding: 20px; background: linear-gradient(180deg, #f4f8fa 0%, #e9f1f4 100%); border-right: 1px solid var(--color-border); overflow-y: auto; display: flex; flex-direction: column; gap: 16px; z-index: 10; }
.sidebar::-webkit-scrollbar { width: 4px; }
.sidebar::-webkit-scrollbar-thumb { background: #cbd5e1; border-radius: 4px; }
.map-container { height: 100%; background: #f1f5f9; }

.brand { display: flex; align-items: center; gap: 12px; margin-bottom: 4px; padding: 2px 2px 6px; }
.brand-icon { display: flex; align-items: center; justify-content: center; width: 42px; height: 42px; border-radius: 12px; background: rgba(45, 95, 126, 0.1); color: var(--color-primary); flex-shrink: 0; }
.brand-icon svg { width: 24px; height: 24px; }
.brand h1 { margin: 0; font-size: 18px; font-weight: 800; color: var(--color-text); letter-spacing: -0.01em; }
.subtitle { margin: 2px 0 0; font-size: 12px; color: var(--color-text-light); }

.card { background: var(--color-card); border: 1px solid var(--color-border); border-radius: var(--radius-lg); padding: 16px; box-shadow: 0 2px 12px rgba(45, 95, 126, 0.06); }
.card-title { font-size: 14px; font-weight: 700; color: var(--color-text); margin: 0 0 12px; letter-spacing: 0.01em; }
.hint { font-size: 11px; color: #dc2626; margin: 6px 0 0; }

.btn-icon { display: inline-flex; align-items: center; justify-content: center; flex-shrink: 0; }
.btn-icon svg { width: 20px; height: 20px; }
.btn-icon.sm svg { width: 16px; height: 16px; }

.scene-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; }
.scene-btn { display: flex; align-items: center; gap: 8px; padding: 10px 12px; border: 1px solid var(--color-border); border-radius: 12px; background: #fff; font-size: 13px; color: var(--color-text-light); cursor: pointer; transition: all 0.2s ease; }
.scene-btn:hover { border-color: #cbd5e1; background: #f8fafc; transform: translateY(-1px); }
.scene-btn.active { color: #fff !important; font-weight: 600; box-shadow: 0 6px 16px rgba(45, 95, 126, 0.18); }
.scene-btn.active .btn-icon { filter: brightness(0) invert(1); }
.btn-label { font-weight: 600; }

.route-list { display: flex; flex-direction: column; gap: 8px; }
.route-btn { display: flex; align-items: center; gap: 12px; padding: 11px 12px; border: 1px solid var(--color-border); border-radius: 12px; background: #fff; cursor: pointer; transition: all 0.2s ease; text-align: left; width: 100%; }
.route-btn:hover { border-color: #cbd5e1; background: #f8fafc; transform: translateY(-1px); }
.route-btn.active { color: #fff !important; font-weight: 600; box-shadow: 0 6px 16px rgba(45, 95, 126, 0.18); }
.route-btn.active .btn-icon { filter: brightness(0) invert(1); }
.route-btn.active .route-desc { color: rgba(255,255,255,0.72); }
.route-info { display: flex; flex-direction: column; gap: 2px; min-width: 0; }
.route-label { font-size: 13px; font-weight: 600; }
.route-desc { font-size: 11px; color: #94a3b8; }

.toggle-row { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; margin-bottom: 12px; }
.btn-toggle { display: flex; align-items: center; justify-content: center; gap: 6px; padding: 9px; border: 1px solid var(--color-border); border-radius: 10px; background: #fff; font-size: 12px; color: var(--color-text-light); cursor: pointer; transition: all 0.2s ease; }
.btn-toggle:hover { border-color: #cbd5e1; }
.btn-toggle.active { background: var(--color-primary); color: #fff; border-color: var(--color-primary); font-weight: 600; }
.btn-toggle.active .btn-icon { filter: brightness(0) invert(1); }
.switch { display: flex; align-items: center; gap: 8px; font-size: 12px; color: var(--color-text-light); cursor: pointer; }

.error-box { background: #fef2f2; border: 1px solid #fca5a5; color: #991b1b; padding: 8px 10px; border-radius: 6px; font-size: 12px; }

.ol-popup { position: absolute; background: #fff; border-radius: 12px; padding: 0; min-width: 240px; max-width: 300px; bottom: 16px; left: -50%; transform: translateX(-50%); box-shadow: 0 8px 32px rgba(0,0,0,0.18), 0 2px 8px rgba(0,0,0,0.08); z-index: 1000; animation: popupIn 0.2s ease-out; }
@keyframes popupIn { from { transform: translateX(-50%) translateY(8px); } to { transform: translateX(-50%) translateY(0); } }
.popup-content { padding: 14px 16px; position: relative; }
.popup-close { position: absolute; top: 6px; right: 8px; border: none; background: transparent; font-size: 20px; color: #94a3b8; cursor: pointer; line-height: 1; }
.popup-close:hover { color: #64748b; }
.popup-name { margin: 0 0 6px; font-size: 16px; font-weight: 700; color: #0f172a; padding-right: 20px; }
.popup-category { display: inline-block; padding: 3px 8px; border-radius: 4px; font-size: 11px; font-weight: 600; color: #fff; margin-bottom: 8px; }
.popup-desc { margin: 0; font-size: 12px; color: #475569; line-height: 1.7; }
.popup-arrow { position: absolute; bottom: -8px; left: 50%; transform: translateX(-50%); width: 0; height: 0; border-left: 8px solid transparent; border-right: 8px solid transparent; border-top: 8px solid #fff; }

@media (max-width: 800px) { .page { grid-template-columns: 1fr; grid-template-rows: auto 1fr; } .sidebar { max-height: 45vh; } .map-container { height: 55vh; } }
</style>
