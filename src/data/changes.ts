export type ChangeKind = 'feat' | 'fix' | 'other'

export interface ChangeEntry {
  text: string
  kind: ChangeKind
}

const FEAT = /新增|新功能|添加|增加|支持|引入|实现|加入|上线|推出|补全|补齐|提供|允许|启用|\bfeat|\badd|\bsupport|\bimplement|\bintroduce|\benable|\ballow|\bnew\b/i
const FIX = /修复|修正|改正|纠正|解决|杜绝|避免|不再|防止|回退|改回|误|错误|异常|崩溃|失败|泄露|泄漏|缺失|遗漏|\bfix|\bbug|\bcorrect|\bresolve|\bprevent|\bregress|\bhotfix/i

// 旧缓存只有纯文本时按关键词归类；抓取脚本会优先写入发布说明里的小节分类。
export function inferChangeKind(text: string): ChangeKind {
  if (FIX.test(text)) return 'fix'
  if (FEAT.test(text)) return 'feat'
  return 'other'
}

export function normalizeChanges(changes: readonly (string | { text: string; kind?: string })[] = []): ChangeEntry[] {
  return changes.flatMap(c => {
    const text = (typeof c === 'string' ? c : c.text).trim()
    if (!text || /^-+$/.test(text)) return []
    const kind = typeof c === 'string' ? undefined : c.kind
    return [{ text, kind: kind === 'feat' || kind === 'fix' || kind === 'other' ? kind : inferChangeKind(text) }]
  })
}
