import type { Lang } from '../i18n.ts'
import type { FaqItem } from '../data/faq.ts'
import lastFetch from '../data/last-fetch.json' with { type: 'json' }

export const SITE = 'https://www.qomicex.top'
export const REPO = 'https://github.com/Qomicex-Public/Qomicex.Tauri'
const ORG_ID = `${SITE}/#organization`
const UPDATED = lastFetch.updatedAt

const pageLabels: Record<string, { zh: string; en: string }> = {
  about: { zh: '关于', en: 'About' },
  download: { zh: '下载', en: 'Download' },
  versions: { zh: '版本历史', en: 'Version History' },
  changelog: { zh: '更新日志', en: 'Changelog' },
  faq: { zh: '常见问题', en: 'FAQ' },
  legal: { zh: '用户协议', en: 'User Agreement' },
}

export function organizationJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    '@id': ORG_ID,
    name: 'Qomicex',
    url: `${SITE}/`,
    logo: `${SITE}/favicon-512.png`,
    sameAs: ['https://github.com/Qomicex-Public', REPO],
  }
}

export function websiteJsonLd(url: string) {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: 'Qomicex Launcher',
    alternateName: ['QML 启动器', 'QML Launcher'],
    url,
    inLanguage: ['zh-CN', 'en'],
    dateModified: UPDATED,
    publisher: { '@id': ORG_ID },
  }
}

export function softwareApplicationJsonLd(lang: Lang, url: string, version: string | undefined, description: string) {
  return {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: 'Qomicex Launcher',
    alternateName: ['QML 启动器', 'QML', 'QML Launcher'],
    applicationCategory: 'GameApplication',
    applicationSubCategory: 'Minecraft Launcher',
    operatingSystem: 'Windows 10 1809+, macOS 10.15+, Linux (glibc 2.28+)',
    softwareVersion: version || undefined,
    license: 'https://www.gnu.org/licenses/gpl-3.0.en.html',
    isAccessibleForFree: true,
    inLanguage: ['zh-CN', 'en'],
    url,
    description,
    dateModified: UPDATED,
    downloadUrl: `${SITE}${lang === 'en' ? '/en' : ''}/download/`,
    offers: {
      '@type': 'Offer',
      price: '0',
      priceCurrency: 'CNY',
      availability: 'https://schema.org/InStock',
    },
    author: {
      '@type': 'Organization',
      name: 'Qomicex',
      url: 'https://github.com/Qomicex-Public',
    },
    publisher: { '@id': ORG_ID },
    sameAs: [
      REPO,
      lang === 'en' ? `${SITE}/` : `${SITE}/en/`,
    ],
  }
}

export function breadcrumbJsonLd(lang: Lang, page: string, canonical: string) {
  const home = `${SITE}${lang === 'en' ? '/en' : ''}/`
  const items: { '@type': string; position: number; name: string; item: string }[] = [
    { '@type': 'ListItem', position: 1, name: lang === 'en' ? 'Home' : '首页', item: home },
  ]
  const label = pageLabels[page]
  if (label) items.push({ '@type': 'ListItem', position: 2, name: label[lang], item: canonical })
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items,
  }
}

export function faqPageJsonLd(lang: Lang, faqs: readonly FaqItem[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    inLanguage: lang === 'en' ? 'en' : 'zh-CN',
    dateModified: UPDATED,
    mainEntity: faqs.map(faq => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: { '@type': 'Answer', text: faq.answer },
    })),
  }
}

interface ReleaseLike {
  version: string
  publishedAt: string
  htmlUrl: string
  prerelease?: boolean
}

export function versionsItemListJsonLd(lang: Lang, releases: readonly ReleaseLike[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: lang === 'en' ? 'Qomicex Launcher version history' : 'Qomicex Launcher 版本历史',
    numberOfItems: releases.length,
    itemListElement: releases.map((r, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      item: {
        '@type': 'SoftwareApplication',
        name: `Qomicex Launcher v${r.version}`,
        softwareVersion: r.version,
        datePublished: r.publishedAt,
        url: r.htmlUrl,
      },
    })),
  }
}
