# Japan Monitor 🇯🇵

**日本リアルタイム情報監視ダッシュボード** — AI 驱动的日本新闻聚合、地缘政治监控与基础设施追踪统一态势感知界面。

基于 [worldmonitor](https://github.com/koala73/worldmonitor) 深度改造，专注日本及周边地区。

---

## 功能概览

### 🗺️ 交互式地图
- **25+ 数据图层** — 冲突区、军事基地、核设施、海底电缆、管道、卫星火灾检测、社会动荡、自然灾害、数据中心等
- **Deck.gl + MapLibre GL** 双层 WebGL 渲染架构
- **智能聚类** — 低缩放级别自动聚合，放大展开
- **渐进显示** — 细节图层（基地、核设施、数据中心）仅在放大时出现

### 📰 日本新闻聚合
- **NHK、共同通信、时事通信、朝日新闻** 等 30+ 日本新闻源
- **Yahoo! Japan、产经新闻、读卖新闻** RSS 实时抓取
- 按主题自动分类：政治、经济、安全、科技、社会、国际
- AI 新闻摘要与标题翻译（支持中/日/韩/英）

### 🌏 多语言支持 (i18n)
- **日本語** 🇯🇵 — 主要语言
- **中文** 🇨🇳
- **한국어** 🇰🇷
- **English** 🇬🇧
- 面板标题、图层控制、分类标签、地图弹窗全部国际化

### 🌋 JMA 地震与气象
- 日本气象厅 (JMA) 地震实时数据集成
- 天气预警/警报推送
- 震度速报弹窗

### 📺 日本直播频道
- NHK World、TBS News、ANN News 等日本电视实时直播
- 嵌入式播放器

### 🤖 AI 分析
- G4F API 驱动的新闻摘要生成
- 多语言标题翻译服务
- 威胁分类与事件评估

### 📊 数据面板
| 面板 | 功能 |
|------|------|
| News | 实时新闻流（按主题分类） |
| Insights | AI 综合分析 |
| Monitor | 关键指标监控 |
| Market | 日经225、TOPIX 等市场数据 |
| Economic | 经济指标追踪 |
| GDELT Intel | 全球事件数据库情报 |
| Strategic Risk | 战略风险评估 |
| Satellite Fires | 卫星火灾检测 |
| CII | 综合不稳定指数 |
| Cascade | 级联风险分析 |

---

## 技术栈

| 类别 | 技术 |
|------|------|
| 前端框架 | TypeScript + Vite |
| 地图引擎 | Deck.gl + MapLibre GL JS |
| 后端 API | Vercel Edge Functions (Node.js) |
| AI 服务 | G4F API (gpt-4o-mini) |
| ML 推理 | ONNX Runtime (浏览器端) |
| 数据可视化 | D3.js |
| 国际化 | 自建 i18n 系统（4 语言） |
| 部署 | Vercel |

---

## 项目结构

```
src/
├── App.ts                    # 主应用入口
├── components/
│   ├── DeckGLMap.ts          # Deck.gl 地图组件 (~3000行)
│   ├── MapPopup.ts           # 地图弹窗系统 (~2100行)
│   ├── NewsPanel.ts          # 新闻面板
│   ├── InsightsPanel.ts      # AI 分析面板
│   ├── MarketPanel.ts        # 市场数据面板
│   └── ...                   # 其他面板组件
├── config/
│   ├── feeds.ts              # 日本新闻源配置
│   ├── entities.ts           # 监控实体
│   ├── geo.ts                # 地理数据
│   └── variants/             # 功能变体配置
├── i18n/
│   ├── index.ts              # i18n 核心（t(), setLang()）
│   └── locales/
│       ├── en.ts             # English
│       ├── ja.ts             # 日本語
│       ├── zh.ts             # 中文
│       └── ko.ts             # 한국어
├── services/
│   ├── jma-earthquakes.ts    # JMA 地震数据
│   ├── japan-weather.ts      # 日本气象数据
│   ├── translate.ts          # 翻译服务
│   ├── summarization.ts      # AI 摘要服务
│   ├── threat-classifier.ts  # 威胁分类器
│   └── ...                   # 其他数据服务
└── styles/
    └── main.css              # 全局样式

api/
├── g4f-summarize.js          # AI 摘要 API
├── g4f-translate.js          # 翻译 API
├── jma-weather.js            # JMA 天气 API
├── rss-proxy.js              # RSS 代理
├── earthquakes.js            # 地震数据 API
└── ...                       # 其他 API 端点 (50+)
```

---

## 快速开始

```bash
# 克隆仓库
git clone https://github.com/good1uck/japan-monitor.git
cd japan-monitor

# 安装依赖
npm install

# 启动开发服务器
npx vite --port 3000
```

访问 `http://localhost:3000`

### 环境变量

复制 `.env.example` 为 `.env` 并配置所需的 API 密钥。

---

## 改造要点（相对原项目）

- ✅ 新闻源全部替换为日本/亚洲源（NHK、共同、时事等 30+）
- ✅ 完整 i18n 国际化（日/中/韩/英，650+ 翻译键）
- ✅ JMA 地震数据集成
- ✅ 日本气象预警
- ✅ 日本电视直播频道
- ✅ AI 新闻摘要（G4F）
- ✅ 多语言标题翻译
- ✅ 按主题自动分类（政治/经济/安全/科技/社会/国际）
- ✅ 地图性能优化（10 项）
- ✅ 面板/图层控制全部日语化
- ✅ 威胁分类器添加日语关键词

---

## 许可证

MIT License — 基于 [worldmonitor](https://github.com/koala73/worldmonitor) 改造
