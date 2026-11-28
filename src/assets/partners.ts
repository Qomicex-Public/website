/**
 * 首页「合作方 / 集成」小 logo。
 *
 * 这些是 32×32 的品牌标识，显示高度 32–40px，源尺寸已足够，不需要再缩放。
 * 原先放在 public/services 里会被原样输出，且只能拿到 `Cache-Control: max-age=0`
 * （每次页面导航都要回源校验一次）。改为 import 后，Vite 会把它们输出到
 * /_astro/ 并附内容哈希 —— 该路径由 Vercel 自动施加 immutable 长缓存。
 */

import curseforge from './services/curseforge.png'
import modrinth from './services/modrinth.svg'
import ftb from './services/ftb.png'
import mcmod from './services/mcmod.png'
import bangbang93 from './services/bangbang93.png'

export interface PartnerLogo {
  img: ImageMetadata
  name: string
}

export const partnerLogos: PartnerLogo[] = [
  { img: curseforge, name: 'CurseForge' },
  { img: modrinth, name: 'Modrinth' },
  { img: ftb, name: 'FTB' },
  { img: mcmod, name: 'MC百科' },
  { img: bangbang93, name: 'BangBang93' },
]
