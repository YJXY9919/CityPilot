# CityPilot · 发现不一样的武汉

武汉本地游玩地点推荐 + 地图可视化的 Web 前端单页应用。支持分类筛选、地点详情、AI 推荐/兴趣方案/路线规划，以及基于 OpenLayers 的地图点位与经典路线展示。

## 技术栈

- **框架**：Vue 3.5（`<script setup>` 组合式 API）
- **路由**：vue-router 4.5（hash 路由，兼容纯静态托管）
- **地图**：OpenLayers 10.9（天地图底图）
- **路径规划**：高德步行路径规划 Web 服务，相邻景点沿真实道路连线
- **构建**：Vite 8 + `@vitejs/plugin-vue` 6
- **AI**：DeepSeek（`deepseek-chat`），经 Vite 代理转发，浏览器侧不持有密钥

## 快速开始

```bash
# 1. 安装依赖
npm install

# 2. 配置环境变量（复制示例并填入 DeepSeek 密钥）
cp .env.example .env
# 编辑 .env，填入 DEEPSEEK_API_KEY

# 3. 启动开发服务器（端口 3000）
npm run dev

# 4. 生产构建（先校验数据 → 派生图层 → vite build）
npm run build

# 5. 预览构建产物
npm run preview
```

## npm 脚本

| 命令 | 说明 |
|---|---|
| `npm run dev` | 启动开发服务器，端口 3000 |
| `npm run build` | 依次执行 `data:validate` → `data:build` → `vite build` |
| `npm run preview` | 预览生产构建产物 |
| `npm run data:validate` | 校验主数据完整性与地图图层一致性 |
| `npm run data:build` | 由主数据派生 `public/data/features.geojson` |

## 目录结构

```
CityPilot/
├── index.html                  # 应用入口 HTML
├── package.json                # 依赖与脚本
├── vite.config.js              # Vite 配置：base、端口 3000、/api/deepseek 代理
├── .env.example                # 环境变量示例（复制为 .env 后填写）
├── api/deepseek.js             # Serverless 代理函数（Vercel/Netlify 可选后端）
├── .github/workflows/          # GitHub Actions 部署工作流
│
├── public/                     # 静态资源（构建时原样拷贝）
│   ├── data/features.geojson   # 地图图层（派生产物，勿手改）
│   ├── icons/                  # 分类图标
│   └── images/                 # 景点配图与团队头像
│
├── scripts/                    # 数据工程脚本（Node ESM）
│   ├── validate-data.mjs        # 主数据 + 图层一致性校验
│   └── build-geojson.mjs       # 从主数据派生 GeoJSON，追加附加要素
│
└── src/
    ├── main.js                 # 应用入口
    ├── App.vue                 # 根组件（导航/路由出口/页脚）
    ├── style.css               # 全局样式
    ├── router/index.js         # 路由表
    ├── data/
    │   ├── places.json         # ★ 主数据源（卡片/详情/AI/地图共用）
    │   └── geo-extras.json     # 地图附加要素（面/聚合点）
    ├── utils/ai.js             # AI 请求封装 + 安全 Markdown 渲染
    ├── utils/coord.js          # WGS-84 ↔ GCJ-02 坐标纠偏
    ├── utils/amapRoute.js     # 高德步行规划封装（纠偏闭环 + 兜底）
    ├── components/             # 通用 UI 组件
    └── views/                  # 页面级组件
```

## 数据模型与派生链路

### 主数据源 `src/data/places.json`

全站唯一地点事实源，字段如下：

| 字段 | 类型 | 说明 |
|---|---|---|
| `id` | number | 稳定主键，路由、地图选中、路线串联均按它关联 |
| `name` | string | 地点名称（展示与 AI 文本匹配用） |
| `category` | string | 主分类：`学习` / `美食` / `摄影` / `运动` / `放松` |
| `theme` | string | 主题大类：校园文化 / 文博探索 / 地道美食 / 文艺街区 / 地标观光 / 自然风光 / 运动场馆 |
| `tags` | string[] | 标签数组 |
| `longitude` / `latitude` | number \| null | 经纬度，成对出现或同时为空 |
| `image` | string | 图片路径（相对 public 根目录），无图为空字符串 |
| `address` | string | 中文地址，无地址为空字符串 |
| `rating` | number \| null | 评分（0–5），无评分为 `null` |
| `description` | string | 介绍文案 |

### 派生规则

- 修改 `places.json` 后运行 `npm run data:build`，重新生成 `public/data/features.geojson`。
- 坐标齐全的主表条目生成 Point 要素；`geo-extras.json` 中的面/聚合点追加到末尾并分配续接 id。
- `npm run data:validate` 会校验：id 唯一、分类合法、坐标成对且落在武汉范围、图片存在、评分范围，以及主表与图层的 id/坐标/名称一致。
- **坐标系口径**：主表与天地图底图统一按 **WGS-84（EPSG:4326）** 维护。高德接口出入参为 GCJ-02，`utils/coord.js` 在算路前后做纠偏闭环；新增点位请使用 WGS-84 坐标，避免与高德/百度坐标混用。

## 路由

| 路径 | 页面 | 说明 |
|---|---|---|
| `/` | HomeView | 首页：搜索、AI 快速问答、分类筛选、推荐卡片 |
| `/map` | MapView | 全屏地图页 |
| `/about` | AboutView | 关于 / 团队介绍 |
| `/place/:id` | PlaceDetail | 地点详情 |
| `/ai` | AIView | AI 自由对话 |
| `/ai-interest` | AIInterestView | AI 兴趣推荐 |
| `/ai-route` | AIRouteView | AI 路线规划 |

## 环境变量

| 变量 | 说明 |
|---|---|
| `DEEPSEEK_API_KEY` | DeepSeek 密钥，用于开发代理转发；`.env` 已被 `.gitignore` 忽略，请勿提交真实值 |
| `VITE_AMAP_KEY` | 高德 Web 服务 key，步行路径规划用；纯静态打包后会内联进客户端 bundle，需在高德控制台配域名白名单与配额 |
| `VITE_BASE` | 站点 base 子路径，默认 `/CityPilot/`；仓库名变更或部署到根路径时调整 |

> 本地开发代理在 `vite.config.js` 中把 `/api/deepseek` 转发到 `https://api.deepseek.com` 并注入密钥。线上环境由后端 / Serverless 函数承担同样的代理与鉴权。

## 部署

### 部署到 GitHub Pages（静态站点）

仓库已包含 `.github/workflows/deploy-pages.yml`，推送到 `main` 后由 GitHub Actions 自动构建并发布：

1. 仓库 **Settings → Pages**，把 Source 设为 **GitHub Actions**；
2. 在 **Settings → Secrets and variables → Actions** 配置 Secret `VITE_AMAP_KEY`（高德 key），构建时注入；未配置时线上路线回退为直线连线，不影响站点；
3. 推送代码到 `main`，Actions 会自动执行 `npm run build` 并发布；
4. 访问 `https://<用户名>.github.io/CityPilot/`。

> 路由采用 hash 模式，子路由刷新不会 404；静态资源已按 `/CityPilot/` 子路径配置。若仓库名或用户名不同，调整 `.env.example` 中的 `VITE_BASE`。

### AI 后端说明（重要）

GitHub Pages 是纯静态托管，**不能运行后端、也不能持有密钥**：

- **GitHub Pages 部署**：地图、卡片、详情、搜索在线可用；AI 对话在线不可用，页面会提示"需在本地运行"。AI 功能在本地 `npm run dev` 下可用。
- **需要在线 AI**：把项目部署到支持 Serverless 函数的平台（如 Vercel / Netlify），仓库自带的 `api/deepseek.js` 会作为代理函数运行；在平台后台把 `DEEPSEEK_API_KEY` 配为环境变量（Secret），密钥不进入前端打包产物。

### 本地开发

```bash
cp .env.example .env   # 填入 DEEPSEEK_API_KEY
npm install
npm run dev
```

## 安全说明

- AI 返回内容先经 HTML 转义，再做有限白名单 Markdown 转换后才插入 `v-html`，原始 HTML/脚本会被渲染为纯文本。
- **DeepSeek 后端密钥**只从环境变量读取，不进入前端打包产物与仓库；若曾泄露，请到 DeepSeek 平台轮换后更新本地 `.env`。
- **地图前端 key（天地图 / 高德）**会随页面暴露在浏览器中，这是前端 key 的固有特性：仓库不存高德明文（由 Secret 注入），但发布后需在天地图、高德控制台分别绑定域名白名单并设置配额限额，防止被盗刷。

## 路线规划机制

- **经典路线**：点位顺序在 `MapView.vue` 的 `classicRoutes` 中人工维护，保证区域聚集与顺路；相邻两点之间调高德步行规划，取真实道路几何连线。
- **分类自动路线**：先按最近邻贪心排序（起点固定时就近串联），再逐段走高德道路几何；本次未做多起点 / TSP 最优排序。
- **兜底**：高德 key 缺失、网络失败或某一段无法规划时，该路线回退为相邻点直线连线，站点不崩；在途的旧路线响应会被新选择作废，避免回贴。
- **限流**：一条 n 点路线串行发起 n-1 次步行请求，起终点对在会话内缓存；高德配额不足时请缩减同屏路线点数。

## 备注

- 主表坐标按 WGS-84 维护，高德 GCJ-02 与天地图 WGS-84 的纠偏在 `utils/coord.js` 闭环。
- 数据中个别点位（如武汉大学 id=1）原始坐标偏差较大，属数据标绘问题，无法靠坐标纠偏修复，需人工对照真实位置核对修正。
- 天地图底图密钥在 `MapView.vue` 内配置，上线前请确认配额与暴露方式。
