import releases from './releases.json' with { type: 'json' }

export const stable = releases.find(r => !r.prerelease)
export const pre = releases.find(r => r.prerelease)

export const platformIcon = (os: string) => `fa6-brands:${os === 'macOS' ? 'apple' : os.toLowerCase()}`

const formats: Record<string, string[]> = {
  windows: ['EXE', 'MSI'], macos: ['DMG', 'TAR.GZ'], linux: ['AppImage', 'DEB', 'RPM'],
  freebsd: ['PKG'], android: ['APK'],
}

function architecture(platform: string, name: string) {
  if (platform === 'macos-arm') return 'Apple Silicon (ARM64)'
  if (platform === 'macos-intel') return 'Intel (x64)'
  if (platform === 'android') {
    if (/arm64|aarch64/i.test(name)) return 'ARM64 (arm64-v8a)'
    if (/armeabi-v7a|armv7|arm32|[-_]arm[-_.]/i.test(name)) return 'ARM32 (armeabi-v7a)'
    if (/x86_64|x64/i.test(name)) return 'x86_64'
    return
  }
  if (platform === 'linux' && /loong64|loongarch/i.test(name)) return 'LoongArch64'
  if (/arm64|aarch64/i.test(name)) return 'ARM64'
  if (/x64|x86_64|amd64/i.test(name)) return 'x64'
}

// 在构建期过滤更新包、签名和不支持的组合，不把整个发布清单发送给浏览器。
export function installers(assets: { name: string; platform?: string; url: string }[]) {
  const files = []
  for (const { name, platform, url } of assets) {
    if (!platform || name.startsWith('qomicex-update-') || name.includes('update-fragment')) continue
    const os = platform.startsWith('macos-') ? 'macos' : platform
    const arch = architecture(platform, name)
    const type = formats[os]?.find(ext => name.toLowerCase().endsWith(`.${ext.toLowerCase()}`))
    if (!arch || !type || (arch === 'LoongArch64' && type === 'AppImage')) continue
    if (!url.startsWith('https://github.com/')) continue
    files.push({ os, arch, type, url })
  }
  return files
}

// 页面与弹窗共用同一份可下载列表，正式版优先。
export const channels = [stable, pre].flatMap(r => r ? [{
  id: r.prerelease ? 'pre' : 'stable',
  version: `v${r.version}`,
  date: r.publishedAt.slice(0, 10),
  url: r.htmlUrl,
  files: installers(r.assets),
}] : [])
