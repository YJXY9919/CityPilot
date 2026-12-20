<template>
  <nav class="navbar" :class="{ scrolled: isScrolled }">
    <div class="navbar-inner container">
      <router-link to="/" class="logo">
        <svg class="logo-icon" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <path d="M9 4 3 6v14l6-2 6 2 6-2V4l-6 2-6-2Z" />
          <path d="M9 4v14M15 6v14" />
        </svg>
        <span class="logo-text">武汉文旅地图</span>
      </router-link>

      <div class="nav-links" :class="{ open: menuOpen }">
        <router-link to="/" class="nav-link" @click="menuOpen = false">首页</router-link>
        <router-link to="/map" class="nav-link" @click="menuOpen = false">地图</router-link>
        <div class="nav-dropdown" @mouseenter="aiOpen = true" @mouseleave="aiOpen = false">
          <span class="nav-link nav-link-ai">AI助手</span>
          <div class="dropdown-menu" :class="{ show: aiOpen }">
            <router-link to="/ai" class="dropdown-item" @click="menuOpen = false; aiOpen = false">去哪儿助手</router-link>
            <router-link to="/ai-interest" class="dropdown-item" @click="menuOpen = false; aiOpen = false">兴趣推荐</router-link>
            <router-link to="/ai-route" class="dropdown-item" @click="menuOpen = false; aiOpen = false">路线规划</router-link>
          </div>
        </div>
        <router-link to="/about" class="nav-link" @click="menuOpen = false">关于</router-link>
      </div>

      <button class="menu-btn" @click="menuOpen = !menuOpen" aria-label="菜单">
        <span :class="{ bar: true, open: menuOpen }"></span>
      </button>
    </div>
  </nav>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue'

const isScrolled = ref(false)
const menuOpen = ref(false)
const aiOpen = ref(false)

function handleScroll() {
  isScrolled.value = window.scrollY > 10
}

onMounted(() => window.addEventListener('scroll', handleScroll))
onUnmounted(() => window.removeEventListener('scroll', handleScroll))
</script>

<style scoped>
.navbar {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  height: var(--nav-height);
  z-index: 1000;
  background: rgba(255, 255, 255, 0.85);
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);
  border-bottom: 1px solid transparent;
  transition: background var(--transition), border-color var(--transition), box-shadow var(--transition);
}

.navbar.scrolled {
  background: rgba(255, 255, 255, 0.95);
  border-bottom-color: var(--color-border);
  box-shadow: 0 1px 6px rgba(0, 0, 0, 0.06);
}

.navbar-inner {
  display: flex;
  align-items: center;
  justify-content: space-between;
  height: 100%;
}

.logo {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 1.2rem;
  font-weight: 700;
  color: var(--color-primary);
  letter-spacing: 0.5px;
}

.logo-icon {
  color: var(--color-primary);
  flex-shrink: 0;
}

.nav-links {
  display: flex;
  gap: 32px;
  align-items: center;
}

.nav-link-ai { cursor: pointer; }

.nav-dropdown { position: relative; }
.dropdown-menu {
  position: absolute; top: 100%; left: 50%; transform: translateX(-50%);
  background: var(--color-card); border: 1px solid var(--color-border); border-radius: 10px;
  padding: 6px; min-width: 160px; box-shadow: var(--shadow-hover);
  opacity: 0; visibility: hidden; transition: all 0.2s; z-index: 1001;
}
.dropdown-menu.show { opacity: 1; visibility: visible; }
.dropdown-item {
  display: block; padding: 10px 14px; border-radius: 8px;
  font-size: 0.88rem; color: var(--color-text-light); transition: all 0.15s;
}
.dropdown-item:hover { background: var(--color-bg); color: var(--color-primary); }

.nav-link {
  font-size: 0.95rem;
  color: var(--color-text-light);
  padding: 6px 0;
  position: relative;
  transition: color var(--transition);
}

.nav-link::after {
  content: '';
  position: absolute;
  bottom: 0;
  left: 0;
  width: 0;
  height: 2px;
  background: var(--color-primary);
  border-radius: 1px;
  transition: width var(--transition);
}

.nav-link:hover,
.nav-link.router-link-active {
  color: var(--color-primary);
}

.nav-link:hover::after,
.nav-link.router-link-active::after {
  width: 100%;
}

/* 汉堡菜单按钮 */
.menu-btn {
  display: none;
  width: 36px;
  height: 36px;
  background: none;
  position: relative;
}

.bar {
  display: block;
  width: 22px;
  height: 2px;
  background: var(--color-text);
  border-radius: 2px;
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  transition: var(--transition);
}

.bar::before,
.bar::after {
  content: '';
  display: block;
  width: 22px;
  height: 2px;
  background: var(--color-text);
  border-radius: 2px;
  position: absolute;
  left: 0;
  transition: var(--transition);
}

.bar::before { top: -7px; }
.bar::after  { top: 7px; }

.bar.open {
  background: transparent;
}

.bar.open::before {
  top: 0;
  transform: rotate(45deg);
}

.bar.open::after {
  top: 0;
  transform: rotate(-45deg);
}

/* 响应式 */
@media (max-width: 768px) {
  .menu-btn {
    display: block;
  }

  .nav-links {
    position: fixed;
    top: var(--nav-height);
    left: 0;
    right: 0;
    flex-direction: column;
    align-items: center;
    gap: 0;
    background: rgba(255, 255, 255, 0.97);
    backdrop-filter: blur(12px);
    padding: 0;
    max-height: 0;
    overflow: hidden;
    transition: max-height var(--transition), padding var(--transition);
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.06);
  }

  .nav-links.open {
    max-height: 200px;
    padding: 16px 0;
  }

  .nav-link {
    padding: 12px 0;
    font-size: 1rem;
  }
}
</style>
