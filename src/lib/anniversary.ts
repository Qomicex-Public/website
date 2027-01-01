// 静态站按访客打开页面的时间判断，活动使用北京时间。
export function isFirstAnniversary(now = Date.now()) {
  return now >= Date.parse('2027-01-01T00:00:00+08:00') && now < Date.parse('2027-01-08T00:00:00+08:00')
}

export function celebrate(motion: MediaQueryList) {
  const badge = document.querySelector<HTMLElement>('#anniversary')!
  const canvas = document.querySelector<HTMLCanvasElement>('#fireworks')!
  const ctx = canvas.getContext('2d')
  badge.hidden = false
  const gold = '#ffcf73', mint = '#65ffd0', coral = '#ff9b81'
  const bursts = [
    { x: .12, y: .24, color: gold },
    { x: .88, y: .28, color: mint },
    { x: .27, y: .12, color: coral },
    { x: .73, y: .14, color: gold },
    { x: .17, y: .32, color: mint },
    { x: .83, y: .2, color: coral },
  ]
    .map((burst, i) => ({ ...burst, start: i * 1150 }))
  const cycle = bursts.length * 1150 + 1700
  let frame = 0
  function play() {
    cancelAnimationFrame(frame)
    canvas.hidden = !motion.matches || !ctx
    if (!ctx || canvas.hidden) return
    const pixel = canvas.clientWidth < 640 ? 2 : 3
    const w = canvas.width = Math.round(canvas.clientWidth / pixel)
    const h = canvas.height = Math.round(canvas.clientHeight / pixel)
    const radius = Math.min(w * .095, h * .14, 35)
    const startTime = performance.now()
    const draw = (now: number) => {
      const elapsed = Math.max(0, now - startTime) % cycle
      ctx.clearRect(0, 0, w, h)
      for (const burst of bursts) {
        const t = (elapsed - burst.start - 420) / 1300
        if (t < -420 / 1300 || t >= 1) continue
        const x = Math.round(w * burst.x), y = Math.round(h * burst.y)
        ctx.fillStyle = burst.color
        if (t < 0) {
          for (let i = 0; i < 6; i++) {
            ctx.globalAlpha = 1 - i / 6
            ctx.fillRect(x, y + Math.round(t * t * radius * 16) + i * 2, 1, 1)
          }
          continue
        }
        const spread = radius * (1 - (1 - t) ** 4)
        for (let i = 0; i < 36; i++) {
          const angle = i * Math.PI / 18
          const r = i % 2 ? spread : spread * .61
          ctx.fillStyle = i % 6 ? burst.color : '#fff8ca'
          ctx.globalAlpha = (1 - t * t) * (.8 + .2 * Math.cos(i + t * 24))
          ctx.fillRect(x + Math.round(Math.cos(angle) * r), y + Math.round(Math.sin(angle) * r + t * t * radius * .65), 1, 1)
        }
      }
      frame = requestAnimationFrame(draw)
    }
    frame = requestAnimationFrame(draw)
  }
  motion.addEventListener('change', play)
  play()
}
