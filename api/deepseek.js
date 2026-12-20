/**
 * Serverless 代理函数（Vercel / Netlify 风格）。
 * 仅在部署到支持后端函数的平台时生效；GitHub Pages 纯静态托管不运行此文件。
 *
 * 作用：把前端 /api/deepseek/* 的请求转发到 DeepSeek，密钥从平台环境变量
 * DEEPSEEK_API_KEY 读取，不进入前端打包产物。
 *
 * 环境变量：DEEPSEEK_API_KEY（在平台后台配置，不要写进代码）
 */

const DEEPSEEK_BASE = 'https://api.deepseek.com'

export const config = {
  runtime: 'nodejs20.x'
}

export default async function handler(req) {
  try {
    const key = process.env.DEEPSEEK_API_KEY
    if (!key) {
      return jsonResponse(500, { error: '服务端未配置 DEEPSEEK_API_KEY' })
    }

    const targetPath = req.url.replace(/^\/api\/deepseek/, '') || '/v1/chat/completions'
    const targetUrl = DEEPSEEK_BASE + targetPath
    const headers = {
      Authorization: `Bearer ${key}`,
      'Content-Type': req.headers.get('content-type') || 'application/json'
    }
    const init = {
      method: req.method,
      headers,
      body: ['GET', 'HEAD'].includes(req.method) ? undefined : await req.text()
    }

    const upstream = await fetch(targetUrl, init)
    const body = await upstream.text()
    return new Response(body, {
      status: upstream.status,
      headers: { 'Content-Type': upstream.headers.get('content-type') || 'application/json' }
    })
  } catch (err) {
    return jsonResponse(502, { error: '代理请求失败', detail: String(err && err.message) })
  }
}

function jsonResponse(status, payload) {
  return new Response(JSON.stringify(payload), {
    status,
    headers: { 'Content-Type': 'application/json' }
  })
}
