// Offline capture of the same 40-second WebGL tour. Run with a local server.
import { chromium } from 'playwright'
import { mkdir, writeFile } from 'node:fs/promises'
const base = process.env.TIKAL_URL || 'http://127.0.0.1:5173/'
const browser = await chromium.launch({ channel: 'chrome' })
const fps = 24
await mkdir('captures/tour', { recursive: true })
try {
  const p = await browser.newPage({ viewport: { width: 1920, height: 1080 } })
  p.on('pageerror', (e) => console.log(e.message))
  await p.addInitScript(() => {
    localStorage.quality = 'high'
    window.frameQueue = []
    window.requestAnimationFrame = (cb) => window.frameQueue.push(cb)
  })
  await p.goto(base + '?mode=film', { waitUntil: 'networkidle' })
  await p.evaluate(async () => {
    await Promise.all([
      document.fonts.load('500 90px Cinzel'),
      document.fonts.load('600 24px "DM Sans"'),
    ])
    window.out = document.createElement('canvas')
    out.width = 1920
    out.height = 1080
  })
  for (let i = 0; i < 40 * fps; i++) {
    const data = await p.evaluate((t) => {
      for (const fn of frameQueue.splice(0)) fn(1000 + t * 1000)
      const g = out.getContext('2d')
      g.drawImage(document.querySelector('#world'), 0, 0, 1920, 1080)
      const grad = g.createLinearGradient(0, 710, 0, 1080)
      grad.addColorStop(0, 'transparent')
      grad.addColorStop(1, '#040d0beb')
      g.fillStyle = grad
      g.fillRect(0, 710, 1920, 370)
      g.save()
      g.fillStyle = '#fff4dc'
      g.shadowBlur = 18
      g.shadowColor = '#161815'
      g.font = '500 72px Cinzel'
      g.letterSpacing = '3px'
      g.fillText(
        document.querySelector('#timeline').getAttribute('aria-valuetext'),
        92,
        928,
      )
      g.fillStyle = '#ecc37c'
      g.letterSpacing = '5px'
      g.font = '600 21px "DM Sans"'
      g.fillText(
        document.querySelector('#period').textContent.toUpperCase(),
        96,
        977,
      )
      let x = parseFloat(document.querySelector('#handle').style.left) * 19.2
      g.fillStyle = '#fff6e666'
      g.fillRect(0, 1074, 1920, 3)
      g.fillStyle = '#ecc37c'
      g.fillRect(0, 1074, x, 3)
      g.globalAlpha = Math.min(
        1,
        Math.max(0, (5 - t) * 0.8) + Math.max(0, (t - 36) * 0.8),
      )
      g.textAlign = 'center'
      g.fillStyle = '#fff5dc'
      g.letterSpacing = '29px'
      g.font = '500 120px Cinzel'
      g.fillText('TIKAL', 975, 242)
      g.fillStyle = '#f7db9e'
      g.letterSpacing = '11px'
      g.font = '600 23px "DM Sans"'
      g.fillText('A JOURNEY THROUGH TIME', 965, 304)
      g.restore()
      return out.toDataURL('image/jpeg', 0.94).split(',')[1]
    }, i / fps)
    await writeFile(
      'captures/tour/' + String(i).padStart(4, '0') + '.jpg',
      Buffer.from(data, 'base64'),
    )
    if (i % 120 === 0) console.log(i / fps, 'seconds captured')
  }
} finally {
  await browser.close()
}
