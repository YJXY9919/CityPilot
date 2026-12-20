<template>
    <section class="hero">
        <img :src="assetUrl('/images/bridge-bg.jpg')" alt="" class="hero-bg" />
        <div class="hero-gradient"></div>
        <div class="hero-content container">
            <div class="hero-badge">WUHAN · 武汉</div>
            <h1 class="hero-title">发现武汉，从这里开始</h1>
            <p class="hero-subtitle">
                探索江城的地标、美食与风景，感受这座城市的独特魅力
            </p>
            <div class="search-box">
                <span class="search-icon">
                    <svg
                        width="18"
                        height="18"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="#999"
                        stroke-width="2.5"
                        stroke-linecap="round"
                    >
                        <circle cx="11" cy="11" r="8" />
                        <path d="m21 21-4.35-4.35" />
                    </svg>
                </span>
                <input
                    type="text"
                    class="search-input"
                    placeholder="搜索地点、美食、景点..."
                    v-model="keyword"
                    @keyup.enter="handleSearch"
                />
                <button class="search-btn" @click="handleSearch">
                    <span>搜索</span>
                </button>
            </div>
        </div>
    </section>
</template>

<script setup>
import { ref } from "vue";
import { assetUrl } from "../utils/assets.js";

const emit = defineEmits(["search"]);
const keyword = ref("");

function handleSearch() {
    if (keyword.value.trim()) {
        emit("search", keyword.value.trim());
        keyword.value = "";
    }
}
</script>

<style scoped>
.hero {
    position: relative;
    height: 520px;
    display: flex;
    align-items: center;
    justify-content: center;
    background: linear-gradient(
        135deg,
        #0d1f2d 0%,
        #1a3c52 30%,
        #2d5f7e 60%,
        #3a7a9e 100%
    );
    overflow: hidden;
    margin-top: var(--nav-height);
}

.hero-bg {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    object-fit: cover;
    object-position: center 30%;
    opacity: 0.3;
    z-index: 1;
}

.hero-gradient {
    position: absolute;
    inset: 0;
    background: linear-gradient(
        180deg,
        rgba(13, 31, 45, 0.3) 0%,
        rgba(45, 95, 126, 0.15) 50%,
        rgba(45, 95, 126, 0.25) 100%
    );
    z-index: 2;
}

.hero-content {
    position: relative;
    z-index: 3;
    text-align: center;
    color: #fff;
    max-width: var(--max-width);
}

.hero-badge {
    display: inline-block;
    padding: 6px 16px;
    border: 1px solid rgba(255, 255, 255, 0.3);
    border-radius: 50px;
    font-size: 0.75rem;
    letter-spacing: 3px;
    font-weight: 600;
    opacity: 0.9;
    margin-bottom: 24px;
    backdrop-filter: blur(4px);
    background: rgba(255, 255, 255, 0.08);
}

.hero-title {
    font-size: 3rem;
    font-weight: 800;
    letter-spacing: 2px;
    margin-bottom: 16px;
    line-height: 1.2;
    text-shadow: 0 2px 12px rgba(0, 0, 0, 0.2);
}

.hero-subtitle {
    font-size: 1.15rem;
    opacity: 0.9;
    margin-bottom: 40px;
    line-height: 1.6;
}

.search-box {
    display: flex;
    align-items: center;
    background: rgba(255, 255, 255, 0.97);
    border-radius: 50px;
    padding: 8px 8px 8px 22px;
    box-shadow: 0 8px 40px rgba(0, 0, 0, 0.2);
    transition: box-shadow var(--transition);
}

.search-box:focus-within {
    box-shadow: 0 12px 48px rgba(0, 0, 0, 0.3);
}

.search-icon {
    display: flex;
    align-items: center;
    margin-right: 10px;
    flex-shrink: 0;
}

.search-input {
    flex: 1;
    border: none;
    outline: none;
    font-size: 1rem;
    color: var(--color-text);
    background: transparent;
    min-width: 0;
}

.search-input::placeholder {
    color: #bbb;
}

.search-btn {
    padding: 14px 32px;
    background: var(--color-primary);
    color: #fff;
    border-radius: 50px;
    font-size: 0.95rem;
    font-weight: 600;
    white-space: nowrap;
    transition:
        background var(--transition),
        transform var(--transition);
}

.search-btn:hover {
    background: #1e4a64;
    transform: scale(1.03);
}

@media (max-width: 768px) {
    .hero {
        height: 440px;
    }
    .hero-title {
        font-size: 2rem;
    }
    .hero-subtitle {
        font-size: 0.95rem;
        margin-bottom: 28px;
    }
    .search-box {
        padding: 6px 6px 6px 16px;
    }
    .search-btn {
        padding: 10px 20px;
        font-size: 0.9rem;
    }
}

@media (max-width: 480px) {
    .hero {
        height: 380px;
    }
    .hero-title {
        font-size: 1.6rem;
        letter-spacing: 1px;
    }
}
</style>
