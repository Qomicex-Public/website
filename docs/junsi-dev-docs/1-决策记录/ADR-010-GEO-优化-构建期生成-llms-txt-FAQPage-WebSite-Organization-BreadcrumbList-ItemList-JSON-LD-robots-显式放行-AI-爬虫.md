# ADR-010：GEO 优化：构建期生成 llms.txt、FAQPage/WebSite/Organization/BreadcrumbList/ItemList JSON-LD、robots 显式放行 AI 爬虫

| 属性 | 内容 |
|---|---|
| 状态 | 已采纳 |
| 日期 | 2027-01-01 |
| 决策者 | AI Agent |

## 背景

用户要求做生成式引擎优化（GEO），让 ChatGPT/Perplexity/AI 摘要等更容易抓取与引用官网内容。前置核查：站点传统 SEO 已有逐页独立标题/描述、canonical/hreflang、sitemap、IndexNow，但存在缺口：robots.txt 未显式列出 AI 爬虫、无 llms.txt/llms-full.txt、FAQ 页无 FAQPage 结构化数据、首页只有 SoftwareApplication 且缺 WebSite/Organization、内页无 BreadcrumbList、版本页无 ItemList。用户确认范围 1+2+3（基础层、FAQPage、扩展 JSON-LD），约束为零视觉改动、零新依赖。Gate 0：git fetch 后 origin/master 与本地 HEAD b0e1542 一致，无上游已实现改动。

## 决策

1) public/robots.txt 新增 AI 爬虫 UA 组（GPTBot/OAI-SearchBot/ChatGPT-User/ClaudeBot/Claude-SearchBot/Claude-User/PerplexityBot/Perplexity-User/Google-Extended/Applebot-Extended/CCBot/Bytespider/Amazonbot/meta-externalagent/DuckAssistBot/YouBot），按 robots.txt 语义在组内重复 Allow: / 与 Disallow: /api/，保留原 * 组与 Sitemap。2) 新增 src/lib/llms.ts 的 buildLlms(lang, full)，构建期从现有数据（releases.json、faq.ts、platforms.ts、i18n.ts 功能列表、last-fetch.json）生成 /llms.txt、/llms-full.txt、/en/llms.txt、/en/llms-full.txt（四个静态 endpoint，text/plain; charset=utf-8），含语言互链、最新正式/测试版、平台最低系统版本、页面索引；full 版追加 13 项功能全文、系统要求表、16 条 FAQ 全文、全部版本更新日志，不手写第二份内容源。3) 新增 src/lib/structured-data.ts 统一 JSON-LD 构造器；Base.astro 支持 jsonLd prop，首页输出 SoftwareApplication+WebSite+Organization（实体仍只在首页声明，沿用 ADR-006 原则），带 page prop 的内页自动追加 BreadcrumbList，FAQ 页传入 FAQPage（16 问，双语各自 @id 不同内容），versions 页传入 ItemList（54 版本，SoftwareApplication item 含 softwareVersion/datePublished/url）。4) 新增 scripts/geo.test.mjs（node:test，11+ 断言：FAQPage 结构、面包屑、ItemList、首页实体共享 Organization @id、llms 双语关键信息与互链、robots 放行）。

## 备选方案

### 方案 构建期从现有数据生成 llms.txt（已采纳）
- 优点：版本号/FAQ/平台数据随构建自动更新，不重复维护，与站点单一数据源架构一致，零新依赖
- 缺点：新增 ~150 行 TS 与 4 个 endpoint 文件
- 为何不选：避免内容漂移，GEO 数据与页面天然一致

### 方案 手写 public/llms.txt 静态文件（未采纳）
- 优点：代码最少、无构建逻辑
- 缺点：releases/FAQ 变化后必然过期，形成第二份内容源
- 为何不选：本站数据每次部署由 fetch-site-data.mjs 刷新，静态文件会失真

### 方案 各页面内联 JSON-LD 对象（未采纳）
- 优点：无需共享构造器
- 缺点：zh/en 与 versions 两页重复维护同一对象，易出现双语字段不一致
- 为何不选：集中在 src/lib/structured-data.ts 便于测试与复用

## 影响
- public/robots.txt：新增 AI 爬虫显式放行组
- src/lib/structured-data.ts（新增）：Organization/WebSite/SoftwareApplication/BreadcrumbList/FAQPage/ItemList 构造器
- src/lib/llms.ts（新增）：buildLlms(lang, full) 双语生成
- src/pages/llms.txt.ts、llms-full.txt.ts、en/llms.txt.ts、en/llms-full.txt.ts（新增）：静态文本 endpoint
- src/layouts/Base.astro：jsonLd prop + 统一注入（首页 3 节点、内页 BreadcrumbList）
- src/pages/faq.astro、src/pages/en/faq.astro：传入 FAQPage JSON-LD
- src/pages/versions.astro、src/pages/en/versions.astro：传入 ItemList JSON-LD
- scripts/geo.test.mjs（新增）：GEO 构造器与 robots 断言测试
- 验证：npm run build 通过（14 页 + 4 个 llms 文件）；node --test scripts/*.test.mjs 11/11 通过；构建产物 JSON-LD 节点数 首页3/FAQ2(16问)/versions2(54项)/其余内页1 且全部 JSON.parse 通过；sitemap 仍 14 条且不含 llms；与同数据基线构建逐页对比：15 个 HTML 的 <body> 字节级一致，<head> 去除新增 JSON-LD 后字节级一致（零视觉改动）；astro preview + playwright 走查 /、/faq/、/en/faq/、/versions/、/en/versions/、/about/：JSON-LD 在浏览器可解析、FAQ details 可展开、/llms.txt 与 /en/llms-full.txt HTTP 200（text/plain），console 仅既有 _vercel/insights 本地 404；package.json/package-lock.json 无变更（零新依赖）

## 修订记录
| 日期 | 版本 | 修改内容 | 修改人 |
|---|---|---|---|
| 2027-01-01 | v1.0 | 初版创建 | AI Agent |