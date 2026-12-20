<template>
  <div class="app-wrapper">
    <NavBar />
    <main class="main-content" :class="{ 'map-layout': $route.path === '/map' }">
      <router-view />
    </main>
    <FooterBar v-if="$route.path !== '/map'" />
    <BackToTop v-if="$route.path !== '/map'" />
  </div>
</template>

<script setup>
import { useRoute } from 'vue-router'
import NavBar from './components/NavBar.vue'
import FooterBar from './components/FooterBar.vue'
import BackToTop from './components/BackToTop.vue'

const route = useRoute()
</script>

<style>
.app-wrapper {
  display: flex;
  flex-direction: column;
  min-height: 100vh;
}

.main-content {
  flex: 1;
}

.main-content.map-layout {
  position: fixed;
  top: var(--nav-height);
  left: 0;
  right: 0;
  bottom: 0;
  overflow: hidden;
}
</style>
