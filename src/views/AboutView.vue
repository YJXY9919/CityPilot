<template>
  <div class="about-page">
    <section class="about-hero">
      <div class="about-hero-content container">
        <h1>关于 CityPilot</h1>
        <p>让每一次出行都更有深度</p>
      </div>
    </section>

    <section class="about-section container">
      <div class="about-card">
        <h2 class="section-heading">项目介绍</h2>
        <p class="intro-text">
          CityPilot 是一个面向游客和本地居民的武汉城市探索平台。
          我们精选了武汉最具代表性的地点，涵盖学习充电、美食探店、摄影打卡、运动健身和
          休闲放松五大类别，通过地图可视化与卡片浏览相结合的方式，帮助每一位用户快速发现这座城市的精彩。
        </p>
        <p class="intro-text">
          无论你是初到武汉的游客，还是生活多年的本地人，都能在这里找到属于你的探索路线。
          从黄鹤楼的千年风韵到东湖绿道的自然之美，从户部巷的烟火气到古德寺的静谧时光，
          CityPilot 陪你一起，发现武汉，从这里开始。
        </p>

        <div class="features-grid">
          <div class="feature-item">
            <div class="feature-icon">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <path d="M12 21s-7-6.1-7-11a7 7 0 0 1 14 0c0 4.9-7 11-7 11Z" />
                <circle cx="12" cy="10" r="2.5" />
              </svg>
            </div>
            <h3>五大分类导航</h3>
            <p>学习、美食、摄影、运动、放松，精准定位你的兴趣点</p>
          </div>
          <div class="feature-item">
            <div class="feature-icon">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <path d="M9 4 3 6v14l6-2 6 2 6-2V4l-6 2-6-2Z" />
                <path d="M9 4v14M15 6v14" />
              </svg>
            </div>
            <h3>交互式地图</h3>
            <p>基于 WebGIS 技术，支持缩放、查询与空间数据可视化</p>
          </div>
          <div class="feature-item">
            <div class="feature-icon">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <rect x="4" y="4" width="16" height="16" rx="2" />
                <path d="M8 9h8M8 13h8M8 17h5" />
              </svg>
            </div>
            <h3>卡片式推荐</h3>
            <p>精选地点以卡片形式展示，图文并茂，快速浏览热门去处</p>
          </div>
          <div class="feature-item">
            <div class="feature-icon">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <circle cx="11" cy="11" r="7" />
                <path d="m20 20-3.5-3.5" />
              </svg>
            </div>
            <h3>关键词搜索</h3>
            <p>输入地名或标签，一键直达你想去的地方</p>
          </div>
        </div>
      </div>
    </section>

    <section class="about-section container">
      <div class="about-card">
        <h2 class="section-heading">技术栈</h2>
        <div class="tech-grid">
          <div class="tech-item">
            <div class="tech-icon">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <path d="m9 8-4 4 4 4M15 8l4 4-4 4" />
              </svg>
            </div>
            <h4>Vue 3 + Vite</h4>
            <p>前端框架与构建工具</p>
          </div>
          <div class="tech-item">
            <div class="tech-icon">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <path d="M9 4 3 6v14l6-2 6 2 6-2V4l-6 2-6-2Z" />
                <path d="M9 4v14M15 6v14" />
              </svg>
            </div>
            <h4>OpenLayers</h4>
            <p>WebGIS 地图引擎</p>
          </div>
          <div class="tech-item">
            <div class="tech-icon">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <circle cx="12" cy="12" r="9" />
                <path d="M3 12h18M12 3c2.5 2.5 3.5 5.5 3.5 9S14.5 18.5 12 21c-2.5-2.5-3.5-5.5-3.5-9S9.5 5.5 12 3Z" />
              </svg>
            </div>
            <h4>天地图</h4>
            <p>在线地图底图服务</p>
          </div>
          <div class="tech-item">
            <div class="tech-icon">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <path d="M7 3h7l5 5v13H7Z" />
                <path d="M14 3v5h5M9 13h6M9 17h6" />
              </svg>
            </div>
            <h4>GeoJSON</h4>
            <p>空间数据交换格式</p>
          </div>
          <div class="tech-item">
            <div class="tech-icon">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <circle cx="12" cy="12" r="9" />
                <circle cx="8.5" cy="10" r="1" fill="currentColor" stroke="none" />
                <circle cx="12" cy="7.5" r="1" fill="currentColor" stroke="none" />
                <circle cx="15.5" cy="10" r="1" fill="currentColor" stroke="none" />
              </svg>
            </div>
            <h4>CSS3</h4>
            <p>响应式布局与动效</p>
          </div>
          <div class="tech-item">
            <div class="tech-icon">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <circle cx="5" cy="19" r="2" />
                <circle cx="19" cy="5" r="2" />
                <path d="M7 19h5a3 3 0 0 0 3-3v-3a3 3 0 0 1 3-3h1" />
              </svg>
            </div>
            <h4>Vue Router</h4>
            <p>前端路由管理</p>
          </div>
        </div>
      </div>
    </section>

    <section class="about-section container">
      <div class="about-card">
        <h2 class="section-heading">开发者</h2>
        <div class="team-grid">
          <div class="team-card">
            <img :src="assetUrl('/images/avatar.png')" alt="宵夜" class="team-avatar" />
            <h4>宵夜</h4>
            <span class="team-role">开发者</span>
          </div>
        </div>
      </div>
    </section>

    <section class="about-section container">
      <div class="stats-row">
        <div class="stat-card">
          <span class="stat-num">{{ totalPlaces }}</span>
          <span class="stat-label">精选地点</span>
        </div>
        <div class="stat-card">
          <span class="stat-num">5</span>
          <span class="stat-label">兴趣分类</span>
        </div>
        <div class="stat-card">
          <span class="stat-num">4.6</span>
          <span class="stat-label">平均评分</span>
        </div>
        <div class="stat-card">
          <span class="stat-num">24h</span>
          <span class="stat-label">随时探索</span>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import places from '../data/places.json'
import { assetUrl } from '../utils/assets.js'

const totalPlaces = computed(() => places.length)
</script>

<style scoped>
.about-hero {
  margin-top: var(--nav-height);
  background: linear-gradient(135deg, #1a3c52 0%, #2d5f7e 50%, #5b7f95 100%);
  padding: 80px 0;
  text-align: center;
  color: #fff;
  position: relative;
  overflow: hidden;
}
.about-hero::before {
  content: "";
  position: absolute;
  inset: 0;
  background: radial-gradient(circle at 30% 60%, rgba(255,255,255,0.05) 0%, transparent 50%),
              radial-gradient(circle at 70% 40%, rgba(255,255,255,0.03) 0%, transparent 50%);
}
.about-hero-content { position: relative; z-index: 1; }
.about-hero h1 { font-size: 2.4rem; font-weight: 800; letter-spacing: 1px; margin-bottom: 12px; }
.about-hero p { font-size: 1.1rem; opacity: 0.8; }

.about-section { padding: 48px 24px; }
.about-card { max-width: 860px; margin: 0 auto; }

.section-heading {
  font-size: 1.5rem; font-weight: 700; color: var(--color-text);
  margin-bottom: 24px; padding-left: 12px;
  border-left: 4px solid var(--color-primary); line-height: 1;
}

.intro-text { font-size: 1rem; color: var(--color-text-light); line-height: 1.9; margin-bottom: 20px; text-indent: 2em; }

.features-grid { display: grid; grid-template-columns: repeat(2, 1fr); gap: 20px; margin-top: 40px; }
.feature-item { background: var(--color-card); padding: 28px 24px; border-radius: var(--radius); box-shadow: var(--shadow); transition: transform var(--transition), box-shadow var(--transition); }
.feature-item:hover { transform: translateY(-2px); box-shadow: var(--shadow-hover); }
.feature-icon {
  width: 44px; height: 44px; border-radius: var(--radius);
  display: flex; align-items: center; justify-content: center;
  background: rgba(45,95,126,0.08); color: var(--color-primary);
  margin-bottom: 12px;
}
.feature-icon svg { width: 22px; height: 22px; }
.feature-item h3 { font-size: 1.05rem; font-weight: 700; color: var(--color-text); margin-bottom: 8px; }
.feature-item p { font-size: 0.9rem; color: var(--color-text-light); line-height: 1.6; }

.tech-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 16px; margin-top: 8px; }
.tech-item { background: var(--color-card); padding: 24px 20px; border-radius: var(--radius); box-shadow: var(--shadow); text-align: center; transition: transform var(--transition); }
.tech-item:hover { transform: translateY(-2px); }
.tech-icon {
  width: 40px; height: 40px; border-radius: var(--radius);
  display: flex; align-items: center; justify-content: center;
  background: rgba(45,95,126,0.08); color: var(--color-primary);
  margin: 0 auto 10px;
}
.tech-icon svg { width: 20px; height: 20px; }
.tech-item h4 { font-size: 0.95rem; font-weight: 700; color: var(--color-text); margin-bottom: 4px; }
.tech-item p { font-size: 0.82rem; color: var(--color-text-light); }

.team-grid { display: grid; grid-template-columns: minmax(220px, 260px); justify-content: center; gap: 20px; margin-top: 8px; }
.team-card { background: var(--color-card); padding: 32px 16px; border-radius: var(--radius); box-shadow: var(--shadow); text-align: center; transition: transform var(--transition), box-shadow var(--transition); }
.team-card:hover { transform: translateY(-2px); box-shadow: var(--shadow-hover); }
.team-avatar { width: 72px; height: 72px; border-radius: 50%; object-fit: cover; margin: 0 auto 12px; display: block; border: 3px solid var(--color-bg); }
.team-card h4 { font-size: 1rem; font-weight: 700; color: var(--color-text); margin-bottom: 4px; }
.team-role { font-size: 0.82rem; color: var(--color-text-light); background: var(--color-bg); padding: 3px 12px; border-radius: 20px; display: inline-block; }

.stats-row { display: grid; grid-template-columns: repeat(4, 1fr); gap: 20px; max-width: 860px; margin: 0 auto; }
.stat-card { background: var(--color-card); padding: 32px 16px; border-radius: var(--radius); text-align: center; box-shadow: var(--shadow); transition: transform var(--transition); }
.stat-card:hover { transform: translateY(-2px); }
.stat-num { display: block; font-size: 2rem; font-weight: 800; color: var(--color-primary); margin-bottom: 6px; }
.stat-label { font-size: 0.9rem; color: var(--color-text-light); }

@media (max-width: 768px) {
  .about-hero { padding: 56px 0; }
  .about-hero h1 { font-size: 1.6rem; }
  .features-grid { grid-template-columns: 1fr; }
  .tech-grid { grid-template-columns: repeat(3, 1fr); }
  .stats-row { grid-template-columns: repeat(2, 1fr); }
}
@media (max-width: 480px) {
  .about-hero h1 { font-size: 1.4rem; }
  .intro-text { font-size: 0.92rem; text-indent: 1.5em; }
  .tech-grid { grid-template-columns: repeat(2, 1fr); }
  .stat-num { font-size: 1.6rem; }
}
</style>
