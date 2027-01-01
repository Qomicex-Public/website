# ADR-012：FAQ 重写为技术向：20 题 6 分类，首页展示 Java/加载器/日志/联机/内存 5 题

| 属性 | 内容 |
|---|---|
| 状态 | 已采纳 |
| 日期 | 2027-01-01 |
| 决策者 | AI Agent |

## 背景

用户反馈原 FAQ「没有技术含量」：首页展示的 5 题（支持哪些版本/加载器/模组来源/联机/免费）偏营销；FAQ 页 16 题多条与产品现状不符——称「暂不支持一键导入其他启动器」（实际已支持目录扫描 .minecraft 与 MultiMC/Prism 导入）、加载器列表缺 LegacyFabric/Babric 与兼容回退规则、Java 版本只写「1.17+ 用 17+」（实际 1.20.5+ 需 21、26.1+ 需 25）、崩溃日志称仅手动上传（实际 loganalysis/analyze-crash 自动上传 mclo.gs）。

## 决策

以 docs.qomicex.top 与 Qomicex.Tauri 源码为准重写双语 faq.ts 为 20 题，按 6 类（运行时与平台/实例与整合包/联机与下载/排障与性能/账户与安全/扩展与开源）分组；FaqItem 新增 id/category；FAQ 页分组渲染并在 intro/seo 描述同步；首页 getHomeFaqs 改为按稳定 id 选 5 题（java-versions/loaders/crash-analysis/multiplayer/memory-tuning），FAQPage JSON-LD 仍与可见问答同源一致；geo.test 增加 id 唯一/分类有效/首页子集断言。同步修正隐私问答为崩溃分析自动上传 mclo.gs（手动粘贴不上传）。未改用户协议 8.2 措辞（仍写手动触发，与实现不一致，待单独决定是否修订法律文本）。

## 备选方案

### 方案 技术向重写 + 分类 + 首页换 5 题（已采纳）
- 优点：内容对齐文档/源码，覆盖排障与进阶用户真实痛点，首页展示即体现技术含量，FAQPage 结构不变
- 缺点：FAQ 内容变动大，需要维护者核对产品变更；FAQ 页新增分类标题的可视变化
- 为何不选：直接回应用户反馈并修正事实错误

### 方案 只改首页 5 题、FAQ 页不重写（未采纳）
- 优点：改动面最小
- 缺点：FAQ 页仍保留过期/错误说法（迁移、Java、崩溃上传）
- 为何不选：事实错误必须修正

## 影响
- src/data/faq.ts：重写双语 20 题、新增 FaqCategory/faqCategories/getHomeFaqs 按 id 选取
- src/pages/faq.astro、src/pages/en/faq.astro：按 6 类分组渲染、导语更新
- src/components/index/Home.astro：首页 FAQ 副标题与 5 条技术问题（随 getHomeFaqs 自动变化）
- src/i18n.ts：seo.faq.desc 中英文更新为技术向描述
- scripts/geo.test.mjs：新增 id/分类断言，首页子集断言改为稳定 id；14/14 通过
- 验证：npx astro build 通过；dist FAQ 页 20 个 details/FAQPage 20 问/6 个分类 h2，首页 FAQPage 5 问且与可见 5 条一致；仅首页与两个 FAQ 页 body 变化、其余 11 页 body 字节一致；llms-full 自动包含技术向 FAQ；preview + playwright 走查分组渲染与折叠展开正常

## 修订记录
| 日期 | 版本 | 修改内容 | 修改人 |
|---|---|---|---|
| 2027-01-01 | v1.0 | 初版创建 | AI Agent |