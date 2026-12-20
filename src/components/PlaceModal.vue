<template>
  <Teleport to="body">
    <div class="modal-backdrop" v-if="visible" @click.self="$emit('close')">
      <div class="modal-card">
        <button class="modal-close" @click="$emit('close')">✕</button>
        <div class="modal-img-wrap">
          <img :src="assetUrl(place.image)" :alt="place.name" class="modal-img" />
          <span class="modal-rating">⭐ {{ place.rating }}</span>
        </div>
        <div class="modal-body">
          <h2 class="modal-name">{{ place.name }}</h2>
          <p class="modal-desc">{{ place.description }}</p>
          <div class="modal-tags">
            <span
              v-for="tag in place.tags"
              :key="tag"
              class="modal-tag"
              :style="{ '--tag-color': tagColor }"
            >{{ tag }}</span>
          </div>
          <p class="modal-address">📍 {{ place.address }}</p>
          <router-link
            :to="'/map?place=' + place.id"
            class="modal-map-btn"
            @click="$emit('close')"
          >🗺️ 在地图中查看 →</router-link>
        </div>
      </div>
    </div>
  </Teleport>
</template>

<script setup>
import { computed } from 'vue'
import { assetUrl } from '../utils/assets.js'

const props = defineProps({
  place: { type: Object, default: () => ({}) },
  visible: { type: Boolean, default: false }
})

defineEmits(['close'])

const categoryColors = {
  '学习': 'var(--color-study)',
  '美食': 'var(--color-food)',
  '摄影': 'var(--color-photo)',
  '运动': 'var(--color-sport)',
  '放松': 'var(--color-relax)'
}

const tagColor = computed(() => {
  return categoryColors[props.place.category] || 'var(--color-primary)'
})
</script>

<style scoped>
.modal-backdrop {
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.5);
  backdrop-filter: blur(4px);
  z-index: 2000;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 24px;
}

.modal-card {
  background: var(--color-card);
  border-radius: var(--radius-lg);
  overflow: hidden;
  max-width: 560px;
  width: 100%;
  max-height: 90vh;
  overflow-y: auto;
  position: relative;
  box-shadow: 0 16px 48px rgba(0, 0, 0, 0.2);
  animation: slideUp 0.3s ease;
}

@keyframes slideUp {
  from { transform: translateY(24px); }
  to   { transform: translateY(0); }
}

.modal-close {
  position: absolute;
  top: 12px;
  right: 12px;
  z-index: 10;
  width: 32px;
  height: 32px;
  border-radius: 50%;
  background: rgba(0, 0, 0, 0.4);
  color: #fff;
  font-size: 1rem;
  display: flex;
  align-items: center;
  justify-content: center;
  border: none;
  cursor: pointer;
  transition: background var(--transition);
}

.modal-close:hover {
  background: rgba(0, 0, 0, 0.6);
}

.modal-img-wrap {
  position: relative;
  aspect-ratio: 16 / 10;
  overflow: hidden;
}

.modal-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.modal-rating {
  position: absolute;
  top: 12px;
  left: 12px;
  background: rgba(0, 0, 0, 0.55);
  color: #fff;
  padding: 4px 12px;
  border-radius: 20px;
  font-size: 0.85rem;
  font-weight: 600;
}

.modal-body {
  padding: 20px 24px 28px;
}

.modal-name {
  font-size: 1.5rem;
  font-weight: 800;
  color: var(--color-text);
  margin-bottom: 12px;
}

.modal-desc {
  font-size: 0.95rem;
  color: var(--color-text-light);
  line-height: 1.8;
  margin-bottom: 16px;
}

.modal-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-bottom: 16px;
}

.modal-tag {
  font-size: 0.82rem;
  color: var(--tag-color, var(--color-primary));
  background: color-mix(in srgb, var(--tag-color, var(--color-primary)) 10%, transparent);
  padding: 4px 14px;
  border-radius: 20px;
  font-weight: 500;
}

.modal-address {
  font-size: 0.88rem;
  color: #999;
  margin-bottom: 16px;
}

.modal-map-btn {
  display: inline-block;
  padding: 12px 24px;
  background: #059669;
  color: #fff;
  border-radius: 10px;
  font-size: 0.9rem;
  font-weight: 600;
  text-decoration: none;
  transition: background 0.2s;
}
.modal-map-btn:hover { background: #047857; }
</style>
