<template>
  <div class="home-page">
    <HeroSection @search="handleSearch" />
    <div class="container" ref="cardsRef">
      <!-- AI 快速助手 -->
      <section class="ai-quick">
        <div class="ai-header">
          <h2 class="ai-title">
            <svg class="ai-title-icon" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <rect x="5" y="8" width="14" height="10" rx="2" />
              <path d="M12 8V4" />
              <circle cx="12" cy="3" r="1" />
              <circle cx="9" cy="13" r="1" fill="currentColor" stroke="none" />
              <circle cx="15" cy="13" r="1" fill="currentColor" stroke="none" />
              <path d="M2 13h3M19 13h3" />
            </svg>
            AI 帮你找
          </h2>
          <p>告诉 AI 你想怎么玩，一秒出推荐</p>
        </div>
        <div class="ai-input-row">
          <input
            v-model="aiInput"
            type="text"
            placeholder="例如：周末想和朋友出去玩..."
            @keyup.enter="aiSubmit"
            :disabled="aiLoading"
          />
          <button class="ai-btn" @click="aiSubmit" :disabled="aiLoading || !aiInput.trim()">
            {{ aiLoading ? '···' : '发送 →' }}
          </button>
        </div>
        <div class="ai-examples">
          <button v-for="ex in aiExamples" :key="ex" class="ai-example-btn" @click="aiInput = ex; aiSubmit()">{{ ex }}</button>
        </div>
        <div v-if="aiLoading" class="ai-loading">AI 正在分析...</div>
        <div v-if="aiResult" class="ai-result">
          <div class="ai-result-content md-content" v-html="renderedAiResult"></div>
          <div class="ai-matched" v-if="matchedPlaces.length">
            <span class="ai-matched-label">相关地点：</span>
            <router-link
              v-for="p in matchedPlaces" :key="p.id"
              :to="'/place/' + p.id"
              class="ai-place-link"
            >{{ p.name }}</router-link>
          </div>
          <button class="ai-clear" @click="aiResult = ''">✕ 清除</button>
        </div>
        <div v-if="aiError" class="ai-error">{{ aiError }}</div>
      </section>

      <CategoryBar
        :activeCategory="activeCategory"
        @select="handleSelect"
      />
      <div v-if="searchKeyword" class="search-hint">
        搜索"{{ searchKeyword }}"的结果
        <button class="clear-search" @click="clearSearch">✕ 清除</button>
      </div>
    </div>
    <FeaturedCards
      :places="places"
      :activeCategory="activeCategory"
      :searchKeyword="searchKeyword"
    />
  </div>
</template>

<script setup>
import { ref, computed } from "vue";
import HeroSection from "../components/HeroSection.vue";
import CategoryBar from "../components/CategoryBar.vue";
import FeaturedCards from "../components/FeaturedCards.vue";
import placesData from "../data/places.json";
import { callDeepSeek, renderMarkdown } from "../utils/ai.js";

const places = ref(placesData);
const activeCategory = ref("全部");
const searchKeyword = ref("");
const cardsRef = ref(null);

// AI state
const aiInput = ref("");
const aiResult = ref("");
const aiError = ref("");
const aiLoading = ref(false);

const aiExamples = [
  "周末想和朋友出去玩",
  "想找适合拍照的地方",
  "想找安静学习的地方",
  "预算不高想逛逛"
];

async function aiSubmit() {
  if (!aiInput.value.trim() || aiLoading.value) return;
  aiLoading.value = true;
  aiError.value = "";
  aiResult.value = "";
  try {
    const res = await callDeepSeek(aiInput.value);
    aiResult.value = res;
  } catch (e) {
    aiError.value = e.message;
  } finally {
    aiLoading.value = false;
  }
}

const renderedAiResult = computed(() => renderMarkdown(aiResult.value));

const matchedPlaces = computed(() => {
  if (!aiResult.value) return []
  const text = aiResult.value
  return placesData.filter(p => text.includes(p.name))
})

function handleSelect(category) {
  activeCategory.value = category;
  scrollToCards();
}

function handleSearch(keyword) {
  searchKeyword.value = keyword;
  activeCategory.value = "全部";
  scrollToCards();
}

function clearSearch() {
  searchKeyword.value = "";
}

function scrollToCards() {
  setTimeout(() => {
    if (cardsRef.value) {
      cardsRef.value.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }, 100);
}
</script>

<style scoped>
.home-page { padding-bottom: 0; }
.search-hint { text-align: center; padding: 16px 0 0; font-size: 0.9rem; color: var(--color-text-light); }
.clear-search { background: none; border: none; color: var(--color-accent); cursor: pointer; font-size: 0.85rem; margin-left: 8px; font-family: inherit; }
.clear-search:hover { text-decoration: underline; }

.ai-quick {
  background: #fff; border: 1px solid #e2e8f0; border-radius: var(--radius-lg);
  padding: 28px 24px; margin-bottom: 12px; box-shadow: 0 2px 12px rgba(0,0,0,0.04);
}
.ai-header { text-align: center; margin-bottom: 20px; }
.ai-title { display: inline-flex; align-items: center; gap: 8px; font-size: 1.3rem; font-weight: 700; color: var(--color-text); margin-bottom: 4px; }
.ai-title-icon { color: var(--color-primary); flex-shrink: 0; }
.ai-header p { font-size: 0.85rem; color: #94a3b8; }

.ai-input-row { display: flex; gap: 10px; max-width: 520px; margin: 0 auto; }
.ai-input-row input {
  flex: 1; padding: 12px 16px; border: 1px solid #d1d5db; border-radius: 10px;
  font-size: 0.9rem; outline: none; transition: border-color 0.2s;
}
.ai-input-row input:focus { border-color: #6366f1; box-shadow: 0 0 0 3px rgba(99,102,241,0.08); }
.ai-btn {
  padding: 12px 22px; background: #6366f1; color: #fff; border: none;
  border-radius: 10px; font-size: 0.9rem; font-weight: 600; cursor: pointer;
  transition: background 0.2s; white-space: nowrap;
}
.ai-btn:hover:not(:disabled) { background: #4f46e5; }
.ai-btn:disabled { opacity: 0.5; cursor: not-allowed; }

.ai-examples { display: flex; flex-wrap: wrap; gap: 8px; justify-content: center; margin-top: 14px; }
.ai-example-btn {
  padding: 4px 14px; background: #f1f5f9; border: 1px solid #e2e8f0;
  border-radius: 20px; font-size: 0.78rem; color: #64748b; cursor: pointer;
  transition: all 0.15s;
}
.ai-example-btn:hover { background: #e2e8f0; }

.ai-loading { text-align: center; padding: 16px 0 0; color: #6366f1; font-size: 0.9rem; font-weight: 600; }
.ai-error { text-align: center; padding: 12px 0 0; color: #dc2626; font-size: 0.85rem; }

.ai-result {
  margin-top: 16px; background: #f8fafc; border: 1px solid #e2e8f0;
  border-radius: 10px; padding: 18px 20px; position: relative;
}
.ai-result-content { font-size: 0.9rem; line-height: 2; color: #334155; }
.ai-clear {
  position: absolute; top: 8px; right: 10px; background: none; border: none;
  font-size: 16px; color: #94a3b8; cursor: pointer;
}
.ai-clear:hover { color: #64748b; }

.ai-matched { display: flex; flex-wrap: wrap; gap: 8px; align-items: center; margin-top: 14px; padding-top: 14px; border-top: 1px solid #e2e8f0; }
.ai-matched-label { font-size: 0.8rem; color: #94a3b8; }
.ai-place-link {
  padding: 6px 14px; background: #eef2ff; border: 1px solid #c7d2fe;
  border-radius: 20px; font-size: 0.82rem; color: #4f46e5; font-weight: 600;
  text-decoration: none; transition: all 0.15s;
}
.ai-place-link:hover { background: #e0e7ff; border-color: #a5b4fc; }
</style>
