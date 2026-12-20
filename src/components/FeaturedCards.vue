<template>
    <section class="cards-section container">
        <div class="cards-header">
            <div>
                <h2 class="section-title">{{ sectionTitle }}</h2>
                <p class="section-desc">
                    共 {{ filteredPlaces.length }} 个地点
                </p>
            </div>
        </div>

        <div class="empty-state" v-if="!filteredPlaces.length">
            <div class="empty-icon">🔍</div>
            <p>没有找到匹配的地点</p>
            <span>试试其他关键词或分类吧</span>
        </div>

        <div v-else class="cards-grid" :key="gridKey">
            <div
                v-for="(place, index) in filteredPlaces"
                :key="place.id"
                class="place-card"
                :style="{ animationDelay: `${index * 0.06}s` }"
                @click="openModal(place)"
            >
                <div class="card-img-wrap">
                    <img
                        v-if="place.image"
                        :src="assetUrl(place.image)"
                        :alt="place.name"
                        class="card-img"
                    />
                    <div v-else class="card-img card-img-placeholder"><span>🖼️</span></div>
                    <span v-if="place.rating" class="card-rating">
                        <svg
                            width="12"
                            height="12"
                            viewBox="0 0 24 24"
                            fill="#FFB800"
                        >
                            <path
                                d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"
                            />
                        </svg>
                        {{ place.rating }}
                    </span>
                    <div class="card-overlay"><span>查看详情</span></div>
                </div>
                <div class="card-body">
                    <h3 class="card-name">{{ place.name }}</h3>
                    <p class="card-desc">{{ place.description }}</p>
                    <div class="card-tags">
                        <span
                            v-for="tag in place.tags"
                            :key="tag"
                            class="card-tag"
                            :style="{ '--tag-color': tagColor(place.category) }"
                            >{{ tag }}</span
                        >
                    </div>
                    <p class="card-address">
                        <svg
                            width="12"
                            height="12"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="#bbb"
                            stroke-width="2.5"
                            stroke-linecap="round"
                        >
                            <path
                                d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"
                            />
                            <circle cx="12" cy="10" r="3" />
                        </svg>
                        {{ place.address }}
                    </p>
                    <router-link
                        :to="'/place/' + place.id"
                        class="card-detail-link"
                        @click.stop
                    >查看详情 →</router-link>
                </div>
            </div>
        </div>

        <PlaceModal
            :place="selectedPlace"
            :visible="modalVisible"
            @close="closeModal"
        />
    </section>
</template>

<script setup>
import { computed, ref } from "vue";
import PlaceModal from "./PlaceModal.vue";
import { assetUrl } from "../utils/assets.js";

const props = defineProps({
    places: { type: Array, default: () => [] },
    activeCategory: { type: String, default: "全部" },
    searchKeyword: { type: String, default: "" },
});

const modalVisible = ref(false);
const selectedPlace = ref({});

const filteredPlaces = computed(() => {
    let list = props.places;
    if (props.activeCategory !== "全部") {
        list = list.filter((p) => p.category === props.activeCategory);
    }
    if (props.searchKeyword) {
        const kw = props.searchKeyword.toLowerCase();
        list = list.filter(
            (p) =>
                p.name.includes(kw) ||
                p.description.includes(kw) ||
                p.tags.some((t) => t.includes(kw)) ||
                p.address.includes(kw),
        );
    }
    return list;
});

const gridKey = computed(
    () => `${props.activeCategory}-${props.searchKeyword}`,
);

const sectionTitle = computed(() => {
    if (props.searchKeyword) return "搜索结果";
    if (props.activeCategory === "全部") return "精选推荐";
    return `${props.activeCategory} · 推荐`;
});

const categoryColors = {
    学习: "var(--color-study)",
    美食: "var(--color-food)",
    摄影: "var(--color-photo)",
    运动: "var(--color-sport)",
    放松: "var(--color-relax)",
};

function tagColor(c) {
    return categoryColors[c] || "var(--color-primary)";
}

function openModal(place) {
    selectedPlace.value = place;
    modalVisible.value = true;
    document.body.style.overflow = "hidden";
}

function closeModal() {
    modalVisible.value = false;
    document.body.style.overflow = "";
}
</script>

<style scoped>
.cards-section {
    padding: 48px 24px 80px;
}

.cards-header {
    display: flex;
    align-items: baseline;
    justify-content: space-between;
    margin-bottom: 32px;
}

.section-title {
    font-size: 1.5rem;
    font-weight: 800;
    color: var(--color-text);
    margin-bottom: 4px;
}

.section-desc {
    font-size: 0.85rem;
    color: #aaa;
}

.cards-grid {
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    gap: 20px;
}

.place-card {
    background: var(--color-card);
    border-radius: var(--radius);
    overflow: hidden;
    box-shadow: 0 1px 4px rgba(0, 0, 0, 0.06);
    cursor: pointer;
    transition:
        transform 0.35s ease,
        box-shadow 0.35s ease;
    border: 1px solid rgba(0, 0, 0, 0.04);
    animation: cardPopIn 0.4s ease both;
}

@keyframes cardPopIn {
    from {
        transform: translateY(24px) scale(0.96);
    }
    to {
        transform: translateY(0) scale(1);
    }
}

.place-card:hover {
    transform: translateY(-6px);
    box-shadow: 0 12px 32px rgba(0, 0, 0, 0.1);
}

.card-img-wrap {
    position: relative;
    overflow: hidden;
    aspect-ratio: 4 / 3;
}

.card-img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    transition: transform 0.5s ease;
}

.card-img-placeholder {
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 2rem;
    color: #cbd5e1;
    background: #f1f5f9;
}

.place-card:hover .card-img {
    transform: scale(1.08);
}

.card-overlay {
    position: absolute;
    inset: 0;
    background: rgba(0, 0, 0, 0.35);
    display: flex;
    align-items: center;
    justify-content: center;
    opacity: 0;
    transition: opacity 0.3s ease;
}

.card-overlay span {
    color: #fff;
    font-size: 0.9rem;
    font-weight: 600;
    border: 1.5px solid rgba(255, 255, 255, 0.7);
    padding: 8px 20px;
    border-radius: 50px;
}

.place-card:hover .card-overlay {
    opacity: 1;
}

.card-rating {
    position: absolute;
    top: 10px;
    left: 10px;
    background: rgba(0, 0, 0, 0.55);
    color: #fff;
    padding: 4px 8px;
    border-radius: 6px;
    font-size: 0.78rem;
    font-weight: 700;
    display: flex;
    align-items: center;
    gap: 3px;
    backdrop-filter: blur(4px);
}

.card-body {
    padding: 14px 16px 18px;
}

.card-name {
    font-size: 1rem;
    font-weight: 700;
    color: var(--color-text);
    margin-bottom: 6px;
}

.card-desc {
    font-size: 0.82rem;
    color: var(--color-text-light);
    line-height: 1.5;
    margin-bottom: 10px;
    display: -webkit-box;
    -webkit-line-clamp: 2;
    -webkit-box-orient: vertical;
    overflow: hidden;
}

.card-tags {
    display: flex;
    flex-wrap: wrap;
    gap: 5px;
    margin-bottom: 10px;
}

.card-tag {
    font-size: 0.7rem;
    color: var(--tag-color, var(--color-primary));
    background: color-mix(
        in srgb,
        var(--tag-color, var(--color-primary)) 8%,
        transparent
    );
    padding: 2px 8px;
    border-radius: 20px;
    font-weight: 500;
}

.card-address {
    font-size: 0.75rem;
    color: #bbb;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
    display: flex;
    align-items: center;
    gap: 4px;
    margin-bottom: 10px;
}

.card-detail-link {
    font-size: 0.82rem;
    color: #6366f1;
    font-weight: 600;
    text-decoration: none;
    transition: color 0.2s;
}
.card-detail-link:hover { color: #4f46e5; }

.empty-state {
    text-align: center;
    padding: 80px 0;
    color: #ccc;
}

.empty-icon {
    font-size: 2.5rem;
    margin-bottom: 12px;
}

.empty-state p {
    font-size: 1rem;
    margin-bottom: 4px;
    color: #999;
}

.empty-state span {
    font-size: 0.85rem;
    color: #bbb;
}

@media (max-width: 1200px) {
    .cards-grid {
        grid-template-columns: repeat(3, 1fr);
    }
}

@media (max-width: 768px) {
    .cards-grid {
        grid-template-columns: repeat(2, 1fr);
        gap: 14px;
    }
    .cards-section {
        padding: 32px 16px 60px;
    }
}

@media (max-width: 480px) {
    .cards-grid {
        grid-template-columns: 1fr;
        gap: 14px;
    }
}
</style>
