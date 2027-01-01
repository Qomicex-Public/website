import assert from 'node:assert/strict'
import test from 'node:test'
import { readFileSync } from 'node:fs'
import lastFetch from '../src/data/last-fetch.json' with { type: 'json' }
import { getFaqs, getHomeFaqs, faqCategories } from '../src/data/faq.ts'
import { stable } from '../src/data/downloads.ts'
import { buildLlms } from '../src/lib/llms.ts'
import {
  faqPageJsonLd, breadcrumbJsonLd, versionsItemListJsonLd,
  organizationJsonLd, websiteJsonLd, softwareApplicationJsonLd,
} from '../src/lib/structured-data.ts'

test('FAQPage JSON-LD mirrors every FAQ entry bilingually', () => {
  for (const lang of ['zh', 'en']) {
    const faqs = getFaqs(lang)
    const node = faqPageJsonLd(lang, faqs)
    assert.equal(node['@type'], 'FAQPage')
    assert.equal(node.inLanguage, lang === 'en' ? 'en' : 'zh-CN')
    assert.equal(node.mainEntity.length, faqs.length)
    assert.ok(faqs.length >= 16)
    assert.deepEqual(node.mainEntity[0], {
      '@type': 'Question',
      name: faqs[0].question,
      acceptedAnswer: { '@type': 'Answer', text: faqs[0].answer },
    })
  }
})

test('breadcrumb links home and the canonical page in both languages', () => {
  const zh = breadcrumbJsonLd('zh', 'faq', 'https://www.qomicex.top/faq/')
  assert.deepEqual(zh.itemListElement.map(i => [i.position, i.name, i.item]), [
    [1, '首页', 'https://www.qomicex.top/'],
    [2, '常见问题', 'https://www.qomicex.top/faq/'],
  ])
  const en = breadcrumbJsonLd('en', 'legal', 'https://www.qomicex.top/en/legal/user-agreement/')
  assert.deepEqual(en.itemListElement.map(i => [i.position, i.name, i.item]), [
    [1, 'Home', 'https://www.qomicex.top/en/'],
    [2, 'User Agreement', 'https://www.qomicex.top/en/legal/user-agreement/'],
  ])
})

test('versions ItemList covers every release with softwareVersion', () => {
  const releases = [
    { version: '2.0.0', publishedAt: '2027-01-01T00:00:00Z', htmlUrl: 'https://github.com/x/y/releases/tag/v2.0.0' },
    { version: '1.0.0', publishedAt: '2026-01-01T00:00:00Z', htmlUrl: 'https://github.com/x/y/releases/tag/v1.0.0', prerelease: false },
  ]
  const node = versionsItemListJsonLd('en', releases)
  assert.equal(node.numberOfItems, 2)
  assert.equal(node.itemListElement[1].position, 2)
  assert.equal(node.itemListElement[1].item.softwareVersion, '1.0.0')
})

test('home entities share one Organization node', () => {
  const org = organizationJsonLd()
  assert.ok(org['@id'].endsWith('#organization'))
  assert.equal(websiteJsonLd('https://www.qomicex.top/').publisher['@id'], org['@id'])
  const app = softwareApplicationJsonLd('zh', 'https://www.qomicex.top/', '1.0.0', 'desc')
  assert.equal(app.publisher['@id'], org['@id'])
  assert.equal(app.softwareVersion, '1.0.0')
  assert.equal(softwareApplicationJsonLd('en', 'https://www.qomicex.top/en/', undefined, 'desc').softwareVersion, undefined)
})

test('llms.txt is bilingual, data-backed and points at the other language', () => {
  const zh = buildLlms('zh')
  const en = buildLlms('en')
  assert.match(zh, /^# Qomicex Launcher/)
  assert.match(en, /^# Qomicex Launcher/)
  assert.match(zh, /\/en\/llms\.txt/)
  assert.match(en, /\/llms\.txt/)
  assert.match(zh, /## 关键信息/)
  assert.match(en, /## Key facts/)
  if (stable) {
    assert.ok(zh.includes(`v${stable.version}`), stable.version)
    assert.ok(en.includes(`v${stable.version}`), stable.version)
  }
  const zhFull = buildLlms('zh', true)
  const enFull = buildLlms('en', true)
  for (const [full, lang] of [[zhFull, 'zh'], [enFull, 'en']]) {
    assert.ok(full.includes(getFaqs(lang)[0].question))
    assert.ok(full.includes('## ') && full.length > zh.length)
  }
  assert.ok(zhFull.includes('## 功能') && zhFull.includes('## 常见问题') && zhFull.includes('## 版本历史'))
  assert.ok(enFull.includes('## Features') && enFull.includes('## FAQ') && enFull.includes('## Release history'))
})

test('FAQ entries have unique ids, valid categories and bilingual content', () => {
  const categoryIds = new Set(faqCategories.map(c => c.id))
  for (const lang of ['zh', 'en']) {
    const faqs = getFaqs(lang)
    assert.equal(new Set(faqs.map(f => f.id)).size, faqs.length)
    for (const faq of faqs) {
      assert.ok(faq.question.trim() && faq.answer.trim())
      assert.ok(categoryIds.has(faq.category), faq.id)
    }
  }
})

test('homepage FAQ subset covers features/platforms/versions/multiplayer/license and backs the FAQPage schema', () => {
  for (const lang of ['zh', 'en']) {
    const faqs = getHomeFaqs(lang)
    assert.deepEqual(faqs.map(f => f.id), ['features', 'platforms', 'versions-loaders', 'multiplayer', 'license'])
    assert.equal(faqPageJsonLd(lang, faqs).mainEntity.length, 5)
    const all = getFaqs(lang)
    assert.deepEqual(faqs, faqs.map(f => all.find(a => a.id === f.id)))
  }
  assert.notEqual(getHomeFaqs('zh')[0].question, getHomeFaqs('en')[0].question)
})

test('structured data carries dateModified and ai.txt declares AI rules', () => {
  const updated = lastFetch.updatedAt
  assert.equal(websiteJsonLd('https://www.qomicex.top/').dateModified, updated)
  assert.equal(softwareApplicationJsonLd('zh', 'https://www.qomicex.top/', '1.0.0', 'x').dateModified, updated)
  assert.equal(faqPageJsonLd('zh', getHomeFaqs('zh')).dateModified, updated)
  for (const file of ['public/ai.txt', 'public/.well-known/ai.txt']) {
    const txt = readFileSync(new URL(`../${file}`, import.meta.url), 'utf8')
    assert.match(txt, /Allow: \//)
    assert.match(txt, /Disallow: \/api\//)
    assert.ok(txt.includes('/llms.txt'))
  }
})

test('robots.txt allows AI crawlers explicitly and keeps default rules', () => {
  const robots = readFileSync(new URL('../public/robots.txt', import.meta.url), 'utf8')
  assert.match(robots, /User-agent: \*\r?\nAllow: \/\r?\nDisallow: \/api\//)
  for (const bot of ['GPTBot', 'OAI-SearchBot', 'ClaudeBot', 'PerplexityBot', 'Google-Extended', 'Applebot-Extended', 'CCBot']) {
    assert.ok(robots.includes(`User-agent: ${bot}`), bot)
  }
  assert.match(robots, /Sitemap: https:\/\/www\.qomicex\.top\/sitemap-index\.xml/)
})
