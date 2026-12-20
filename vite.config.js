import { defineConfig, loadEnv } from 'vite'
import vue from '@vitejs/plugin-vue'

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '')
  return {
    plugins: [vue()],
    // 部署到 GitHub Pages 子路径 /<repo>/；本地开发可在 .env 设 VITE_BASE=/
    base: env.VITE_BASE || '/CityPilot/',
    server: {
      port: 3000,
      proxy: {
        '/api/deepseek': {
          target: 'https://api.deepseek.com',
          changeOrigin: true,
          rewrite: (path) => path.replace(/^\/api\/deepseek/, ''),
          headers: env.DEEPSEEK_API_KEY
            ? { Authorization: `Bearer ${env.DEEPSEEK_API_KEY}` }
            : {}
        }
      }
    }
  }
})
