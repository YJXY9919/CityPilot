import { createRouter, createWebHashHistory } from 'vue-router'

import HomeView from '../views/HomeView.vue'
import MapView from '../views/MapView.vue'
import AboutView from '../views/AboutView.vue'
import PlaceDetail from '../views/PlaceDetail.vue'
import AIView from '../views/AIView.vue'
import AIInterestView from '../views/AIInterestView.vue'
import AIRouteView from '../views/AIRouteView.vue'

const router = createRouter({
  // hash 路由：GitHub Pages 等纯静态托管无服务端重写，刷新子路由不会 404
  history: createWebHashHistory(),
  routes: [
    { path: '/', component: HomeView },
    { path: '/map', component: MapView },
    { path: '/about', component: AboutView },
    { path: '/place/:id', component: PlaceDetail },
    { path: '/ai', component: AIView },
    { path: '/ai-interest', component: AIInterestView },
    { path: '/ai-route', component: AIRouteView }
  ]
})

export default router
