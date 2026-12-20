/**
 * 基于 Vite base（import.meta.env.BASE_URL）拼接静态资源路径。
 * 部署到 GitHub Pages 子路径（如 /CityPilot/）时，避免把 /images/... 解析到站点根域。
 * 已有的 http(s) 绝对地址原样返回。
 */
const BASE = import.meta.env.BASE_URL || '/'

export function assetUrl(path) {
  if (!path) return path
  if (/^https?:\/\//.test(path)) return path
  const clean = String(path).replace(/^\//, '')
  return `${BASE}${clean}`
}
