# ADR-013：FAQ 调整为面向用户的问题结构：功能/平台/版本/联机/收费为主，答案保留技术细节

| 属性 | 内容 |
|---|---|
| 状态 | 已采纳 |
| 日期 | 2027-01-01 |
| 决策者 | AI Agent |

## 背景

ADR-012 把 FAQ 重写为 20 题偏技术排障，并把首页 5 题换成 Java 映射/加载器/崩溃日志/联机/内存，用户反馈「不应该问启动器有哪些功能、支持什么平台、能不能联机、是不是收费之类的吗」——指出 FAQ 首先应回答普通用户最关心的问题，而不是全篇开发/排障视角。

## 决策

重新平衡 FAQ 为 20 题（6 类：关于与平台 / 安装与账户 / 实例与资源 / 联机与下载 / 排障与性能 / 隐私与扩展）。第一类先回答：是什么/有哪些功能、支持哪些平台架构、支持哪些 Minecraft 版本与加载器、是否免费开源；随后是首次使用、登录方式、皮肤、换机重登、版本隔离、模组整合包来源与格式、迁移、多人联机及排查、下载排障、Java 映射、崩溃日志分析、内存调优、隐私与 mclo.gs、插件权限、反馈渠道。首页 getHomeFaqs 改按 id 选 5 题：features / platforms / versions-loaders / multiplayer / license，与 FAQPage JSON-LD 同源一致。保留已核对的技术细节与事实修正（8 种加载器兼容关系、崩溃自动上传 mclo.gs、Java 版本映射）。同步更新 FAQ 页导语、分类标题、seo.faq.desc 与 tests。

## 备选方案

### 方案 用户向问题 + 技术细节答案（已采纳）
- 优点：普通用户能找到入口问题，答案又给出平台/版本/路径等实质信息，覆盖原 16 题主要主题且修正过期说法
- 缺点：需维护 20 题双语内容
- 为何不选：符合用户明确指出的 FAQ 定位

### 方案 纯技术排障 FAQ（ADR-012，已替换）
- 优点：对进阶用户更直接
- 缺点：缺少功能/平台/收费等基础问题，普通用户无从看起
- 为何不选：用户反馈定位不对

## 影响
- src/data/faq.ts：重写为 20 题 6 分类，getHomeFaqs 改为 ids [features, platforms, versions-loaders, multiplayer, license]
- src/pages/faq.astro、src/pages/en/faq.astro：分类标题与导语更新
- src/components/index/Home.astro：首页 FAQ 副标题更新（问题由数据驱动）
- src/i18n.ts：seo.faq.desc 中英文更新
- scripts/geo.test.mjs：首页 id 断言更新；14/14 通过
- 验证：npx astro build 通过；dist FAQ 页 20 details/FAQPage 20 问/6 组 h2；首页 5 条可见问答与 FAQPage 一致（features/platforms/versions-loaders/multiplayer/license）；llms-full 同步；preview+playwright 验证零渲染错误、折叠展开正常

## 修订记录
| 日期 | 版本 | 修改内容 | 修改人 |
|---|---|---|---|
| 2027-01-01 | v1.0 | 初版创建 | AI Agent |