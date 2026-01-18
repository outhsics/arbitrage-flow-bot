<div align="center">

  ![Arbitrage Flow Bot Logo](https://img.shields.io/badge/套利-流量机器人-blue?style=for-the-badge&labelColor=informational)
  ![版本](https://img.shields.io/badge/版本-1.0.0-green.svg?style=for-the-badge)
  ![Node](https://img.shields.io/badge/node-%3E%3D18.0.0-brightgreen.svg?style=for-the-badge)
  ![TypeScript](https://img.shields.io/badge/typescript-4.9%2B-blue.svg?style=for-the-badge)
  ![许可证](https://img.shields.io/badge/许可证-MIT-purple.svg?style=for-the-badge)

  # 🎯 套利流量机器人

  ### **24小时全球需求监控与自动化套利系统**

  [![在线演示](https://img.shields.io/badge/演示-在线-brightgreen.svg?style=flat-square)](https://docs-site-kqolxygh6-outhsics-projects.vercel.app)
  [![PR 欢迎](https://img.shields.io/badge/PRs-欢迎-brightgreen.svg?style=flat-square)](http://makeapullrequest.com)
  [![GitHub stars](https://img.shields.io/github/stars/outhsics/arbitrage-flow-bot?style=social)](https://github.com/outhsics/arbitrage-flow-bot/stargazers)

  **👉 [在线演示](https://docs-site-kqolxygh6-outhsics-projects.vercel.app)** | **自动发现 Reddit 购买意图 → 匹配供应商 → 生成转化页面**

  [功能特性](#-功能特性) • [在线演示](https://docs-site-kqolxygh6-outhsics-projects.vercel.app) • [快速开始](#-快速开始) • [English](./README.md)

</div>

---

## 📖 项目简介

**套利流量机器人（Arbitrage Flow Bot）** 是一个智能自动化系统，通过监控社交媒体平台（Reddit）上的购买意图，使用 AI 驱动的算法进行分析，并帮助您快速响应新兴的市场机会。非常适合代发货商、联盟营销者和电商创业者。

### 🎯 使用场景

- **代发货（Dropshipping）**: 在产品成为主流趋势之前识别它们
- **联盟营销**: 尽早捕获购买意图并提供相关产品推荐
- **市场研究**: 监控垂直领域的消费者需求模式
- **潜在客户开发**: 自动识别高意向的潜在客户
- **趋势发现**: 实时发现新兴产品趋势

### ✨ 核心优势

- ⚡ **实时监控**: 24/7 自动扫描 Reddit 社区
- 🎯 **AI 驱动分析**: 多维度意图评分算法
- 📱 **即时通知**: 通过 Telegram 和 Webhook 接收高价值机会提醒
- 🚀 **生产就绪**: 注重可靠性、可扩展性和可维护性
- 🔒 **隐私保护**: 不收集用户数据，仅分析公开帖子

---

## 🌟 功能特性

### 📡 Reddit 监听器
- **多 Subreddit 监控**: 同时跟踪多个社区
- **智能过滤**: 自动过滤低质量和垃圾内容
- **基于参与度的筛选**: 专注于有真实社区兴趣的帖子
- **无头浏览器**: 使用 Playwright 进行可靠的数据提取

### 🧠 意图分析器
- **多维度评分**: 结合模式匹配、关键词、参与度和时效性
- **产品提取**: 自动从帖子中识别产品类别
- **垃圾检测**: 高级过滤以消除不相关内容
- **紧急度评估**: 按紧急程度分类意图（低/中/高）

### 📢 通知系统
- **Telegram 集成**: 即时推送通知到您的手机
- **Webhook 支持**: 轻松集成 Slack、Discord 或自定义系统
- **基于优先级的警报**: 专注于高置信度、高紧急度的机会
- **批量汇总**: 定期扫描摘要以便快速审查

### 🛡️ 生产基础设施
- **强大的日志**: 基于 Winston 的日志，支持轮转和错误跟踪
- **进程管理**: PM2 集成，支持自动重启和监控
- **Cron 调度**: 可配置的扫描间隔
- **错误处理**: 优雅的错误恢复和通知
- **TypeScript**: 完整类型安全，更好的可维护性

---

## 🚀 快速开始

### 前置要求

- **Node.js** >= 18.0.0
- **npm** 或 **yarn**
- **PM2**（用于生产部署）

### 安装

```bash
# 克隆仓库
git clone https://github.com/outhsics/arbitrage-flow-bot.git
cd arbitrage-flow-bot

# 安装依赖
npm install

# 安装 Playwright 浏览器
npm run postinstall
```

### 基础配置

```bash
# 复制环境变量模板
cp .env.example .env

# 编辑 .env 文件
nano .env
```

**最小 `.env` 配置**:

```env
# Reddit 监控
REDDIT_SUBREDDITS=BuyItForLife,gadgets,tech,gaming
REDDIT_CHECK_INTERVAL_MINUTES=5

# 参与度阈值
MIN_UPVOTES_THRESHOLD=10
MIN_COMMENT_COUNT=3
```

### 运行机器人

```bash
# 开发模式（支持自动重载）
npm run dev

# 构建生产版本
npm run build

# 使用 PM2 启动
npm run pm2:start

# 查看日志
npm run pm2:logs

# 停止机器人
npm run pm2:stop
```

### 演示

```bash
# 运行演示查看意图分析实际效果
node demo.js
```

---

## ⚙️ 配置

### 环境变量

| 变量 | 描述 | 默认值 | 必需 |
|------|------|--------|------|
| `REDDIT_SUBREDDITS` | 要监控的 Subreddit 列表（逗号分隔） | `BuyItForLife,gadgets,tech` | 否 |
| `REDDIT_CHECK_INTERVAL_MINUTES` | 扫描间隔（分钟） | `5` | 否 |
| `MIN_UPVOTES_THRESHOLD` | 帖子资格的最低 upvotes 数 | `10` | 否 |
| `MIN_COMMENT_COUNT` | 帖子资格的最低评论数 | `3` | 否 |
| `KEYWORD_FILTERS` | 购买意图关键词（逗号分隔） | `buy,looking for,need` | 否 |
| `TELEGRAM_BOT_TOKEN` | Telegram bot token | - | 否* |
| `TELEGRAM_CHAT_ID` | 发送警报的 Telegram chat ID | - | 否* |
| `WEBHOOK_URL` | 自定义集成的 Webhook URL | - | 否* |
| `WEBHOOK_ENABLED` | 启用 webhook 通知 | `false` | 否 |
| `LOG_LEVEL` | 日志级别 (`error`, `warn`, `info`, `debug`) | `info` | 否 |

*通知功能需要

### Telegram 设置（推荐）

1. 通过 Telegram 的 [@BotFather](https://t.me/botfather) 创建 bot
2. 复制 bot token
3. 向您的 bot 发送一条消息
4. 获取您的 chat ID: `https://api.telegram.org/bot<YOUR_BOT_TOKEN>/getUpdates`
5. 将两者添加到您的 `.env` 文件

### 高级配置

**自定义 Subreddit 策略**:

```env
# 科技产品监控
REDDIT_SUBREDDITS=buildapc,headphones,mechanicalkeyboards,SuggestALaptop

# 家居园艺
REDDIT_SUBREDDITS=BuyItForLife,HomeDecor,Cooking

# 游戏装备
REDDIT_SUBREDDITS=gaming,gamecollecting,pcmasterrace
```

**激进过滤（仅高质量）**:

```env
MIN_UPVOTES_THRESHOLD=50
MIN_COMMENT_COUNT=20
```

**广泛发现（包括新兴帖子）**:

```env
MIN_UPVOTES_THRESHOLD=5
MIN_COMMENT_COUNT=1
```

---

## 📊 意图评分系统

机器人使用多维度评分算法（0.0 - 1.0）:

| 维度 | 权重 | 描述 |
|-----------|--------|-------------|
| **模式匹配** | 40% | 匹配购买意图模式（"looking for", "need", "recommend"） |
| **关键词匹配** | 30% | 存在购买相关关键词 |
| **参与度** | 20% | Upvotes + 评论数 |
| **时效性** | 10% | 24小时内发布的帖子加分 |

### 警报触发条件

当满足以下条件时发送通知：
- 紧急程度为 **中** 或 **高**
- 或置信度超过 **0.7 (70%)**

### 评分示例

```
帖子: "Looking for a durable mechanical keyboard for programming"
├─ 模式匹配: ✓ (40%)
├─ 关键词: "looking for", "need" ✓ (30%)
├─ 参与度: 47 upvotes, 23 comments (15%)
└─ 时效性: 2小时前 ✓ (10%)
   置信度: 73.3%
```

---

## 🏗️ 架构

```
┌─────────────────────────────────────────────────────────────┐
│                     套利流量机器人                            │
├─────────────────────────────────────────────────────────────┤
│                                                               │
│  ┌──────────────┐    ┌──────────────┐    ┌──────────────┐ │
│  │   Reddit     │───▶│    意图       │───▶│   通知服务   │ │
│  │   监听器     │    │   分析器     │    │              │ │
│  │              │    │              │    │  Telegram    │ │
│  │ Playwright   │    │  多维评分    │    │  Webhook     │ │
│  │  Chromium    │    │              │    │              │ │
│  └──────────────┘    └──────────────┘    └──────────────┘ │
│         │                    │                    │         │
│         ▼                    ▼                    ▼         │
│  ┌──────────────┐    ┌──────────────┐    ┌──────────────┐ │
│  │  已过滤的    │    │  高置信度    │    │   即时警报   │ │
│  │    帖子      │    │    意图      │    │              │ │
│  └──────────────┘    └──────────────┘    └──────────────┘ │
│                                                               │
│  ┌──────────────────────────────────────────────────────┐  │
│  │                   Winston 日志系统                    │  │
│  │          (logs/ARBITRAGE.log + error.log)            │  │
│  └──────────────────────────────────────────────────────┘  │
│                                                               │
│  ┌──────────────────────────────────────────────────────┐  │
│  │                    PM2 进程管理                      │  │
│  │           (自动重启 + 监控)                          │  │
│  └──────────────────────────────────────────────────────┘  │
│                                                               │
└─────────────────────────────────────────────────────────────┘
                        │
                        ▼
              ┌─────────────────┐
              │  Cron 定时任务  │
              │   (每5分钟)     │
              └─────────────────┘
```

---

## 🔧 技术栈

| 组件 | 技术 | 用途 |
|-----------|-----------|---------|
| **运行时** | Node.js 18+ | 服务器端 JavaScript |
| **语言** | TypeScript 5+ | 类型安全开发 |
| **浏览器自动化** | Playwright | 可靠的网页抓取 |
| **日志** | Winston 3+ | 专业日志框架 |
| **调度** | Cron | 周期性任务执行 |
| **进程管理** | PM2 | 生产部署 |
| **通知** | node-telegram-bot-api | Telegram 集成 |
| **HTTP 客户端** | Axios | Webhook 请求 |

---

## 📈 使用示例

### 示例 1: 发现高价值键盘机会

**输入帖子**:
> "Looking for a durable mechanical keyboard for programming. Budget around $100-150. Any recommendations?"

**机器人分析**:
```json
{
  "product": "机械键盘",
  "confidence": 0.733,
  "urgency": "MEDIUM",
  "keywords": ["looking for", "need", "durable"],
  "subreddit": "r/gadgets",
  "engagement": {
    "upvotes": 47,
    "comments": 23
  }
}
```

**操作**: ✅ 已发送 Telegram 通知

### 示例 2: 紧急礼品请求

**输入帖子**:
> "Need urgent help finding a gift for my husband. He's into photography. Looking for a camera bag under $100."

**机器人分析**:
```json
{
  "product": "相机包",
  "confidence": 0.577,
  "urgency": "HIGH",
  "keywords": ["urgent", "gift", "looking for"],
  "subreddit": "r/BuyItForLife",
  "engagement": {
    "upvotes": 15,
    "comments": 8
  }
}
```

**操作**: ✅ 已发送 Telegram 通知（高优先级）

### 示例 3: 非购买内容

**输入帖子**:
> "Just bought this amazing gaming setup! Check out my new battlestation with RGB lighting everywhere!"

**机器人分析**:
```
状态: 未检测到购买意图
原因: 没有匹配的模式或关键词
```

**操作**: ❌ 无通知

---

## 🗺️ 开发路线图

### ✅ 第一阶段: 基础（已完成）
- [x] Reddit 监控系统
- [x] 意图分析引擎
- [x] 通知基础设施
- [x] 生产部署设置

### 🚧 第二阶段: 供应商匹配（开发中）
- [ ] 1688.com 集成
- [ ] AliExpress API 集成
- [ ] 价格比较引擎
- [ ] 利润率计算器
- [ ] 供应商可靠性评分

### 📅 第三阶段: 转化生成（计划中）
- [ ] 自动落地页生成
- [ ] Tailwind + Vite 集成
- [ ] SEO 优化
- [ ] A/B 测试框架
- [ ] 联盟链接生成

### 🎯 第四阶段: 高级功能（未来）
- [ ] 多平台支持（Twitter, 论坛）
- [ ] 机器学习模型
- [ ] 情感分析
- [ ] 趋势预测算法
- [ ] Web 仪表板
- [ ] API 用于第三方集成

---

## 🤝 贡献

我们欢迎社区贡献！以下是您可以帮助的方式：

### 报告问题

1. 检查现有的 [Issues](https://github.com/outhsics/arbitrage-flow-bot/issues)
2. 创建新 issue，提供详细信息
3. 包含日志、错误消息和重现步骤

### 提交 Pull Request

1. Fork 仓库
2. 创建功能分支 (`git checkout -b feature/amazing-feature`)
3. 进行更改
4. 如适用，添加测试
5. 确保通过 linting (`npm run lint`)
6. 提交更改 (`git commit -m 'Add amazing feature'`)
7. 推送到分支 (`git push origin feature/amazing-feature`)
8. 打开 Pull Request

### 开发指南

- 遵循现有代码风格
- 编写有意义的提交消息
- 根据需要更新文档
- 彻底测试您的更改

---

## 📝 许可证

本项目采用 MIT 许可证 - 详见 [LICENSE](LICENSE) 文件。

---

## ⚠️ 免责声明

本工具仅供教育和研究目的使用。用户有责任：

- 遵守 Reddit 的服务条款和 API 使用政策
- 尊重速率限制，避免过度请求
- 遵守当地法律法规
- 确保合乎道德地使用收集的数据

**不隶属于或被 Reddit 认可。**

---

## 📞 支持与社区

- 📧 邮箱: support@arbitrage-flow-bot.com
- 💬 Discord: [加入我们的 Discord 服务器](https://discord.gg/xxxxx)
- 🐦 Twitter: [@ArbitrageBot](https://twitter.com/ArbitrageBot)
- 📖 文档: [完整文档](https://docs.arbitrage-flow-bot.com)
- 💡 功能请求: [GitHub Issues](https://github.com/outhsics/arbitrage-flow-bot/issues)

---

## 🙏 致谢

- **Playwright** - 可靠的浏览器自动化
- **Winston** - 专业日志框架
- **PM2** - 生产进程管理器
- **Telegram** - 通知交付平台
- **开源社区** - 使用的工具和库

---

## 🌟 Star 历史

[![Star History Chart](https://api.star-history.com/svg?repos=outhsics/arbitrage-flow-bot&type=Date)](https://star-history.com/#outhsics/arbitrage-flow-bot&Date)

---

<div align="center">

  **由 Flow Hacker 用 ❤️ 构建**

  [⬆ 返回顶部](#-套利流量机器人)

  **如果您觉得这个项目有用，请考虑给它一个 ⭐️！**

</div>
