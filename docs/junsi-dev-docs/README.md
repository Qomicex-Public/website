# 项目文档索引
最后更新：2027-01-01 23:23

## 1-决策记录

*ADR 架构决策记录*

- [ADR-001：官网重构：采用 plugin-ui + Astro Islands 静态渲染方案](1-决策记录/ADR-001-官网重构-plugin-ui-Astro-Islands.md)
- [ADR-002：官网 SEO 优化：h1 语义补全 + 标题规范化 + OG/robots/sitemap 修复](1-决策记录/ADR-002-官网SEO优化-h1与标题规范化-OG-robots-sitemap修复.md)
- [ADR-003：修复「下载正式版」跳转 GitHub 页：GitHub releases 分页截断导致正式版数据缺失](1-决策记录/ADR-003-修复下载正式版跳GitHub页-releases分页截断.md)
- [ADR-004：官网综合优化：Header 品牌与 Tabs 化导航、CTA 去发光、统计千分位、返回顶部、下载页去 AI 感重构](1-决策记录/ADR-004-官网综合优化-Header与Tabs导航-CTA去发光-下载页去AI感.md)
- [ADR-005：修复系统语言为英文时无法切换到中文：首页自动语言导流覆盖用户显式选择](1-决策记录/ADR-005-修复系统语言英文时无法切换中文-首页自动导流覆盖用户选择.md)
- [ADR-006：SEO 第二轮：逐页独立元数据 + JSON-LD + IndexNow，以及 MCNav 友链](1-决策记录/ADR-006-SEO第二轮-逐页元数据-JSON-LD-IndexNow与友链.md)
- [ADR-007：部署链路修复：push 触发部署，并在部署成功后自动推送 IndexNow](1-决策记录/ADR-007-部署链路-push触发部署与部署后自动IndexNow.md)
- [ADR-008：修复首页被 Bing 拒绝索引：移除按系统语言自动跳转 / → /en/](1-决策记录/ADR-008-修复首页被Bing拒绝索引-移除按系统语言自动跳转.md)
- [ADR-009：Bing 评级违规整改：内容质量优先、淡化离线模式、消除抓取浪费](1-决策记录/ADR-009-Bing评级违规整改-内容质量优先与淡化离线模式.md)
- [ADR-010：GEO 优化：构建期生成 llms.txt、FAQPage/WebSite/Organization/BreadcrumbList/ItemList JSON-LD、robots 显式放行 AI 爬虫](1-决策记录/ADR-010-GEO-优化-构建期生成-llms-txt-FAQPage-WebSite-Organization-BreadcrumbList-ItemList-JSON-LD-robots-显式放行-AI-爬虫.md)
- [ADR-011：GEO 第二轮：ai.txt 与 dateModified 补全、首页 FAQ 区块与 FAQPage schema](1-决策记录/ADR-011-GEO-第二轮-ai-txt-与-dateModified-补全-首页-FAQ-区块与-FAQPage-schema.md)
- [ADR-012：FAQ 重写为技术向：20 题 6 分类，首页展示 Java/加载器/日志/联机/内存 5 题](1-决策记录/ADR-012-FAQ-重写为技术向-20-题-6-分类-首页展示-Java-加载器-日志-联机-内存-5-题.md)
- [ADR-013：FAQ 调整为面向用户的问题结构：功能/平台/版本/联机/收费为主，答案保留技术细节](1-决策记录/ADR-013-FAQ-调整为面向用户的问题结构-功能-平台-版本-联机-收费为主-答案保留技术细节.md)

## 2-架构设计

*系统架构、模块设计*

（暂无文档）

## 3-API规范

*RESTful API 设计规范*

（暂无文档）

## 4-编码规范

*各语言编码规范*

（暂无文档）

## 5-数据库设计

*表结构、ER 图*

（暂无文档）

## 6-UI/组件设计

*UI 控件、组件设计规范*

（暂无文档）

## 7-调用规范

*服务间调用、异常处理、日志规范*

（暂无文档）

## 8-部署运维

*部署架构、环境配置*

（暂无文档）

## 9-系统要求

*功能需求、非功能需求*

（暂无文档）

## 标签索引

- **1-决策记录** (13): [ADR-001-官网重构-plugin-ui-Astro-Islands](1-决策记录/ADR-001-官网重构-plugin-ui-Astro-Islands.md), [ADR-002-官网SEO优化-h1与标题规范化-OG-robots-sitemap修复](1-决策记录/ADR-002-官网SEO优化-h1与标题规范化-OG-robots-sitemap修复.md), [ADR-003-修复下载正式版跳GitHub页-releases分页截断](1-决策记录/ADR-003-修复下载正式版跳GitHub页-releases分页截断.md), [ADR-004-官网综合优化-Header与Tabs导航-CTA去发光-下载页去AI感](1-决策记录/ADR-004-官网综合优化-Header与Tabs导航-CTA去发光-下载页去AI感.md), [ADR-005-修复系统语言英文时无法切换中文-首页自动导流覆盖用户选择](1-决策记录/ADR-005-修复系统语言英文时无法切换中文-首页自动导流覆盖用户选择.md), [ADR-006-SEO第二轮-逐页元数据-JSON-LD-IndexNow与友链](1-决策记录/ADR-006-SEO第二轮-逐页元数据-JSON-LD-IndexNow与友链.md), [ADR-007-部署链路-push触发部署与部署后自动IndexNow](1-决策记录/ADR-007-部署链路-push触发部署与部署后自动IndexNow.md), [ADR-008-修复首页被Bing拒绝索引-移除按系统语言自动跳转](1-决策记录/ADR-008-修复首页被Bing拒绝索引-移除按系统语言自动跳转.md), [ADR-009-Bing评级违规整改-内容质量优先与淡化离线模式](1-决策记录/ADR-009-Bing评级违规整改-内容质量优先与淡化离线模式.md), [ADR-010-GEO-优化-构建期生成-llms-txt-FAQPage-WebSite-Organization-BreadcrumbList-ItemList-JSON-LD-robots-显式放行-AI-爬虫](1-决策记录/ADR-010-GEO-优化-构建期生成-llms-txt-FAQPage-WebSite-Organization-BreadcrumbList-ItemList-JSON-LD-robots-显式放行-AI-爬虫.md), [ADR-011-GEO-第二轮-ai-txt-与-dateModified-补全-首页-FAQ-区块与-FAQPage-schema](1-决策记录/ADR-011-GEO-第二轮-ai-txt-与-dateModified-补全-首页-FAQ-区块与-FAQPage-schema.md), [ADR-012-FAQ-重写为技术向-20-题-6-分类-首页展示-Java-加载器-日志-联机-内存-5-题](1-决策记录/ADR-012-FAQ-重写为技术向-20-题-6-分类-首页展示-Java-加载器-日志-联机-内存-5-题.md), [ADR-013-FAQ-调整为面向用户的问题结构-功能-平台-版本-联机-收费为主-答案保留技术细节](1-决策记录/ADR-013-FAQ-调整为面向用户的问题结构-功能-平台-版本-联机-收费为主-答案保留技术细节.md)
