import { t, getFeatures, type Lang } from '../i18n.ts'
import { getFaqs } from '../data/faq.ts'
import { platforms } from '../data/platforms.ts'
import { stable, pre } from '../data/downloads.ts'
import { normalizeChanges } from '../data/changes.ts'
import releases from '../data/releases.json' with { type: 'json' }
import lastFetch from '../data/last-fetch.json' with { type: 'json' }
import { SITE, REPO } from './structured-data.ts'

/** 生成 /llms.txt（索引）与 /llms-full.txt（全文），内容全部取自现有站点数据，避免与页面不一致。 */
export function buildLlms(lang: Lang, full = false): string {
  const en = lang === 'en'
  const base = en ? `${SITE}/en` : SITE
  const docs = 'https://docs.qomicex.top'
  const status = (s: string) => s === '实验性' ? (en ? 'experimental' : '实验性') : (en ? 'stable' : '稳定')
  const lines: string[] = []
  const add = (...xs: string[]) => { lines.push(...xs) }

  add('# Qomicex Launcher', '', `> ${t('site.description', lang)}`, '')
  add(`- ${en ? 'Language' : '语言'}: ${en ? `[简体中文](${SITE}/llms.txt)` : `[English](${SITE}/en/llms.txt)`}`)
  add(`- ${en ? 'Full content' : '完整内容'}: ${en ? `${SITE}/en/llms-full.txt` : `${SITE}/llms-full.txt`}`, '')

  add(en ? '## Key facts' : '## 关键信息', '')
  if (stable) add(`- ${en ? 'Latest stable' : '最新正式版'}: v${stable.version} (${stable.publishedAt.slice(0, 10)})`)
  if (pre) add(`- ${en ? 'Latest preview' : '最新测试版'}: v${pre.version} (${pre.publishedAt.slice(0, 10)})`)
  add(`- ${en ? 'License' : '许可证'}: GPL-3.0 (${REPO})`)
  add(`- ${en ? 'Source code' : '源代码'}: ${REPO}`)
  add(`- ${en ? 'Data updated' : '数据更新于'}: ${lastFetch.updatedAt.slice(0, 10)}`)
  add(`- ${en ? 'Platforms' : '支持平台'}:`)
  for (const p of platforms) {
    const note = en ? p.noteEn : p.note
    add(`  - ${p.os} (${p.arch}): ${p.minVersion}, ${status(p.status)}, ${p.packageType}${note ? ` — ${note}` : ''}`)
  }
  add('')

  add(en ? '## Pages' : '## 页面', '')
  add(`- [${t('nav.download', lang)}](${base}/download/): ${t('seo.download.desc', lang)}`)
  add(`- [${en ? 'FAQ' : '常见问题'}](${base}/faq/): ${t('seo.faq.desc', lang)}`)
  add(`- [${t('nav.versions', lang)}](${base}/versions/): ${t('seo.versions.desc', lang)}`)
  add(`- [${en ? 'Changelog' : '更新日志'}](${base}/changelog/): ${t('seo.changelog.desc', lang)}`)
  add(`- [${t('nav.about', lang)}](${base}/about/): ${t('seo.about.desc', lang)}`)
  add(`- [${en ? 'User Agreement' : '用户协议'}](${base}/legal/user-agreement/): ${t('seo.legal.desc', lang)}`)
  add(`- [${en ? 'Documentation' : '在线文档'}](${docs}): ${t('docs.description', lang)}`)
  add('')

  if (full) {
    add(en ? '## Features' : '## 功能', '')
    for (const f of getFeatures(lang)) {
      add(`- **${f.title}**: ${f.desc}${f.tags.length ? ` (${f.tags.join(', ')})` : ''}`)
    }
    add('')

    add(en ? '## System requirements' : '## 系统要求', '')
    add(en
      ? '| Platform | Architecture | Minimum OS | Support | Package | Notes |'
      : '| 平台 | 支持架构 | 最低系统版本 | 支持状态 | 安装包 | 说明 |')
    add('| --- | --- | --- | --- | --- | --- |')
    for (const p of platforms) {
      const note = (en ? p.noteEn : p.note) ?? ''
      add(`| ${p.os} | ${p.arch} | ${p.minVersion} | ${status(p.status)} | ${p.packageType} | ${note} |`)
    }
    add('')

    add(en ? '## FAQ' : '## 常见问题', '')
    for (const faq of getFaqs(lang)) {
      add(`### ${faq.question}`, '', faq.answer, '')
    }

    add(en ? '## Release history' : '## 版本历史', '')
    const sorted = [...releases].sort((a, b) => b.publishedAt.localeCompare(a.publishedAt))
    for (const r of sorted) {
      const tag = r.prerelease ? (en ? ', preview' : '，测试版') : ''
      add(`### v${r.version} (${r.publishedAt.slice(0, 10)}${tag})`, '')
      const changes = normalizeChanges(r.changes)
      if (changes.length) for (const c of changes) add(`- ${c.text}`)
      else add(en ? '- No detailed changelog' : '- 无详细更新说明')
      add('')
    }
  }

  add('---', '', en
    ? `Generated from site data at build time. Data updated: ${lastFetch.updatedAt.slice(0, 10)}.`
    : `本文件由站点构建期数据自动生成。数据更新于 ${lastFetch.updatedAt.slice(0, 10)}。`)
  return lines.join('\n') + '\n'
}
