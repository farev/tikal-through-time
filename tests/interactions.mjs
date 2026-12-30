import { chromium } from 'playwright'
import assert from 'node:assert/strict'
import { mkdir } from 'node:fs/promises'
await mkdir('captures', { recursive: true })
const browser = await chromium.launch({
  channel: 'chrome',
  args: ['--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'],
})
const errors = []
const base = process.env.TIKAL_URL || 'http://127.0.0.1:5173/'
try {
  for (const mobile of [false, true]) {
    const p = await browser.newPage({
      viewport: mobile
        ? { width: 390, height: 844 }
        : { width: 1440, height: 900 },
      isMobile: mobile,
      hasTouch: mobile,
    })
    const click = async (id) => {
      await p.locator('#' + id).click({ timeout: 6000 })
    }
    const save = async (file) => {
      await p.waitForTimeout(300)
      await p.screenshot({
        path: 'captures/' + (mobile ? 'mobile-' : '') + file + '.jpg',
        quality: 95,
      })
    }
    p.on('pageerror', (e) => errors.push(e.message))
    p.on('console', (e) => {
      if (e.type() === 'error') errors.push(e.text())
    })
    await p.goto(base + '?year=2026')
    await p.waitForSelector('#timeline')
    await p.waitForTimeout(900)
    await save('today')
    const year = () => p.locator('#timeline').getAttribute('aria-valuenow')
    const box = await p.locator('#timeline').boundingBox()
    await p.mouse.move(box.x + box.width, box.y + 21)
    await p.mouse.down()
    await p.mouse.move(box.x + box.width * 0.43, box.y + 21, { steps: 12 })
    await p.mouse.up()
    await save('city')
    assert.equal(await year(), '750')
    console.log(
      'Observed fps',
      mobile,
      await p.getAttribute('body', 'data-fps'),
    )
    await click('play')
    await p.waitForTimeout(410)
    await click('play')
    assert.notEqual(await year(), '750')
    await click('split')
    await click('close')
    await save('split')
    await click('lens')
    await p.mouse.move(box.width * 0.55, box.y * 0.46)
    await save('lens')
    await click('lens')
    await click('walk')
    await p.keyboard.down('w')
    await p.waitForTimeout(280)
    await p.keyboard.up('w')
    await save('walk')
    await click('orbit')
    await p.mouse.wheel(0, -244)
    await save('orbit')
    await click('tools')
    await click('section')
    await save('cut')
    await click('resetCut')
    await click('tools')
    await click('build')
    await p.waitForTimeout(900)
    await save('build')
    await p.keyboard.press('Escape')
    await p.locator('[data-year="2026"]').click()
    await click('place')
    await click('site6')
    await click('close')
    await save('four')
    await click('light')
    await p.locator('[data-time="21"]').click()
    await click('close')
    await save('night')
    await click('settings')
    await click('language')
    await save('language')
    assert.equal(await p.getAttribute('html', 'lang'), 'es')
    await click('close')
    await click('film')
    await save('film')
    await p.keyboard.press('Escape')
    await click('audio')
    await click('settings')
    await click('mix')
    await save('sound')
    await click('close')
    if (!mobile) {
      await click('photo')
      const download = p.waitForEvent('download', { timeout: 12000 })
      await click('capture')
      console.log((await download).suggestedFilename())
    }
    await p.close()
  }
} finally {
  await browser.close()
}
assert.deepEqual(errors, [])
