/**
 * 首页功能截图的图片资源表。
 *
 * 为什么集中在这里：i18n.ts 只负责文案，图片作为二进制资源需要被 Vite
 * 静态分析（import 必须是字面量才能被收集）。集中一层映射，页面按 key 取用，
 * 既保留「文案与图片解耦」的原设计，也让资源出处唯一、便于审计。
 *
 * 原图是 1483×1083 的 WebP，放在 public/ 里会被原样输出、拿不到长缓存、
 * 也没有多档尺寸（移动端被迫下载桌面尺寸）。改为从 src/assets 导入后：
 *   - 产物落到 /_astro/ 并带内容哈希 → immutable 长缓存，无需回源校验
 *   - 由 <Picture> 在构建期生成多档宽度 + AVIF/WebP 双格式
 */

import home from './screenshots/home.webp'
import instances from './screenshots/instances.webp'
import accounts from './screenshots/accounts.webp'
import downloadInstance from './screenshots/download-instance.webp'
import resourceCenter from './screenshots/resource-center.webp'
import downloadManagement from './screenshots/download-management.webp'
import instanceDetail from './screenshots/instance-detail.webp'
import gameSettings from './screenshots/game-settings.webp'
import worldSettings from './screenshots/world-settings.webp'
import worldPreview from './screenshots/world-preview.webp'
import projectionPreview from './screenshots/projection-preview.webp'
import downloadMod from './screenshots/download-mod.webp'
import online from './screenshots/online.webp'

export const screenshots = {
  home,
  instances,
  accounts,
  'download-instance': downloadInstance,
  'resource-center': resourceCenter,
  'download-management': downloadManagement,
  'instance-detail': instanceDetail,
  'game-settings': gameSettings,
  'world-settings': worldSettings,
  'world-preview': worldPreview,
  'projection-preview': projectionPreview,
  'download-mod': downloadMod,
  online,
} as const

export type ScreenshotKey = keyof typeof screenshots
