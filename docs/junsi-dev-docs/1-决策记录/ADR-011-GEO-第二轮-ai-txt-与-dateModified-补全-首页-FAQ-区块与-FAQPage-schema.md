# ADR-011：GEO 第二轮：ai.txt 与 dateModified 补全、首页 FAQ 区块与 FAQPage schema

| 属性 | 内容 |
|---|---|
| 状态 | 已采纳 |
| 日期 | 2027-01-01 |
| 决策者 | AI Agent |

## 背景

宝塔 GEO 优化诊断（t.bt.cn/geo/www.qomicex.top/）对首页给出 77/100（26 项检查 7 项未过）：FAQPage schema 0/6、ai.txt/.well-known 0/2、dateModified 新鲜度 1.5/3、定义块/Q&A 标题 0/3、主张密度 0/6（0.5/100 词）、句长 1.5/3（平均 38.6 词/句）、语义三元组 0/3（12%）。同时确认第一轮 GEO 改动已上线：llms.txt 8/8、llms-full 3/3、爬虫准入 18/18、核心 schema 4/4。用户确认范围：零视觉项 + 首页 FAQ 区，不做全量文案重写。

## 决策

新增 public/ai.txt 与 public/.well-known/ai.txt（Allow: /、Disallow: /api/、指向 llms.txt）；structured-data.ts 的 SoftwareApplication/WebSite/FAQPage 增加 dateModified（取 last-fetch.json 的 updatedAt），Base.astro 增加 article:modified_time meta；首页复用 FaqItem 新增 FAQ 区块（getHomeFaqs 取 5 条：版本/加载器/模组来源/联机/免费开源），Home.astro 向 Base 传入同源 FAQPage JSON-LD（5 问，与可见 details 完全一致），并加「全部常见问题」链接到 /faq/。geo.test.mjs 补首页 FAQ 子集、dateModified、ai.txt 断言（测试总数 13）。

## 备选方案

### 方案 首页放 5 条 FAQ 子集（已采纳）
- 优点：修 FAQPage/定义块/Q&A 标题三项，且首页词数保持在 800~1500 最优区间内，复用 faq.ts 不新增文案源
- 缺点：首页新增可见区块（已获用户确认）
- 为何不选：单次改动收益最大且与 FAQ 页内容不重复

### 方案 首页放全部 16 条 FAQ（未采纳）
- 优点：FAQPage 条目最多
- 缺点：首页词数会超过 1500 最优区间，且与 /faq/ 页面内容高度重复
- 为何不选：篇幅与重复度风险大于收益

### 方案 重写首页功能文案（未采纳）
- 优点：可同时改善主张密度、句长、语义三元组
- 缺点：可见文案改动面大，需逐条文案审核
- 为何不选：用户本轮选择不做全量文案重写

## 影响
- public/ai.txt、public/.well-known/ai.txt（新增）：AI 抓取与引用规则
- src/lib/structured-data.ts：SoftwareApplication/WebSite/FAQPage 增加 dateModified（last-fetch.json updatedAt）
- src/layouts/Base.astro：head 增加 article:modified_time meta
- src/data/faq.ts：新增 getHomeFaqs(lang)（indexes [0,1,8,9,10]）
- src/components/index/Home.astro：首页新增 FAQ 区块（zh/en）并传入 FAQPage JSON-LD
- scripts/geo.test.mjs：新增 2 个测试，共 13 项全部通过
- 验证：npx astro build 通过（14 页）；node --test scripts/*.test.mjs 13/13 通过；dist 核验：首页 4 个 JSON-LD（SoftwareApplication/WebSite/Organization/FAQPage=5 问，visibleDetails=5 一致）、FAQ 页 FAQPage=16 且含 dateModified、其余内页正文与上一版字节级一致；ai.txt 与 .well-known/ai.txt 产出且 preview HTTP 200；sitemap 仍 14 条；playwright 走查首页 zh/en：FAQ 区块 5 条、点击可展开、JSON-LD 与可见问题完全一致、meta modified 存在；console 仅既有本地 _vercel/insights 404

## 修订记录
| 日期 | 版本 | 修改内容 | 修改人 |
|---|---|---|---|
| 2027-01-01 | v1.0 | 初版创建 | AI Agent |