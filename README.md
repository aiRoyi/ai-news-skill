# AI 行业新闻调研 Skill

自动抓取科技媒体最新 AI 新闻，生成结构化的 Markdown 调研报告。

## 功能特点

- 📰 自动抓取科技媒体新闻（36氪、虎嗅、量子位等）
- 📊 按主题分类整理（模型发布、融资、新产品、政策等）
- 📝 生成 Markdown 格式调研报告
- 🔍 支持手动触发更新
- 💾 保存历史报告记录

## 安装

```bash
# 安装依赖
cd /root/.openclaw/workspace/skills/ai-news-research
bun install
```

## 使用方式

```bash
# 生成最新 AI 新闻调研报告
bun ai-news-research.ts

# 指定日期范围
bun ai-news-research.ts --from 2026-04-01 --to 2026-04-07

# 只获取特定来源
bun ai-news-research.ts --source 36kr
```

## 新闻来源

- 36氪
- 虎嗅
- 量子位
- 其他科技媒体

## 分类主题

- 模型发布
- 融资动态
- 新产品发布
- 政策法规
- 行业观点
- 技术突破

## 输出格式

生成完整的 Markdown 报告，包含：
- 新闻标题
- 来源和时间
- 摘要内容
- 主题标签
- 原文链接

## 项目结构

```
ai-news-research/
├── SKILL.md              # OpenClaw 技能说明
├── README.md             # 使用说明
├── ai-news-research.ts    # 主程序
├── package.json          # 依赖配置
├── reports/              # 历史报告
│   └── ai-news-2026-04-07.md
└── .env.example          # 环境变量模板
```

## 配置

创建 `.env` 文件（可选）：

```bash
# 新闻源配置（可配置多个）
NEWS_SOURCES=36kr,huxiu,liangziwei

# 报告保存路径
REPORT_PATH=./reports
```

## 许可证

MIT
