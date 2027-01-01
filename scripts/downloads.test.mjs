import assert from 'node:assert/strict'
import test from 'node:test'
import { channels, installers } from '../src/data/downloads.ts'
import { defaultArch, recommendedBuild } from '../src/lib/download-selection.ts'
import { langFromPath } from '../src/i18n.ts'

test('home and download pages use the same locale with or without a trailing slash', () => {
  for (const path of ['/en', '/en/', '/en/download', '/en/download/']) assert.equal(langFromPath(path), 'en')
  for (const path of ['/', '/download/', '/english/']) assert.equal(langFromPath(path), 'zh')
})

test('only valid installers are offered for this platform and architecture', () => {
  const assets = [
    ['windows', 'Launcher_x64-setup.exe'], ['windows', 'Launcher_arm64-setup.exe.sig'],
    ['windows', 'qomicex-update-x64.exe'], ['macos-arm', 'Launcher.dmg'],
    ['linux', 'Launcher_loong64.AppImage'], ['linux', 'Launcher_loongarch64.rpm'],
    ['freebsd', 'Launcher_aarch64.pkg'], ['freebsd', 'Launcher_x64.tar.gz'],
    ['android', 'app-arm-release.apk'], ['android', 'app-arm64-release.apk'],
    ['android', 'Launcher_armeabi-v7a.apk'], ['android', 'Launcher_arm64-v8a.apk'],
    ['android', 'Launcher_x86_64.apk'],
  ].map(([platform, name]) => ({platform, name, url: `https://github.com/example/releases/download/v1/${name}`}))
  assert.deepEqual(installers(assets).map(f => [f.os, f.arch, f.type]), [
    ['windows', 'x64', 'EXE'], ['macos', 'Apple Silicon (ARM64)', 'DMG'],
    ['linux', 'LoongArch64', 'RPM'], ['freebsd', 'ARM64', 'PKG'],
    ['android', 'ARM32 (armeabi-v7a)', 'APK'], ['android', 'ARM64 (arm64-v8a)', 'APK'],
    ['android', 'ARM32 (armeabi-v7a)', 'APK'], ['android', 'ARM64 (arm64-v8a)', 'APK'],
    ['android', 'x86_64', 'APK'],
  ])
  assert.deepEqual(installers([{...assets[0], url: 'javascript:void(0)'}]), [])
})

test('automatic preview selection is platform-specific and does not replace explicit preferences', () => {
  const stable = { files: [{ os: 'linux', arch: 'x64' }] }
  const preview = { files: [
    ...stable.files, { os: 'android', arch: 'ARM64 (arm64-v8a)' },
    { os: 'freebsd', arch: 'x64' }, { os: 'linux', arch: 'LoongArch64' },
  ] }
  const builds = [stable, preview]
  assert.equal(defaultArch('android', 'windows nt 10.0; win64; x64'), 'ARM64 (arm64-v8a)')
  assert.equal(defaultArch('android', 'android x86_64'), 'x86_64')
  assert.equal(recommendedBuild(builds, 'android', 'ARM64 (arm64-v8a)', stable), preview)
  assert.equal(recommendedBuild(builds, 'freebsd', 'ARM64'), preview)
  assert.equal(recommendedBuild(builds, 'linux', 'LoongArch64'), preview)
  assert.equal(recommendedBuild(builds, 'linux', 'x64'), stable)
  assert.equal(recommendedBuild(builds, 'linux', 'x64', preview), preview)
  assert.equal(recommendedBuild([], 'linux', 'x64'), undefined)
})

test('every current channel offers direct release assets', () => {
  for (const {files, version} of channels) {
    assert.ok(files.length, version)
    for (const {url} of files) assert.ok(url.includes('/releases/download/'), url)
  }
})
