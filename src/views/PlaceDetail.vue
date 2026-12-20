<template>
  <div class="detail-page">
    <div class="detail-hero" v-if="place">
      <div class="container">
        <router-link to="/" class="back-link">← 返回首页</router-link>
        <div class="detail-card" :class="{ 'no-img': !place.image }">
          <img v-if="place.image" :src="assetUrl(place.image)" :alt="place.name" class="detail-img" />
          <div class="detail-body">
            <h1>{{ place.name }}</h1>
            <span class="detail-rating" v-if="place.rating">⭐ {{ place.rating }}</span>
            <span class="detail-cat" :style="{ backgroundColor: catColor }">{{ place.category }}</span>
            <p class="detail-desc">{{ place.description }}</p>
            <div class="detail-tags" v-if="place.tags">
              <span v-for="t in place.tags" :key="t" class="detail-tag">{{ t }}</span>
            </div>
            <p class="detail-addr" v-if="place.address">📍 {{ place.address }}</p>
            <p class="detail-coord" v-if="coord">🌐 {{ coord.lat.toFixed(4) }}, {{ coord.lng.toFixed(4) }}</p>
            <router-link v-if="coord" :to="'/map?place=' + place.id" class="map-btn">
              🗺️ 在地图中查看 →
            </router-link>
          </div>
        </div>
      </div>
    </div>
    <div class="container not-found" v-else-if="!loading">
      <p>😕 未找到该地点</p>
      <router-link to="/">← 返回首页</router-link>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useRoute } from 'vue-router'
import places from '../data/places.json'
import { assetUrl } from '../utils/assets.js'

const route = useRoute()
const place = ref(null)
const loading = ref(true)

const catColors = {
  '学习': 'var(--color-study)',
  '美食': 'var(--color-food)',
  '摄影': 'var(--color-photo)',
  '运动': 'var(--color-sport)',
  '放松': 'var(--color-relax)'
}

const catColor = computed(() => catColors[place.value?.category] || 'var(--color-primary)')
const coord = computed(() => {
  if (!place.value || place.value.longitude == null) return null
  return { lat: place.value.latitude, lng: place.value.longitude }
})

onMounted(() => {
  const id = Number(route.params.id)
  const found = places.find(p => p.id === id)
  place.value = found || null
  loading.value = false
})
</script>

<style scoped>
.detail-page { min-height: 100vh; }
.detail-hero { margin-top: var(--nav-height); padding: 48px 0 80px; }
.back-link { display: inline-block; margin-bottom: 24px; color: var(--color-text-light); font-size: 0.9rem; }
.back-link:hover { color: var(--color-primary); }

.detail-card { display: grid; grid-template-columns: 1fr 1fr; gap: 40px; align-items: start; }
.detail-card.no-img { grid-template-columns: 1fr; max-width: 600px; }
.detail-img { width: 100%; border-radius: var(--radius-lg); object-fit: cover; aspect-ratio: 4/3; }
.detail-body h1 { font-size: 2rem; font-weight: 800; color: var(--color-text); margin-bottom: 12px; }
.detail-rating { font-size: 0.9rem; color: #f59e0b; font-weight: 700; margin-right: 12px; }
.detail-cat { display: inline-block; padding: 4px 12px; border-radius: 20px; color: #fff; font-size: 0.8rem; font-weight: 600; }
.detail-desc { margin: 16px 0; font-size: 0.95rem; color: var(--color-text-light); line-height: 1.8; }
.detail-tags { display: flex; flex-wrap: wrap; gap: 8px; margin-bottom: 16px; }
.detail-tag { padding: 4px 12px; background: #f1f5f9; border-radius: 20px; font-size: 0.8rem; color: #64748b; }
.detail-addr { font-size: 0.88rem; color: #94a3b8; margin-bottom: 4px; }
.detail-coord { font-size: 0.82rem; color: #c0c0c0; margin-bottom: 20px; }

.map-btn {
  display: inline-block; margin-top: 12px; padding: 14px 28px;
  background: #059669; color: #fff; border-radius: 10px;
  font-size: 1rem; font-weight: 600; text-decoration: none;
  transition: background 0.2s;
}
.map-btn:hover { background: #047857; }

.not-found { text-align: center; padding: 120px 0; color: #94a3b8; }
.not-found p { font-size: 1.2rem; margin-bottom: 12px; }

@media (max-width: 768px) {
  .detail-card { grid-template-columns: 1fr; gap: 20px; }
  .detail-body h1 { font-size: 1.5rem; }
}
</style>
