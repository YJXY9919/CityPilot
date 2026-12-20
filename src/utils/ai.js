import places from '../data/places.json'

const SYSTEM_PROMPT = `你是武汉城市探索助手 CityPilot 的 AI。你只能从以下地点库中推荐：

${places.map((p) => `${p.id}. ${p.name}（分类：${p.category}，坐标：${p.longitude ?? '暂无'},${p.latitude ?? '暂无'}）${p.description}`).join('\n')}

规则：
1. 只推荐地点库中的地点，严禁编造
2. 回复简洁，每个推荐包含地点名称和简短理由
3. 使用中文回复`

export async function callDeepSeek(userMessage, systemOverride = null) {
  const systemPrompt = systemOverride || SYSTEM_PROMPT
  try {
    const res = await fetch('/api/deepseek/v1/chat/completions', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        model: 'deepseek-chat',
        messages: [
          { role: 'system', content: systemPrompt },
          { role: 'user', content: userMessage }
        ],
        temperature: 0.7,
        max_tokens: 1024
      })
    })
    if (!res.ok) {
      const err = await res.text()
      if (res.status === 404) {
        throw new Error('当前在线部署未配置 AI 后端代理，AI 功能需在本地运行（npm run dev）。')
      }
      throw new Error(`AI 请求失败: ${res.status} ${err}`)
    }
    const data = await res.json()
    return data.choices[0].message.content
  } catch (e) {
    if (e instanceof Error && e.message.startsWith('AI 请求失败')) throw e
    throw new Error('AI 服务暂不可用：当前环境未配置后端代理，或网络连接失败。')
  }
}

/** Escape HTML special chars so raw markup from the AI cannot be injected via v-html */
function escapeHtml(text) {
  return String(text)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;')
}

/**
 * Convert a safe subset of Markdown to HTML.
 * The source is HTML-escaped first; only the whitelisted tags below are produced,
 * so any raw HTML/script returned by the model is rendered as plain text.
 */
export function renderMarkdown(text) {
  if (!text) return ''
  return escapeHtml(text)
    .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
    .replace(/(?<!\*)\*(?!\*)(.+?)(?<!\*)\*(?!\*)/g, '<em>$1</em>')
    .replace(/^### (.+)$/gm, '<h3>$1</h3>')
    .replace(/^## (.+)$/gm, '<h2>$1</h2>')
    .replace(/^# (.+)$/gm, '<h1>$1</h1>')
    .replace(/^\d+\.\s/gm, '&ensp;')
    .replace(/^- /gm, '&bull; ')
    .replace(/\n/g, '<br>')
    .replace(/\*{1,2}/g, '')
}
