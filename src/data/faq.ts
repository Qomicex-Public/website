import type { Lang } from '../i18n'

export type FaqCategory = 'runtime' | 'instances' | 'network' | 'troubleshoot' | 'accounts' | 'extend'

export interface FaqItem {
  id: string
  category: FaqCategory
  question: string
  answer: string
}

export const faqCategories: { id: FaqCategory; zh: string; en: string }[] = [
  { id: 'runtime', zh: '运行时与平台', en: 'Runtime & platforms' },
  { id: 'instances', zh: '实例与整合包', en: 'Instances & modpacks' },
  { id: 'network', zh: '联机与下载', en: 'Multiplayer & downloads' },
  { id: 'troubleshoot', zh: '排障与性能', en: 'Troubleshooting & performance' },
  { id: 'accounts', zh: '账户与安全', en: 'Accounts & security' },
  { id: 'extend', zh: '扩展与开源', en: 'Extensibility & license' },
]

/**
 * 技术向 FAQ（双语），按「运行时 → 实例 → 联机 / 下载 → 排障 → 账户 → 扩展」组织。
 * 内容对齐 docs.qomicex.top 与 Qomicex.Tauri 实现（Java 映射、加载器兼容表、日志分析、
 * mclo.gs 自动上传、插件权限模型等），只写可验证的行为与路径，不堆砌宣传语。
 */
const faqZh: FaqItem[] = [
  {
    id: 'java-versions',
    category: 'runtime',
    question: '不同 Minecraft 版本需要哪个 Java？Java 从哪里来？',
    answer:
      '启动器会按游戏版本自动匹配 Java，常见对应关系：1.16 → Java 11，1.17 → Java 16，1.18–1.20.4 → Java 17，1.20.5+ → Java 21，26.1+ → Java 25，更早版本 → Java 8（以启动器实际推荐为准）。可在 设置 → Java 运行时 快速扫描本机 Java，或点击下载由启动器安装匹配的 JDK；自动下载的 JDK 与游戏兼容性最好。来源不明的 JRE 可能被标记异常，移除后在设置里手动指定本地 Java 路径即可。',
  },
  {
    id: 'platforms',
    category: 'runtime',
    question: '支持哪些操作系统、架构和安装包？最低系统要求是什么？',
    answer:
      'Windows 10 1809+（x64 / ARM64，EXE）；macOS 10.15+（Intel x64 / Apple Silicon，DMG）；Linux glibc 2.28+、LoongArch64 需 2.41+（x64 / ARM64 / LoongArch64，AppImage / DEB / RPM；LoongArch64 仅 DEB / RPM，另提供 RISC-V 64 实验性构建）；FreeBSD 15.2+（x64 / ARM64，PKG，需 pkg add 安装，实验性）；Android 7.0+（arm64-v8a / armeabi-v7a / x86_64，APK，实验性）。完整表格见下载页的系统要求。',
  },
  {
    id: 'loaders',
    category: 'runtime',
    question: '支持哪些模组加载器？它们之间的兼容关系是怎样的？',
    answer:
      '新建实例时可选 Forge、Fabric、NeoForge、Quilt、LegacyFabric、LiteLoader、Cleanroom、Babric，或选「无」安装纯净原版。资源中心按加载器兼容关系匹配版本：Cleanroom 实例可接受 Forge 模组，LegacyFabric 可接受 Fabric，Quilt 可接受 Fabric，NeoForge 1.20.1 可接受 Forge；启用 Kilt 的 Fabric 实例还能接受 Forge/NeoForge 模组，启用 Sinytra Connector 的 Forge/NeoForge/Cleanroom 实例可接受 Fabric 模组。',
  },
  {
    id: 'first-start',
    category: 'runtime',
    question: '首次启动的初始化向导会配置什么？可以跳过吗？',
    answer:
      '首次启动进入初始化向导，分「快速设置」（语言、主题、Java、内存）与「自定义设置」（额外配置数据目录、游戏目录、下载源测速）两种模式。Java 步骤可跳过，但运行时不完整时部分游戏版本无法启动，之后可在 设置 → Java 运行时 补齐。已有 .minecraft 无需重新下载，可在实例页导入或添加游戏目录直接收编。',
  },
  {
    id: 'migrate',
    category: 'instances',
    question: '如何迁移其他启动器已有的 .minecraft？文件不全怎么办？',
    answer:
      '在实例页打开目录管理 → 浏览添加 .minecraft 目录（目录下需包含 versions/），启动器会扫描其中全部版本并标记可用状态，可保存多个常用游戏目录随时切换。若只复制了部分文件导致缺少 libraries 或 assets，进入 实例详情 → 补全文件 点击补全，启动器只下载缺失文件，不会覆盖已有数据。MultiMC / Prism 实例可在「导入整合包」里选择实例 zip 或文件夹。',
  },
  {
    id: 'version-isolation',
    category: 'instances',
    question: '版本隔离是怎么工作的？实例目录如何存放？',
    answer:
      '开启版本隔离后，每个实例的 mods、saves、resourcepacks、shaderpacks 与配置存放在各自独立的游戏目录，互不干扰，可在不同实例安装互相冲突的模组；关闭隔离则共用游戏目录下的公共文件夹（老式整合包习惯）。可在 实例详情 → 设置 中按实例开关，或在 设置 → 启动器设置 修改全局默认，一般建议保持开启。注意：删除实例会同时永久删除对应版本目录，操作前先备份存档。',
  },
  {
    id: 'modpacks',
    category: 'instances',
    question: '支持哪些整合包格式？如何导入、导出和续传？',
    answer:
      '在线整合包可在资源中心直接安装；本地导入支持 CurseForge zip、Modrinth .mrpack、Qomicex .qmodpack、Technic zip，以及 MultiMC / Prism 实例 zip 或实例文件夹。导入后自动创建独立实例并解析下载全部依赖；中断的下载任务可在下载中心重试或继续，缺游戏文件用补全文件补齐。实例可导出为 CurseForge zip、Modrinth mrpack 或 Qomicex .qmodpack，默认不含存档与截图（导出时可勾选）。',
  },
  {
    id: 'resource-center',
    category: 'instances',
    question: '资源中心搜不到某个模组或整合包怎么办？',
    answer:
      '先核对筛选条件是否与目标实例的游戏版本、加载器一致：安装对话框里选定实例后，只会显示与该实例版本和加载器兼容的版本。不同平台收录范围不同，可在 聚合 / Modrinth / CurseForge / FTB / Technic 之间切换来源重试。资源分类包含模组、整合包、光影、材质包、数据包与存档。',
  },
  {
    id: 'multiplayer',
    category: 'network',
    question: '多人联机基于什么实现？房主和玩家分别怎么操作？',
    answer:
      '联机基于 EasyTier 组网，首次使用会自动下载组件，无需公网 IP 或自建服务器。房主：联机页选择本地实例 → 启动并创建房间 → 在游戏内对单人世界执行「对局域网开放」→ 启动器扫描本地端口（扫不到可手动填端口）→ 分享房间码并保持页面开启。玩家：输入房间码并选择本地实例，启动器会比对双方 Mod 列表：一致可直接快捷启动，缺失按列表去资源中心补齐，不一致可忽略差异强制启动（有崩溃风险）；本地有多个实例时自动推荐与房主 Mod 重叠最多的实例。中继节点可在 设置 → 网络设置 → 联机节点 配置。',
  },
  {
    id: 'multiplayer-troubleshoot',
    category: 'network',
    question: 'NAT 检测失败或一直连不上房间怎么办？',
    answer:
      '页面上的「NAT 检测」是手动诊断按钮；公司或校园网等受限网络可换手机热点重试。一直连不上时：让房主重建房间；确认双方游戏版本与 Mod 一致且房主已进入世界并开放局域网；重启启动器清理残留的 et 进程。Radmin VPN、Hamachi 等虚拟网卡软件可能抢占路由，异常时先退出它们，或在 设置 → 网络设置 → 联机节点 改用自定义中继。',
  },
  {
    id: 'downloads',
    category: 'network',
    question: '下载慢、失败或资源中心打不开怎么排查？',
    answer:
      '启动器内下载：在 设置 → 下载设置 开启「自动选择最快下载源 / 自动选择下载源 / 自动选择最快资源下载源」；加载器 meta 与 installer 默认走 QML-Mirror（mirror.shenv.top 路径前缀，官方源兜底），模组文件走官方 CDN（MCIM 镜像兜底）。资源中心打不开可在 设置 → 网络设置 配置代理（仅影响启动器，不影响游戏），代理证书报错可临时开启忽略 SSL 排障，确认后关闭。官网安装包下载慢时在下载弹窗切换代理下载、镜像源或 GitHub 直连。失败任务可在下载中心重试、继续或用补全文件补齐。',
  },
  {
    id: 'crash-analysis',
    category: 'troubleshoot',
    question: '游戏崩溃或启动失败时，如何拿到可读的错误定位？',
    answer:
      '游戏崩溃时启动器会自动捕获崩溃报告并立即分析，弹窗直接给出结果与修复建议（常见原因：Mixin 冲突、Mod 缺失依赖、内存不足、Java 版本不匹配）。也可以到侧边栏「日志分析」粘贴 latest.log 或控制台输出手动分析，启动器会按 Critical → Error → Warning → Info 排序输出。运行中的实时日志支持按级别过滤、关键字搜索和停止进程，但没有导出按钮；导出完整日志请到 设置 → 日志。',
  },
  {
    id: 'memory-tuning',
    category: 'troubleshoot',
    question: '出现 OutOfMemoryError 或游戏卡顿，内存和参数怎么调？',
    answer:
      '在 设置 → Java 运行时 → 默认配置 → 内存分配 调整：8GB 及以下建议自动分配；16GB 机器原版/轻量 4–6GB、中大型整合包 6–8GB；32GB+ 大型整合包 8–12GB 足够——堆越大 GC 停顿越长，不是越大越好。JVM 参数默认已内置合理的 GC 配置，整合包作者给了推荐参数时以整合包为准。界面卡顿可在 设置 → 外观 把组件材质改回 default、降低或关闭动画、最大帧率限制到 60；版本列表拉取慢可在 设置 → 储存与缓存 延长缓存时间。',
  },
  {
    id: 'accounts',
    category: 'accounts',
    question: '支持哪些登录方式？离线账户能进正版服务器吗？',
    answer:
      '支持微软正版登录（Microsoft OAuth，浏览器完成授权）、离线账户（仅用户名，可选填 UUID，限单机或离线服务器）、Yggdrasil 外置登录（内置 LittleSkin、Blessing Skin 预设，支持 OAuth 与密码模式）和统一通行证（需填服务器 ID，如 lilu）。部分界面语言要求先登录至少 1 个微软账户，才能添加离线或第三方账户；微软令牌过期会弹出重新授权窗口。离线账户无法进入开启正版验证的服务器，请使用微软登录。',
  },
  {
    id: 'skins',
    category: 'accounts',
    question: '皮肤和披风支持哪些账户？',
    answer:
      '微软账户功能最完整：可上传或重置皮肤、选择经典/纤细手臂模型、切换官方披风，并自动刷新皮肤。Yggdrasil 与统一通行证账户只能刷新皮肤，配置了服务器地址时会显示「前往皮肤站」跳转外部管理，启动器内不提供上传。离线账户不提供皮肤与披风操作。',
  },
  {
    id: 'credentials-security',
    category: 'accounts',
    question: '为什么换电脑或重装系统后要重新登录？账户数据存在哪？',
    answer:
      '账户凭据、应用设置、下载任务都保存在本机，其中凭据文件加密且与当前机器硬件标识绑定。更换电脑、重装系统或机器码变化后旧凭据无法解密，启动器会提示重新添加账户；这是为了防止凭据文件被直接复制到其他机器使用，属于预期保护机制。',
  },
  {
    id: 'crash-privacy',
    category: 'accounts',
    question: '启动器会把哪些数据发到外部？崩溃日志去哪了？',
    answer:
      '启动器不包含遥测或行为分析，设置、账户、下载任务均在本地。游戏崩溃触发崩溃分析时，启动器会自动把崩溃报告上传到 mclo.gs 生成分享短链与二维码（上传失败不影响本地分析）；手动粘贴到日志分析页的日志只在本机分析，不会上传。更新检查只向 GitHub Releases 与项目更新接口请求版本清单，不含个人身份信息，可在设置中关闭自动检查。',
  },
  {
    id: 'plugins',
    category: 'extend',
    question: '插件能做什么？权限和安装安全要注意什么？',
    answer:
      '插件以 .qplugin（本质是 zip 包）分发，可从插件商店安装，或在 设置 → 插件 → 插件管理 上传本地文件，安装后需启用。插件可提供主页小组件、侧边栏入口、悬浮窗、完整页面、主题/图标/字体，以及供其他插件调用的前置库。文件读写（逐次授权）、网络代理、执行命令（默认 15 秒超时）等能力会弹窗询问；缺前置会拒绝安装，前置被停用时依赖插件自动禁用。插件拥有较强系统能力，只安装可信来源的插件。',
  },
  {
    id: 'feedback',
    category: 'extend',
    question: '反馈 Bug 或提功能建议时，提供哪些信息最有用？',
    answer:
      '到 GitHub 仓库 Qomicex-Public/Qomicex.Tauri 的 Issues 提交，先搜索是否已有同类问题。报告崩溃请附上：启动器版本、操作系统、复现步骤、崩溃分析生成的 mclo.gs 链接（弹窗内可复制），以及最近新增或更新的 Mod 列表。这些信息比只贴一张闪退截图更容易定位问题。',
  },
  {
    id: 'license',
    category: 'extend',
    question: '开源协议是什么？二次分发有什么要求？',
    answer:
      'Qomicex Launcher 免费开源，基于 GPL-3.0 发布，源码托管在 GitHub：Qomicex-Public/Qomicex.Tauri。你可以自由使用、阅读、修改与分发；分发衍生作品时需按 GPL-3.0 提供对应源码并保留相同许可证。',
  },
]

const faqEn: FaqItem[] = [
  {
    id: 'java-versions',
    category: 'runtime',
    question: 'Which Java version does each Minecraft version need, and where do I get it?',
    answer:
      'The launcher picks Java for your game version automatically. Typical mapping: 1.16 → Java 11, 1.17 → Java 16, 1.18–1.20.4 → Java 17, 1.20.5+ → Java 21, 26.1+ → Java 25, older releases → Java 8 (the launcher recommendation wins). Go to Settings → Java Runtime to scan installed Java runtimes or download a matching JDK; launcher-installed JDKs have the best compatibility. Unknown third-party JREs may be flagged as abnormal and can be removed, after which you can point the launcher at a local Java path.',
  },
  {
    id: 'platforms',
    category: 'runtime',
    question: 'Which operating systems, architectures and packages are supported?',
    answer:
      'Windows 10 1809+ (x64 / ARM64, EXE); macOS 10.15+ (Intel x64 / Apple Silicon, DMG); Linux glibc 2.28+ (2.41+ for LoongArch64) on x64 / ARM64 / LoongArch64 with AppImage / DEB / RPM (LoongArch64: DEB / RPM only; an experimental RISC-V 64 build also exists); FreeBSD 15.2+ (x64 / ARM64, PKG installed with pkg add, experimental); Android 7.0+ (arm64-v8a / armeabi-v7a / x86_64, APK, experimental). See the system requirements table on the download page for the full list.',
  },
  {
    id: 'loaders',
    category: 'runtime',
    question: 'Which mod loaders are supported, and how do their compatibility rules work?',
    answer:
      'When creating an instance you can choose Forge, Fabric, NeoForge, Quilt, LegacyFabric, LiteLoader, Cleanroom or Babric, or choose None for vanilla. The resource center resolves compatible versions using these rules: Cleanroom instances accept Forge mods, LegacyFabric accepts Fabric, Quilt accepts Fabric, and NeoForge 1.20.1 accepts Forge. Fabric instances with Kilt also accept Forge/NeoForge mods, while Forge/NeoForge/Cleanroom instances with Sinytra Connector accept Fabric mods.',
  },
  {
    id: 'first-start',
    category: 'runtime',
    question: 'What does the first-start wizard configure, and can I skip parts of it?',
    answer:
      'The first launch opens a setup wizard with a Quick setup (language, theme, Java, memory) and a Custom setup (also data directory, game directory, download-source speed test). Java can be skipped, but incomplete runtimes prevent some game versions from launching; you can add them later under Settings → Java Runtime. An existing .minecraft folder does not need to be downloaded again: import it or add it as a game directory from the Instances page.',
  },
  {
    id: 'migrate',
    category: 'instances',
    question: 'How do I migrate an existing .minecraft from another launcher, and what if files are missing?',
    answer:
      'Open the directory manager from the Instances page and add your .minecraft directory (it must contain a versions/ folder). The launcher scans every installed version and marks which ones are usable; you can keep several game directories and switch between them. If files are incomplete (missing libraries or assets), open Instance details → Complete files and run it: only missing files are downloaded, existing data is never overwritten. MultiMC / Prism instances can be imported as a zip or instance folder through Import modpack.',
  },
  {
    id: 'version-isolation',
    category: 'instances',
    question: 'How does version isolation work, and where are instance files stored?',
    answer:
      'With version isolation enabled, each instance keeps its own mods, saves, resourcepacks, shaderpacks and config in a dedicated game directory, so conflicting mods can coexist across instances. With it disabled, instances share the common folders under the game directory (the legacy modpack layout). Toggle it per instance under Instance details → Settings, or change the global default in Settings → Launcher settings; keeping it on is recommended. Deleting an instance permanently removes its version directory, so back up saves first.',
  },
  {
    id: 'modpacks',
    category: 'instances',
    question: 'Which modpack formats are supported, and how do import, export and resume work?',
    answer:
      'Online modpacks install directly from the resource center. Local imports support CurseForge zip, Modrinth .mrpack, Qomicex .qmodpack, Technic zip, and MultiMC / Prism instance zips or folders. Importing creates an isolated instance and resolves all dependencies; interrupted downloads can be retried or resumed in the download center, and missing game files are repaired with Complete files. Instances can be exported as CurseForge zip, Modrinth mrpack or Qomicex .qmodpack; saves and screenshots are excluded by default and can be included when exporting.',
  },
  {
    id: 'resource-center',
    category: 'instances',
    question: 'Why can I not find a mod or modpack in the resource center?',
    answer:
      'Check that the filters match your target instance game version and loader: once an instance is selected in the install dialog, only versions compatible with that instance version and loader are listed. Platforms index different catalogs, so switch the source between Aggregate / Modrinth / CurseForge / FTB / Technic and search again. Categories include mods, modpacks, shaders, resource packs, data packs and worlds.',
  },
  {
    id: 'multiplayer',
    category: 'network',
    question: 'How does multiplayer work, and what do the host and players need to do?',
    answer:
      'Multiplayer is built on EasyTier mesh networking; the component downloads automatically on first use, and no public IP or self-hosted server is required. Host: select a local instance in Multiplayer → Start and create room → open your single-player world to LAN inside the game → let the launcher scan the local port (enter it manually if scanning fails) → share the room code and keep the page open. Player: enter the room code and pick a local instance; the launcher compares both mod lists — matching lets you quick-launch, missing mods are listed for installation from the resource center, and mismatches can be force-launched at your own risk. With multiple local instances the launcher recommends the one sharing the most mods with the host. Custom relay nodes are configured in Settings → Network → Multiplayer nodes.',
  },
  {
    id: 'multiplayer-troubleshoot',
    category: 'network',
    question: 'NAT detection fails or I cannot connect to a room. What should I check?',
    answer:
      'The NAT detection button on the page is a manual diagnostic. On restricted networks (company, campus) try a mobile hotspot. If connections keep failing: have the host recreate the room; confirm both sides use the same game version and mods, and that the host is in the world with LAN opened; restart the launcher to clear leftover et processes. Virtual NIC tools such as Radmin VPN or Hamachi can hijack routes — exit them first, or switch to a custom relay in Settings → Network → Multiplayer nodes.',
  },
  {
    id: 'downloads',
    category: 'network',
    question: 'Downloads are slow or fail, or the resource center will not open. How do I troubleshoot?',
    answer:
      'For in-launcher downloads, enable Auto-select fastest download source / Auto-select download source / Auto-select fastest resource download source in Settings → Download settings. Loader metadata and installers use QML-Mirror (mirror.shenv.top path prefixes with official fallback); mod files use official CDNs with MCIM fallback. If the resource center fails to open, configure a proxy in Settings → Network (it affects the launcher only, not the game); for proxy certificate errors, temporarily enable Ignore SSL certificates, then turn it off. For slow website installer downloads, switch between proxy download, mirror and GitHub Direct in the dialog. Failed tasks can be retried, resumed or repaired with Complete files in the download center.',
  },
  {
    id: 'crash-analysis',
    category: 'troubleshoot',
    question: 'The game crashes or fails to start. How do I get a readable diagnosis?',
    answer:
      'On a crash the launcher captures the crash report and analyzes it immediately, showing findings and suggested fixes in the dialog (common causes: Mixin conflicts, missing mod dependencies, out-of-memory, Java mismatch). You can also open Log analysis in the sidebar and paste latest.log or console output manually; findings are sorted Critical → Error → Warning → Info. The live log while running supports level filters, keyword search and stopping the process, but has no export button — export full logs under Settings → Logs.',
  },
  {
    id: 'memory-tuning',
    category: 'troubleshoot',
    question: 'I get OutOfMemoryError or stuttering. How should I tune memory and startup options?',
    answer:
      'Adjust memory under Settings → Java Runtime → Default configuration → Memory allocation: use Auto allocation on 8GB machines or less; on 16GB give vanilla/light setups 4–6GB and medium-to-large modpacks 6–8GB; on 32GB+ systems 8–12GB is enough for large modpacks — a bigger heap means longer GC pauses, so more is not better. The default JVM flags already include sensible GC settings; if a modpack author provides recommended flags, follow those instead. For UI stutter, set component material back to default, reduce or disable animations, and cap max FPS at 60 under Settings → Appearance; if version lists load slowly, extend cache time under Settings → Storage & cache.',
  },
  {
    id: 'accounts',
    category: 'accounts',
    question: 'Which sign-in methods are supported? Can offline accounts join premium servers?',
    answer:
      'Supported methods: Microsoft (OAuth authorization in your browser), offline (username only, optional UUID, single-player or offline servers), Yggdrasil external login (built-in LittleSkin and Blessing Skin presets, OAuth or password mode), and Unified Pass (requires a server ID such as lilu). Some interface languages require at least one Microsoft account before offline or third-party accounts can be added; expired Microsoft tokens prompt a re-authorization window. Offline accounts cannot join servers with online-mode verification enabled — use Microsoft sign-in instead.',
  },
  {
    id: 'skins',
    category: 'accounts',
    question: 'Which accounts support skins and capes?',
    answer:
      'Microsoft accounts have full support: upload or reset skins, choose classic or slim arms, switch official capes and refresh skins automatically. Yggdrasil and Unified Pass accounts can only refresh skins and show an Open skin site button when a server address is configured; uploading is not available in the launcher. Offline accounts have no skin or cape controls.',
  },
  {
    id: 'credentials-security',
    category: 'accounts',
    question: 'Why do I need to sign in again after changing computers or reinstalling the OS?',
    answer:
      'Account credentials, application settings and download tasks are stored locally; the credentials file is encrypted and bound to your machine hardware identifier. After switching computers, reinstalling the OS or changing the machine ID, the old file can no longer be decrypted and the launcher asks you to add the account again. This is intentional: it stops a copied credentials file from working on another machine.',
  },
  {
    id: 'crash-privacy',
    category: 'accounts',
    question: 'What data does the launcher send out, and where do crash logs go?',
    answer:
      'There is no telemetry or behavioural analytics; settings, accounts and download tasks stay local. When a game crash triggers crash analysis, the crash report is automatically uploaded to mclo.gs to create a share link and QR code (upload failure does not block local analysis). Text pasted manually into the log analysis page is analyzed locally and not uploaded. Update checks only request the version manifest from GitHub Releases and the project update endpoint with no personal identifiers, and automatic checks can be disabled in settings.',
  },
  {
    id: 'plugins',
    category: 'extend',
    question: 'What can plugins do, and what should I know about permissions and install safety?',
    answer:
      'Plugins ship as .qplugin files (zip archives), installable from the plugin store or by uploading a local file under Settings → Plugins → Plugin management; they must be enabled after installation. Plugins can add dashboard widgets, sidebar entries, floating windows, full pages, themes/icons/fonts, and shared libraries used by other plugins. Sensitive capabilities ask for consent: file access (per request), network proxy and command execution (15-second default timeout). Missing prerequisites block installation, and dependencies are disabled automatically when a prerequisite is disabled. Plugins have powerful system access, so install only from trusted sources.',
  },
  {
    id: 'feedback',
    category: 'extend',
    question: 'What should I include when reporting a bug or requesting a feature?',
    answer:
      'Open an issue at GitHub Qomicex-Public/Qomicex.Tauri and search for existing reports first. For crashes include: launcher version, operating system, reproduction steps, the mclo.gs link generated by crash analysis (copy it from the dialog) and the list of recently added or updated mods. These details make diagnosis far faster than a screenshot of the crash alone.',
  },
  {
    id: 'license',
    category: 'extend',
    question: 'What license applies, and what are the obligations when redistributing?',
    answer:
      'Qomicex Launcher is free and open source under GPL-3.0; source code is hosted at Qomicex-Public/Qomicex.Tauri on GitHub. You may use, read, modify and redistribute it; when distributing derivatives you must provide the corresponding source and keep the same license under GPL-3.0.',
  },
]

export function getFaqs(lang: Lang): FaqItem[] {
  return lang === 'en' ? faqEn : faqZh
}

/** 首页展示的常见问题：与首页 FAQ 区块及 FAQPage JSON-LD 共用，保证可见问答与结构化数据一致 */
const homeFaqIds = ['java-versions', 'loaders', 'crash-analysis', 'multiplayer', 'memory-tuning']

export function getHomeFaqs(lang: Lang): FaqItem[] {
  const all = getFaqs(lang)
  return homeFaqIds.map(id => {
    const item = all.find(f => f.id === id)
    if (!item) throw new Error(`Missing home FAQ: ${id}`)
    return item
  })
}

/** @deprecated 保留仅为兼容既有引用；新代码请用 getFaqs(lang) 以取得正确语言的内容。 */
export const faqs: FaqItem[] = faqZh
