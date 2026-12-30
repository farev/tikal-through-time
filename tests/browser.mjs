import { chromium } from 'playwright'
import { mkdir } from 'node:fs/promises'
await mkdir('captures', { recursive: true })
const browser = await chromium.launch({
  channel: 'chrome',
  args: ['--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'],
})
try {
  const page = await browser.newPage({ viewport: { width: 1180, height: 740 } })
  page.on('pageerror', (e) => console.log('error', e.message))
  page.on('console', (e) => {
    if (!e.text().includes('vite')) console.log(e.text().slice(0, 1400))
  })
  for (const args of process.argv.slice(2)) {
    const [file, q] = args.split(':')
    await page.goto('http://127.0.0.1:5173/?' + q)
    await page.waitForTimeout(2300)
    await page.screenshot({ path: 'captures/' + file + '.jpg', quality: 92 })
    console.log(file)
  }
} finally {
  await browser.close()
}
