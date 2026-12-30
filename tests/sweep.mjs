import { chromium } from 'playwright'
import { mkdir } from 'node:fs/promises'
const base = process.env.TIKAL_URL || 'http://127.0.0.1:5173/'
await mkdir('captures', { recursive: true })
const browser = await chromium.launch({
  channel: 'chrome',
  args: ['--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'],
})
let failures = []
try {
  const page = await browser.newPage({ viewport: { width: 870, height: 560 } })
  page.on('pageerror', (e) => failures.push(e.message))
  page.on('console', (e) => {
    if (e.type() === 'error') failures.push(e.text().slice(0, 900))
  })
  await page.goto(base + '?year=2026')
  await page.waitForSelector('#timeline')
  console.log(
    await page.evaluate(() => {
      let gl = document.querySelector('canvas').getContext('webgl2')
      return gl.getParameter(
        gl.getExtension('WEBGL_debug_renderer_info').UNMASKED_RENDERER_WEBGL,
      )
    }),
  )
  for (let i of [0, 2]) {
    for (const y of [-800, -200, 410, 731, 750, 920, 1470, 1890, 1963, 2026]) {
      await page.goto(base + '?year=' + y + '&site=' + i)
      await page.waitForSelector('#timeline[aria-valuenow="' + y + '"]')
      await page.waitForTimeout(620)
      await page.screenshot({
        path: 'captures/view' + i + '_' + y + '.jpg',
        quality: 88,
      })
      console.log(i, y)
    }
  }
  console.log(await page.evaluate(() => document.body.dataset.fps))
} finally {
  await browser.close()
}
if (failures.length) throw new Error(failures[0])
