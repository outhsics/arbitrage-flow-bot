# 🚀 Arbitrage Bot - Quick Start Guide

## ✅ 第一阶段完成！

您已成功完成 [Arbitrage-Flow-Bot] 的第一阶段开发：

### 📦 已实现功能

1. **Reddit-Listener** (`src/listeners/RedditListener.ts`)
   - 基于 Playwright 的无头浏览器监听
   - 支持多 Subreddit 并行监控
   - 智能过滤低质量内容
   - 自动提取帖子数据（标题、内容、参与度等）

2. **Intent-Analyzer** (`src/analyzers/IntentAnalyzer.ts`)
   - 多维度意图评分系统（0-1分）
   - 智能关键词提取
   - 产品类型识别
   - 垃圾信息过滤

3. **Notification-System** (`src/utils/notifier.ts`)
   - Telegram Bot 即时推送
   - Webhook 集成支持
   - 高价值意图优先级通知

4. **Production Infrastructure**
   - Winston 日志系统（所有商机记录到 `logs/ARBITRAGE.log`）
   - PM2 进程守护配置
   - Cron 定时任务（每5分钟扫描一次）
   - 优雅错误处理和自动重启

## 🎯 快速启动

### 1. 配置环境变量

```bash
cp .env.example .env
```

编辑 `.env` 文件，至少配置：

```env
# 监控的 Subreddit（逗号分隔）
REDDIT_SUBREDDITS=BuyItForLife,gadgets,tech,gaming

# 扫描间隔（分钟）
REDDIT_CHECK_INTERVAL_MINUTES=5

# 最小 engagement 阈值
MIN_UPVOTES_THRESHOLD=10
MIN_COMMENT_COUNT=3
```

### 2. 启动开发模式

```bash
npm run dev
```

查看实时日志：
```bash
tail -f logs/ARBITRAGE.log
```

### 3. 配置 Telegram 通知（可选但推荐）

1. 与 [@BotFather](https://t.me/botfather) 对话创建 Bot
2. 获取 Bot Token
3. 与你的 Bot 发送一条消息
4. 访问 `https://api.telegram.org/bot<TOKEN>/getUpdates` 获取 Chat ID
5. 更新 `.env`：

```env
TELEGRAM_BOT_TOKEN=your_bot_token_here
TELEGRAM_CHAT_ID=your_chat_id_here
```

### 4. 配置 Webhook（可选）

```env
WEBHOOK_URL=https://your-webhook-url.com/alerts
WEBHOOK_ENABLED=true
```

## 📊 日志说明

所有商机和系统运行日志都记录在 `logs/ARBITRAGE.log`：

```
2025-01-18 01:30:00 [INFO]: 🔍 Starting new scan cycle...
2025-01-18 01:30:05 [INFO]: Fetching posts from r/BuyItForLife...
2025-01-18 01:30:08 [INFO]: Fetched 18 qualifying posts from r/BuyItForLife
2025-01-18 01:30:12 [INFO]: ✅ High-intent post found! Score: 0.82 | Product: keyboard | Subreddit: r/gadgets
2025-01-18 01:30:13 [INFO]: 📱 Telegram alert sent for post abc123
2025-01-18 01:30:15 [INFO]: ✅ Scan completed in 13.45s. Found 5 intents, sent 3 alerts.
```

## 🚀 生产环境部署

### 安装 PM2（如果未安装）

```bash
npm install -g pm2
```

### 构建并启动

```bash
# 构建
npm run build

# 启动
npm run pm2:start

# 查看日志
npm run pm2:logs

# 查看状态
pm2 status

# 停止
npm run pm2:stop
```

### 设置开机自启

```bash
pm2 startup
pm2 save
```

## 📁 项目结构

```
Arbitrage-Flow-Bot/
├── src/
│   ├── listeners/
│   │   └── RedditListener.ts      # Reddit 监听器
│   ├── analyzers/
│   │   └── IntentAnalyzer.ts      # 意图分析器
│   ├── utils/
│   │   ├── logger.ts              # 日志系统
│   │   ├── config.ts              # 配置管理
│   │   └── notifier.ts            # 通知服务
│   ├── types/
│   │   └── index.ts               # TypeScript 类型定义
│   └── index.ts                   # 主入口
├── dist/                          # 编译后的 JavaScript
├── logs/
│   └── ARBITRAGE.log              # 商机日志
├── ecosystem.config.json          # PM2 配置
├── package.json
├── tsconfig.json
├── demo.ts                        # 演示脚本
└── README.md                      # 完整文档
```

## 🎯 核心算法说明

### 意图评分系统（0-1分）

| 维度 | 权重 | 说明 |
|------|------|------|
| 模式匹配 | 40% | 匹配"looking for", "need", "recommend"等购买意图模式 |
| 关键词匹配 | 30% | 包含购买相关关键词 |
| 参与度 | 20% | Upvotes + 评论数 |
| 时效性 | 10% | 24小时内发布获得加分 |

### 通知触发条件

- 紧急程度：Medium 或 High
- 或置信度 > 0.7

### 垃圾信息过滤

- 过度营销文案
- 免费/诈骗内容
- 低参与度帖子
- 已删除用户

## 📈 预期效果

运行后，您将在 `logs/ARBITRAGE.log` 中看到类似输出：

```
✅ High-intent post found! Score: 0.85 | Product: headphones | Subreddit: r/BuyItForLife
📱 Telegram alert sent for post xyz789
✅ Scan completed in 12.3s. Found 7 intents, sent 4 alerts.
```

## 🚧 下一步开发（第二阶段）

### 计划功能：

1. **Supplier-Matcher**: 1688/AliExpress 产品匹配
   - 自动搜索高评分供应商
   - 价格和利润率计算
   - 供应链可靠性评估

2. **Conversion-Gen**: 自动生成落地页
   - 基于 Tailwind + Vite
   - 一键生成产品展示页
   - SEO 优化

3. **Affiliate-Link**: 自动生成联盟营销链接
   - Amazon Associates
   - 其他联盟平台集成

## 🤝 贡献

欢迎提交 Issue 和 Pull Request！

## ⚠️ 重要提醒

1. **遵守 Reddit 服务条款**: 不要过于频繁地请求
2. **合理设置间隔**: 建议至少5分钟扫描间隔
3. **监控资源使用**: 确保服务器资源充足
4. **数据隐私**: 不要记录敏感用户信息

## 📞 支持

如有问题，请：
1. 查看 `logs/ARBITRAGE.log` 和 `logs/error.log`
2. 运行 `npm run pm2:logs` 查看实时日志
3. 提交 Issue 到项目仓库

---

**🎉 恭喜！您已完成第一阶段开发，开始24小时不间断监听全球商机吧！**

Built with ❤️ by Flow Hacker
