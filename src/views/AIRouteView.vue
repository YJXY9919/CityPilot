<template>
  <div class="ai-page">
    <div class="ai-hero">
      <div class="container">
        <h1 class="ai-hero-title">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <circle cx="6" cy="19" r="2.5" />
            <circle cx="18" cy="5" r="2.5" />
            <path d="M8.5 19H15a3 3 0 0 0 0-6H9a3 3 0 0 1 0-6h6.5" />
          </svg>
          AI 路线规划
        </h1>
        <p>输入出发地、时间和兴趣，AI 帮你规划最优路线</p>
      </div>
    </div>

    <div class="container ai-body">
      <div class="form-card">
        <div class="form-row form-row-3">
          <div>
            <label>出发地</label>
            <input v-model="start" type="text" placeholder="例如：武汉大学" />
          </div>
          <div>
            <label>可用时间</label>
            <input v-model="duration" type="text" placeholder="例如：4小时" />
          </div>
          <div>
            <label>兴趣方向</label>
            <select v-model="interest">
              <option value="">不限</option>
              <option value="学习">学习</option>
              <option value="美食">美食</option>
              <option value="摄影">摄影</option>
              <option value="运动">运动</option>
              <option value="放松">放松</option>
            </select>
          </div>
        </div>
        <div class="form-row">
          <label>预算（选填）</label>
          <input v-model="budget" type="text" placeholder="例如：100元" />
        </div>
        <button class="gen-btn" @click="submit" :disabled="loading">
          {{ loading ? '规划中...' : '生成路线' }}
        </button>
      </div>

      <div v-if="loading" class="loading">AI 正在规划最优路线...</div>
      <div v-if="result" class="result-card">
        <div class="result-content md-content" v-html="renderedResult"></div>
      </div>
      <div v-if="error" class="error-card">{{ error }}</div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { callDeepSeek, renderMarkdown } from '../utils/ai.js'

const start = ref('')
const duration = ref('')
const interest = ref('')
const budget = ref('')
const result = ref('')
const error = ref('')
const loading = ref(false)

async function submit() {
  if (loading.value) return
  loading.value = true
  error.value = ''
  result.value = ''

  const parts = []
  if (start.value.trim()) parts.push(`从${start.value}出发`)
  if (duration.value.trim()) parts.push(`有${duration.value}时间`)
  if (interest.value) parts.push(`喜欢${interest.value}`)
  if (budget.value.trim()) parts.push(`预算${budget.value}`)
  if (!parts.length) parts.push('请帮我规划一条武汉游览路线')

  const msg = parts.join('，') + '。请推荐一条合理的游览路线，按顺序列出地点，说明距离和交通方式，给出预计耗时和推荐理由。'

  try {
    const res = await callDeepSeek(msg)
    result.value = res
  } catch (e) {
    error.value = e.message
  } finally {
    loading.value = false
  }
}

const renderedResult = computed(() => renderMarkdown(result.value))
</script>

<style scoped>
.ai-page { min-height: 100vh; display: flex; flex-direction: column; }
.ai-hero {
  margin-top: var(--nav-height);
  background: linear-gradient(135deg, #1a3c52 0%, #2d5f7e 50%, #5b7f95 100%);
  padding: 56px 0; text-align: center; color: #fff;
}
.ai-hero-title {
  display: inline-flex; align-items: center; gap: 10px;
  font-size: 2rem; font-weight: 800; margin-bottom: 8px;
}
.ai-hero p { opacity: 0.8; font-size: 0.95rem; }

.ai-body {
  flex: 1; max-width: 720px; margin: 0 auto; padding: 24px; width: 100%;
}

.form-card {
  background: var(--color-card); border: 1px solid var(--color-border); border-radius: var(--radius-lg);
  padding: 24px; margin-bottom: 24px; box-shadow: var(--shadow);
}
.form-row { margin-bottom: 16px; }
.form-row label { display: block; font-size: 0.85rem; font-weight: 600; color: var(--color-text-light); margin-bottom: 6px; }
.form-row input, .form-row select {
  width: 100%; padding: 12px 14px; border: 1px solid var(--color-border);
  border-radius: 10px; font-size: 0.9rem; outline: none; background: var(--color-card);
  transition: border-color 0.2s, box-shadow 0.2s;
}
.form-row input:focus, .form-row select:focus { border-color: var(--color-primary); box-shadow: 0 0 0 3px rgba(45,95,126,0.1); }
.form-row-3 { display: grid; grid-template-columns: 1fr 1fr 1fr; gap: 12px; }

.gen-btn {
  width: 100%; padding: 14px; background: var(--color-primary); color: #fff; border: none;
  border-radius: var(--radius); font-size: 1rem; font-weight: 600; cursor: pointer;
  transition: all 0.2s; margin-top: 8px;
}
.gen-btn:hover:not(:disabled) { background: #234d66; }
.gen-btn:disabled { opacity: 0.5; cursor: not-allowed; }

.loading { text-align: center; padding: 32px; color: var(--color-primary); font-weight: 600; }
.result-card {
  background: var(--color-card); border: 1px solid var(--color-border); border-radius: var(--radius-lg);
  padding: 24px; line-height: 2; font-size: 0.95rem; color: var(--color-text);
  box-shadow: var(--shadow); margin-bottom: 40px;
}
.error-card {
  background: #fef2f2; border: 1px solid #fca5a5; border-radius: 12px;
  padding: 16px 20px; color: #991b1b; font-size: 0.9rem;
}

@media (max-width: 640px) {
  .form-row-3 { grid-template-columns: 1fr; }
  .ai-hero h1 { font-size: 1.4rem; }
}
</style>
