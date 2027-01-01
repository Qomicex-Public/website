export function defaultArch(os: string, ua: string) {
  if (os === 'android') {
    if (!ua.includes('android')) return 'ARM64 (arm64-v8a)'
    if (/x86_64|amd64|x64/.test(ua)) return 'x86_64'
    return /armv7|armeabi|arm32/.test(ua) ? 'ARM32 (armeabi-v7a)' : 'ARM64 (arm64-v8a)'
  }
  if (os === 'linux' && /loongarch|loong64/.test(ua)) return 'LoongArch64'
  const arm = /arm|aarch64/.test(ua)
  if (os === 'macos') return arm ? 'Apple Silicon (ARM64)' : 'Intel (x64)'
  return arm ? 'ARM64' : 'x64'
}

// 优先匹配设备架构；仅因兼容性切到测试版时，不改变用户的版本偏好。
export function recommendedBuild<T extends { files: { os: string; arch: string }[] }>(
  builds: T[], os: string, arch: string, preferred?: T,
): T | undefined {
  const available = builds.filter(b => b.files.some(f => f.os === os))
  const matching = available.filter(b => b.files.some(f => f.os === os && f.arch === arch))
  const candidates = matching.length ? matching : available
  return preferred && candidates.includes(preferred) ? preferred : candidates[0]
}
