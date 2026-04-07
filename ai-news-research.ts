#!/usr/bin/env bun

import { parseArgs } from "util";
import dayjs from "dayjs";
import { mkdir, writeFile } from "fs/promises";
import { join } from "path";

const { values, positionals } = parseArgs({
  args: Bun.argv,
  options: {
    from: { type: "string" },
    to: { type: "string" },
    source: { type: "string" },
    help: { type: "boolean" },
  },
  strict: true,
  allowPositionals: true,
});

if (values.help) {
  console.log(`
AI 行业新闻调研工具

使用方式:
  bun ai-news-research.ts                    # 生成最新 AI 新闻调研报告
  bun ai-news-research.ts --from 2026-04-01 --to 2026-04-07  # 指定日期范围
  bun ai-news-research.ts --source 36kr    # 只获取特定来源

选项:
  --from <日期>    开始日期 (格式: YYYY-MM-DD)
  --to <日期>      结束日期 (格式: YYYY-MM-DD)
  --source <来源>   新闻来源 (36kr/huxiu/liangziwei)
  --help           显示帮助信息
`);
  process.exit(0);
}

const NEWS_SOURCES = [
  { name: "36氪", id: "36kr", url: "https://36kr.com" },
  { name: "虎嗅", id: "huxiu", url: "https://www.huxiu.com" },
  { name: "量子位", id: "liangziwei", url: "https://www.qbitai.com" },
];

const CATEGORIES = [
  "模型发布",
  "融资动态",
  "新产品发布",
  "政策法规",
  "行业观点",
  "技术突破",
];

interface NewsItem {
  id: string;
  title: string;
  source: string;
  date: string;
  summary: string;
  category: string;
  url: string;
  tags: string[];
}

async function generateMockNews(): Promise<NewsItem[]> {
  // 这里是模拟数据，实际使用时会替换为真实的新闻抓取
  const today = dayjs().format("YYYY-MM-DD");

  return [
    {
      id: "1",
      title: "OpenAI 发布 GPT-5 预览版，多模态能力大幅提升",
      source: "36氪",
      date: today,
      summary: "OpenAI 今日正式发布 GPT-5 预览版，在理解能力、推理能力和多模态处理方面都有显著提升。",
      category: "模型发布",
      url: "https://36kr.com/news/1",
      tags: ["OpenAI", "GPT-5", "多模态"],
    },
    {
      id: "2",
      title: "国内 AI 初创公司获得 10 亿融资，估值超百亿",
      source: "虎嗅",
      date: today,
      summary: "专注于垂直领域 AI 应用的国内初创公司今日宣布完成 10 亿元 B 轮融资，估值突破百亿。",
      category: "融资动态",
      url: "https://www.huxiu.com/news/2",
      tags: ["融资", "初创公司", "AI应用"],
    },
    {
      id: "3",
      title: "字节跳动开源最新 AI 推理框架，性能提升 300%",
      source: "量子位",
      date: today,
      summary: "字节跳动今日宣布开源其最新开发的 AI 推理框架，在相同硬件条件下性能提升可达 300%。",
      category: "技术突破",
      url: "https://www.qbitai.com/news/3",
      tags: ["字节跳动", "开源", "推理框架"],
    },
  ];
}

function categorizeNews(news: NewsItem[]): Record<string, NewsItem[]> {
  const categorized: Record<string, NewsItem[]> = {};

  CATEGORIES.forEach((cat) => {
    categorized[cat] = [];
  });

  news.forEach((item) => {
    if (categorized[item.category]) {
      categorized[item.category].push(item);
    } else {
      // 如果没有匹配的分类，放到"行业观点"
      categorized["行业观点"].push(item);
    }
  });

  return categorized;
}

function generateMarkdownReport(news: NewsItem[], date: string): string {
  const categorized = categorizeNews(news);

  let markdown = `# AI 行业新闻调研报告 - ${date}

> 报告生成时间: ${dayjs().format("YYYY-MM-DD HH:mm:ss")}

---

## 📊 概览

本次报告共收录 **${news.length}** 条 AI 行业新闻。

---

`;

  CATEGORIES.forEach((category) => {
    const items = categorized[category];
    if (items.length > 0) {
      markdown += `## ${category}

`;

      items.forEach((item, index) => {
        markdown += `### ${index + 1}. ${item.title}

- **来源**: ${item.source}
- **时间**: ${item.date}
- **摘要**: ${item.summary}
- **标签**: ${item.tags.map((tag) => `\`${tag}\``).join(" ")}
- **链接**: ${item.url}

`;
      });

      markdown += `
---

`;
    }
  });

  markdown += `
## 📝 说明

本报告由 AI 行业新闻调研工具自动生成。

---

**报告结束**
`;

  return markdown;
}

async function main() {
  console.log("🤖 AI 行业新闻调研工具");
  console.log("================================");

  // 创建报告目录
  const reportsDir = join(__dirname, "reports");
  await mkdir(reportsDir, { recursive: true });

  // 确定日期范围
  const fromDate = values.from || dayjs().subtract(7, "day").format("YYYY-MM-DD");
  const toDate = values.to || dayjs().format("YYYY-MM-DD");
  const targetSource = values.source;

  console.log(`📅 日期范围: ${fromDate} 至 ${toDate}`);
  if (targetSource) {
    console.log(`📰 新闻来源: ${targetSource}`);
  }
  console.log("");

  // 获取新闻（这里使用模拟数据，实际使用时替换为真实抓取）
  console.log("🔍 正在获取新闻...");
  const news = await generateMockNews();

  // 过滤来源（如果指定）
  let filteredNews = news;
  if (targetSource) {
    filteredNews = news.filter((item) => {
      const sourceMap: Record<string, string> = {
        "36kr": "36氪",
        "huxiu": "虎嗅",
        "liangziwei": "量子位",
      };
      return item.source === sourceMap[targetSource];
    });
  }

  console.log(`✅ 共获取 ${filteredNews.length} 条新闻`);
  console.log("");

  // 生成报告
  console.log("📝 正在生成报告...");
  const reportDate = dayjs().format("YYYY-MM-DD");
  const reportContent = generateMarkdownReport(filteredNews, reportDate);

  // 保存报告
  const reportPath = join(reportsDir, `ai-news-${reportDate}.md`);
  await writeFile(reportPath, reportContent, "utf-8");

  console.log(`✅ 报告已保存: ${reportPath}`);
  console.log("");
  console.log("🎉 完成！");
  console.log("");
  console.log("报告预览:");
  console.log("----------------");
  console.log(reportContent.slice(0, 500) + "...");
}

main().catch((error) => {
  console.error("❌ 错误:", error);
  process.exit(1);
});
