<template>
  <div class="ai-page">
    <div class="ai-hero">
      <div class="container">
        <h1 class="ai-hero-title">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <rect x="5" y="8" width="14" height="10" rx="2" />
            <path d="M12 8V4" />
            <circle cx="12" cy="3" r="1" />
            <circle cx="9" cy="13" r="1" fill="currentColor" stroke="none" />
            <circle cx="15" cy="13" r="1" fill="currentColor" stroke="none" />
            <path d="M2 13h3M19 13h3" />
          </svg>
          AI 去哪儿助手
        </h1>
        <p>告诉 AI 你的需求，帮你找到最合适的武汉去处</p>
      </div>
    </div>

    <div class="container ai-body">
      <div class="chat-area">
        <div class="examples">
          <span class="examples-label">试试这些：</span>
          <button v-for="ex in examples" :key="ex" class="example-btn" @click="input = ex; submit()">{{ ex }}</button>
        </div>

        <div v-if="loading" class="loading">
          <span class="dot-anim">AI 正在分析你的需求</span>
          <span class="dots"><i>.</i><i>.</i><i>.</i></span>
        </div>

        <div v-if="result" class="result-card">
          <div class="result-content md-content" v-html="renderedResult"></div>
        </div>

        <div v-if="error" class="error-card">{{ error }}</div>
      </div>

      <div class="input-area">
        <input
          v-model="input"
          type="text"
          placeholder="例如：周末想和朋友出去玩，预算不高..."
          @keyup.enter="submit"
          :disabled="loading"
        />
        <button class="submit-btn" @click="submit" :disabled="loading || !input.trim()">
          {{ loading ? '思考中...' : '发送 →' }}
        </button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { callDeepSeek, renderMarkdown } from '../utils/ai.js'

const input = ref('')
const result = ref('')
const error = ref('')
const loading = ref(false)

const examples = [
  '周末想和朋友出去玩',
  '想找适合拍照的地方',
  '想找安静学习的地方',
  '预算不高，想在武汉逛逛',
  '想带女朋友看夜景'
]

async function submit() {
  if (!input.value.trim() || loading.value) return
  loading.value = true
  error.value = ''
  result.value = ''
  try {
    const res = await callDeepSeek(input.value)
    result.value = res
  } catch (e) {
    error.value = e.message
  } finally {
    loading.value = false
  }
}

import { computed } from 'vue'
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
  flex: 1; display: flex; flex-direction: column;
  max-width: 720px; margin: 0 auto; padding: 24px; width: 100%;
}

.chat-area { flex: 1; }

.examples { display: flex; flex-wrap: wrap; gap: 8px; align-items: center; margin-bottom: 24px; }
.examples-label { font-size: 0.8rem; color: var(--color-text-light); }
.example-btn {
  padding: 6px 14px; background: var(--color-card); border: 1px solid var(--color-border);
  border-radius: 20px; font-size: 0.8rem; color: var(--color-text-light); cursor: pointer;
  transition: all 0.2s;
}
.example-btn:hover { border-color: var(--color-primary); color: var(--color-primary); }

.loading { text-align: center; padding: 40px 0; color: var(--color-primary); font-size: 0.95rem; }
.dot-anim { font-weight: 600; }
.dots i { animation: blink 1.4s infinite; font-style: normal; }
.dots i:nth-child(2) { animation-delay: 0.2s; }
.dots i:nth-child(3) { animation-delay: 0.4s; }
@keyframes blink { 0%,20% { opacity: 0; } 50% { opacity: 1; } 100% { opacity: 1; } }

.result-card {
  background: var(--color-card); border: 1px solid var(--color-border); border-radius: var(--radius-lg);
  padding: 24px; line-height: 2; font-size: 0.95rem; color: var(--color-text);
  box-shadow: var(--shadow);
}

.error-card {
  background: #fef2f2; border: 1px solid #fca5a5; border-radius: 12px;
  padding: 16px 20px; color: #991b1b; font-size: 0.9rem;
}

.input-area {
  display: flex; gap: 10px; padding: 20px 0 40px;
  border-top: 1px solid var(--color-border); margin-top: 24px;
}
.input-area input {
  flex: 1; padding: 14px 18px; border: 1px solid var(--color-border);
  border-radius: var(--radius); font-size: 0.95rem; outline: none;
  transition: border-color 0.2s, box-shadow 0.2s;
}
.input-area input:focus { border-color: var(--color-primary); box-shadow: 0 0 0 3px rgba(45,95,126,0.1); }
.submit-btn {
  padding: 14px 28px; background: var(--color-primary); color: #fff; border: none;
  border-radius: var(--radius); font-size: 0.95rem; font-weight: 600; cursor: pointer;
  transition: all 0.2s; white-space: nowrap;
}
.submit-btn:hover:not(:disabled) { background: #234d66; }
.submit-btn:disabled { opacity: 0.5; cursor: not-allowed; }

@media (max-width: 640px) {
  .ai-hero h1 { font-size: 1.4rem; }
  .input-area { flex-direction: column; }
}
</style>
