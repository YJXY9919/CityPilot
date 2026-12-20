<template>
    <section class="category-section">
        <div class="container">
            <div class="category-header">
                <h2 class="category-title">探索分类</h2>
                <p class="category-desc">
                    选择你感兴趣的方向，发现不一样的武汉
                </p>
            </div>
            <div class="category-bar">
                <button
                    class="category-btn"
                    :class="{ active: activeCategory === '全部' }"
                    @click="$emit('select', '全部')"
                >
                    <span class="btn-icon all-icon">
                        <svg
                            width="20"
                            height="20"
                            viewBox="0 0 24 24"
                            fill="none"
                            :stroke="
                                activeCategory === '全部' ? '#fff' : '#666'
                            "
                            stroke-width="2"
                            stroke-linecap="round"
                        >
                            <circle cx="12" cy="12" r="10" />
                            <path d="M2 12h20" />
                            <path
                                d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10"
                            />
                            <path
                                d="M12 2a15.3 15.3 0 0 0-4 10 15.3 15.3 0 0 0 4 10"
                            />
                        </svg>
                    </span>
                    <span class="btn-label">全部推荐</span>
                </button>

                <button
                    v-for="cat in categories"
                    :key="cat.name"
                    class="category-btn"
                    :class="{ active: activeCategory === cat.name }"
                    :style="{ '--cat-color': cat.color, '--cat-bg': cat.bg }"
                    @click="$emit('select', cat.name)"
                >
                    <img
                        :src="assetUrl(`/icons/${cat.icon}.png`)"
                        :alt="cat.name"
                        class="btn-icon"
                    />
                    <div class="btn-text">
                        <span class="btn-label">{{ cat.name }}</span>
                        <span class="btn-sub">{{ cat.sub }}</span>
                    </div>
                </button>
            </div>
        </div>
    </section>
</template>

<script setup>
import { assetUrl } from '../utils/assets.js'

defineProps({
    activeCategory: { type: String, default: "全部" },
});

defineEmits(["select"]);

const categories = [
    {
        name: "学习",
        icon: "study",
        color: "var(--color-study)",
        bg: "rgba(91,127,149,0.08)",
        sub: "博物馆·高校",
    },
    {
        name: "美食",
        icon: "food",
        color: "var(--color-food)",
        bg: "rgba(232,114,74,0.08)",
        sub: "小吃·夜市",
    },
    {
        name: "摄影",
        icon: "photo",
        color: "var(--color-photo)",
        bg: "rgba(124,92,191,0.08)",
        sub: "地标·打卡",
    },
    {
        name: "运动",
        icon: "sport",
        color: "var(--color-sport)",
        bg: "rgba(76,175,132,0.08)",
        sub: "骑行·登山",
    },
    {
        name: "放松",
        icon: "relax",
        color: "var(--color-relax)",
        bg: "rgba(95,168,212,0.08)",
        sub: "公园·江滩",
    },
];
</script>

<style scoped>
.category-section {
    padding: 48px 0 12px;
    background: var(--color-card);
}

.category-header {
    text-align: center;
    margin-bottom: 28px;
}

.category-title {
    font-size: 1.5rem;
    font-weight: 800;
    color: var(--color-text);
    margin-bottom: 6px;
}

.category-desc {
    font-size: 0.9rem;
    color: #999;
}

.category-bar {
    display: flex;
    flex-wrap: wrap;
    gap: 12px;
    justify-content: center;
}

.category-btn {
    display: flex;
    align-items: center;
    gap: 8px;
    padding: 12px 20px;
    background: var(--color-card);
    border: 2px solid var(--color-border);
    border-radius: 14px;
    cursor: pointer;
    transition: all 0.3s ease;
    color: var(--color-text-light);
    min-width: 110px;
}

.category-btn:hover {
    border-color: #ccc;
    transform: translateY(-2px);
    box-shadow: 0 4px 16px rgba(0, 0, 0, 0.06);
}

.category-btn.active {
    background: var(--cat-color, var(--color-primary));
    border-color: var(--cat-color, var(--color-primary));
    color: #fff;
    box-shadow: 0 6px 20px rgba(0, 0, 0, 0.12);
    transform: translateY(-2px);
}

.category-btn.active .btn-icon {
    filter: brightness(0) invert(1);
}

.btn-icon {
    width: 22px;
    height: 22px;
    object-fit: contain;
    flex-shrink: 0;
}

.all-icon {
    display: flex;
    align-items: center;
    justify-content: center;
}

.btn-text {
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    gap: 2px;
}

.btn-label {
    font-weight: 700;
    font-size: 0.95rem;
}

.btn-sub {
    font-size: 0.7rem;
    opacity: 0.6;
}

.category-btn.active .btn-sub {
    opacity: 0.8;
}

@media (max-width: 768px) {
    .category-section {
        padding: 32px 0 8px;
    }

    .category-bar {
        gap: 8px;
        flex-wrap: nowrap;
        overflow-x: auto;
        justify-content: flex-start;
        padding: 0 0 8px;
        scrollbar-width: none;
    }

    .category-bar::-webkit-scrollbar {
        display: none;
    }

    .category-btn {
        padding: 10px 14px;
        min-width: auto;
        flex-shrink: 0;
        border-radius: 12px;
    }

    .btn-icon {
        width: 18px;
        height: 18px;
    }

    .btn-label {
        font-size: 0.85rem;
    }

    .btn-sub {
        display: none;
    }
}
</style>
