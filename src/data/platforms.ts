export interface PlatformInfo {
  os: string
  arch: string
  minVersion: string
  status: string
  packageType: string
  note?: string
  noteEn?: string
}

export const platforms: PlatformInfo[] = [
  { os: 'Windows', arch: 'x64, ARM64', minVersion: 'Windows 10 1809+', status: '稳定', packageType: '.exe' },
  { os: 'macOS', arch: 'x64, ARM64', minVersion: 'macOS 10.15+', status: '稳定', packageType: '.dmg' },
  { os: 'Linux', arch: 'x64, ARM64, LoongArch64', minVersion: 'glibc 2.28+ (LoongArch64 2.41+)', status: '稳定', packageType: 'AppImage / DEB / RPM', note: 'LoongArch64 仅 DEB / RPM；RISC-V 64 实验性', noteEn: 'LoongArch64: DEB / RPM only; RISC-V 64 experimental' },
  { os: 'FreeBSD', arch: 'x64, ARM64', minVersion: 'FreeBSD 15.2+', status: '实验性', packageType: '.pkg', note: '实验性支持', noteEn: 'Experimental support' },
  { os: 'Android', arch: 'arm64-v8a, armeabi-v7a, x86_64', minVersion: 'Android 7.0+', status: '实验性', packageType: '.apk', note: '实验性支持', noteEn: 'Experimental support' },
]
