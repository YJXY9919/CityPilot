# CityPilot · 武汉文旅地图

面向本地游玩场景的城市探索 Web 应用：整合 36 个武汉地点，按出行场景分类，提供地图浏览、路线规划与 AI 出行建议，打通从找地方、看详情到规划路线的完整链路。

- 在线 Demo：<https://yjxy9919.github.io/CityPilot/>
- 源码仓库：<https://github.com/YJXY9919/CityPilot>

## 界面预览

| 首页：搜索入口、AI 推荐与场景分类 | 地点卡片：介绍、标签与地图跳转 |
| --- | --- |
| ![首页](docs/screenshots/home.jpg) | ![地点卡片](docs/screenshots/place-card.jpg) |

| 地图页：场景筛选、经典路线与步行路径 | AI 兴趣推荐：按身份、预算、时间生成方案 |
| --- | --- |
| ![地图路线](docs/screenshots/map-route.jpg) | ![AI 推荐](docs/screenshots/ai-recommend.jpg) |

### 演示视频

约 31 秒，依次演示首页浏览、地点卡片、地图路线和 AI 兴趣推荐。

<video src="docs/demo/walkthrough.mp4" controls width="100%"></video>

## 产品说明

### 解决的问题

出去玩时，高校、场馆、老街、江滩、公园这些地点类型分散，很难按自己的时间、预算和偏好快速串出一条顺路的路线。这个应用把地点按出行场景整理到一张地图上，让用户先按场景找到方向，再落到具体点位和路线。

### 核心流程

1. 首页按场景分类浏览，或直接搜索地点；
2. 点开卡片查看介绍、标签，可跳转到地图；
3. 地图页按场景筛选点位，选择经典路线或分类自动路线，沿真实道路串联；
4. 需要建议时，用 AI 助手按身份 / 预算 / 时间生成方案，或按出发地排路线。

### 功能亮点

- **场景化分类**：学习、美食、摄影、运动、放松五类，配合标签体系，降低选择成本；
- **完整浏览链路**：搜索筛选 → 卡片 → 地图 → 路线 → 详情；
- **两种路线组织**：人工编排的经典路线，以及按最近邻串联的分类自动路线；
- **三种 AI 助手**：自由问答、兴趣推荐、路线规划；
- **地图为主界面**：场景主题筛选与点位联动，路线沿真实步行道路绘制。

### 内容结构

地点信息分两层组织：大类定场景（学习 / 美食 / 摄影 / 运动 / 放松），标签做细粒度描述（如高校、地学、博物馆）；每个地点记录名称、分类、主题、标签、坐标、配图、地址、评分和介绍。

---

## 技术说明

### 技术栈

- Vue 3.5（`<script setup>`）+ vue-router 4.5，hash 路由，纯静态托管刷新不 404
- OpenLayers 10.9，天地图底图
- 高德步行规划，相邻景点沿真实道路连线，不是直线拉过去
- Vite 8 + `@vitejs/plugin-vue` 6
- AI 接 DeepSeek（`deepseek-chat`），密钥走代理转发，前端不持有

### 本地运行

```bash
npm install

cp .env.example .env   # 填 DEEPSEEK_API_KEY

npm run dev        # 端口 3000
npm run build      # data:validate → data:build → vite build
npm run preview    # 预览打包产物
```

脚本：

| 命令 | 作用 |
|---|---|
| `npm run dev` | 起开发服务器，端口 3000 |
| `npm run build` | `data:validate` → `data:build` → `vite build` |
| `npm run preview` | 预览构建产物 |
| `npm run data:validate` | 检查主数据完整性、和地图图层是否一致 |
| `npm run data:build` | 从主数据重新生成 `public/data/features.geojson` |

### 目录

```
CityPilot/
├── index.html                  # 入口 HTML
├── vite.config.js              # base 路径、端口 3000、本地 /api/deepseek 代理
├── .env.example                # 环境变量示例，复制成 .env 再填真实值
├── api/deepseek.js             # 可选的 Serverless 代理函数（Vercel/Netlify）
├── .github/workflows/          # GitHub Actions 部署工作流
├── docs/screenshots/           # 演示截图
├── docs/demo/                  # 演示视频
├── public/
│   ├── data/features.geojson   # 地图图层，派生产物，别手改
│   ├── icons/                  # 分类图标
│   └── images/                 # 配图和头像
├── scripts/
│   ├── validate-data.mjs        # 主数据 + 图层一致性校验
│   └── build-geojson.mjs       # 派生 GeoJSON，追加大面积/聚合点
└── src/
    ├── main.js / App.vue / style.css
    ├── router/index.js
    ├── data/
    │   ├── places.json         # 地点数据源，卡片/详情/AI/地图都读它
    │   └── geo-extras.json      # 地图附加要素（面、聚合点）
    ├── utils/
    │   ├── ai.js               # AI 请求 + 转义后的 Markdown 渲染
    │   ├── coord.js            # WGS-84 ↔ GCJ-02 坐标纠偏
    │   └── amapRoute.js        # 高德步行规划（纠偏闭环 + 直线兜底）
    ├── components/
    └── views/
```

### 数据维护

地点数据统一放在 `src/data/places.json`，不在别处重复维护。

| 字段 | 类型 | 说明 |
|---|---|---|
| `id` | number | 主键，路由、地图选中、路线串联都按它关联 |
| `name` | string | 地点名称 |
| `category` | string | `学习` / `美食` / `摄影` / `运动` / `放松` |
| `theme` | string | 主题大类（校园文化、文博探索、地道美食等） |
| `tags` | string[] | 标签 |
| `longitude` / `latitude` | number \| null | 经纬度，成对出现或同时留空 |
| `image` | string | 配图路径，相对 public 根目录，无图留空 |
| `address` | string | 中文地址，没有就留空 |
| `rating` | number \| null | 评分 0–5，没有为 `null` |
| `description` | string | 介绍文案 |

改完 `places.json` 跑一下 `npm run data:build`，重新生成 `features.geojson`；`data:validate` 会查 id 是否唯一、分类合不合法、坐标是否成对且落在武汉范围、配图在不在、评分有没有越界，以及主表和图层对不对得上。

坐标统一按 **WGS-84（EPSG:4326）** 维护，和天地图底图一致。高德接口用 GCJ-02，进出参都在 `utils/coord.js` 里纠偏。新增点位用 WGS-84，别把高德或百度的坐标直接塞进来。

### 路由

| 路径 | 页面 |
|---|---|
| `/` | 首页：搜索、AI 快速问答、分类筛选、推荐卡片 |
| `/map` | 地图页 |
| `/about` | 关于 |
| `/place/:id` | 地点详情 |
| `/ai` | AI 自由对话 |
| `/ai-interest` | AI 兴趣推荐 |
| `/ai-route` | AI 路线规划 |

### 环境变量

| 变量 | 说明 |
|---|---|
| `DEEPSEEK_API_KEY` | DeepSeek 密钥，本地开发代理转发用；`.env` 已被 gitignore，别提交 |
| `VITE_AMAP_KEY` | 高德 Web 服务 key，步行规划用；打包后会内联进前端，需在高德控制台绑域名白名单和配额 |
| `VITE_BASE` | 站点子路径，默认 `/CityPilot/`；换仓库名或部署到根路径时改 |

### 部署

仓库自带 `.github/workflows/deploy-pages.yml`，推到 `main` 后 Actions 自动构建并发到 GitHub Pages：

1. 仓库 Settings → Pages，Source 选 GitHub Actions；
2. Settings → Secrets and variables → Actions 里加 Secret `VITE_AMAP_KEY`（高德 key）。不配也能上线，只是线上路线会退回直线连线；
3. 推送到 `main`，等 Actions 跑完即可。

路由是 hash 模式，子路由刷新不会 404；静态资源按 `/CityPilot/` 子路径打包，仓库名或用户名不一样时改一下 `VITE_BASE`。

#### 线上 AI 说明

GitHub Pages 是纯静态托管，跑不了后端，也没法在前端藏密钥：

- 部署在 Pages 上时，地图、卡片、详情、搜索都正常；AI 对话不可用，页面会提示回到本地跑。本地 `npm run dev` 时 AI 是通的。
- 想要在线 AI，把项目放到支持 Serverless 函数的平台（Vercel / Netlify 之类），自带的 `api/deepseek.js` 会作为代理函数运行，在平台后台把 `DEEPSEEK_API_KEY` 配成环境变量，密钥不会进前端产物。

### 路线规划

- **经典路线**：顺序在 `MapView.vue` 的 `classicRoutes` 里手工排，片区集中、顺路；相邻两点走高德步行规划，取真实道路几何。
- **分类自动路线**：先按最近邻贪心串联（起点固定时就近走），再逐段走道路几何。这版没做多起点或 TSP 最优排序。
- **兜底**：高德 key 缺失、网络失败或某一段规划不出来，就退回相邻点直线连线，页面不会崩；上一条还在途的响应会被新选择作废，不会回贴。
- **限流**：一条 n 点路线串行发 n-1 次步行请求，起终点对在会话内缓存；高德配额紧的时候就少放点同屏路线。

### 备注

- AI 返回的内容先做 HTML 转义，再走一版白名单 Markdown 转换才插进 `v-html`，原始脚本会被当成纯文本渲染。
- DeepSeek 后端密钥只从环境变量读，不进打包产物和仓库；地图前端 key（天地图、高德）会随页面暴露在浏览器里，这是前端 key 绕不开的。天地图 key 写在 `MapView.vue` 里，发布后记得去天地图、高德两个平台控制台绑域名白名单、设好限额。
- 数据里还有个别点位坐标标得不准（比如 id=1 武汉大学），这是标绘问题，纠偏修不了，需要对照真实位置人工核一下。配图也还没压缩，整体偏大。

作者：宵夜
