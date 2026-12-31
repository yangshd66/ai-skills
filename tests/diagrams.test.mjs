import assert from 'node:assert/strict'
import { after, before, test } from 'node:test'
import { chromium } from 'playwright-core'
import { preview } from 'vite'
import downloads from '../src/downloads.json' with { type: 'json' }
import outcomes from '../src/outcomes.json' with { type: 'json' }
import product from '../src/flows/product.json' with { type: 'json' }
import developer from '../src/flows/developer.json' with { type: 'json' }
import novel from '../src/flows/novel.json' with { type: 'json' }
import drama from '../src/flows/drama.json' with { type: 'json' }
import mechanical from '../src/flows/mechanical.json' with { type: 'json' }

let server, browser, base
before(async () => {
  server = await preview({ base: '/ai-skills/', preview: { host: '127.0.0.1', port: 0 } })
  base = server.resolvedUrls.local[0]
  browser = await chromium.launch({ channel: 'chrome', headless: true })
})
after(async () => {
  await browser?.close()
  await server?.close()
})

async function openPage(t, width) {
  const mobile = width < 768
  const page = await browser.newPage({
    viewport: { width, height: mobile ? 812 : 900 },
    isMobile: mobile,
    hasTouch: mobile,
    serviceWorkers: 'block',
  })
  page.setDefaultTimeout(8000)
  const errors = []
  page.on('pageerror', (error) => errors.push(error.message))
  await page.context().route('**/*', (route) => {
    const url = new URL(route.request().url())
    if (url.origin === new URL(base).origin || url.protocol === 'data:') return route.continue()
    errors.push('Unexpected external request: ' + url.origin)
    return route.abort()
  })
  t.after(async () => {
    await page.close()
    assert.deepEqual(errors, [])
  })
  return page
}

async function checkWidth(page) {
  await page.evaluate(() => document.fonts.ready)
  const width = await page.evaluate(() => document.documentElement.scrollWidth)
  assert.equal(width, page.viewportSize().width, page.url())
}

for (const width of [375, 1440]) {
  test(`全部技能详情展示对应的输入、处理、产出和中文示例（${width}px）`, async (t) => {
    const page = await openPage(t, width)
    assert.deepEqual(Object.keys(outcomes).sort(), Object.keys(downloads).sort())
    for (const [id, parts] of Object.entries(outcomes)) {
      await page.goto(base + '#/skill/' + id)
      const diagram = page.locator('.story .outcome-map').filter({ hasText: parts[0] })
      await diagram.waitFor()
      assert.deepEqual(await diagram.locator('.path b').allInnerTexts(), parts.slice(0, 3), id)
      if (id === 'archify') {
        for (const [name, result] of [
          ['首次成功', '发货一次'],
          ['重复通知', '不再发货'],
          ['签名无效', '订单不变'],
        ]) {
          await diagram.getByRole('button', { name }).click()
          assert.equal(await diagram.locator('.route strong').innerText(), result)
        }
      } else {
        assert.match(parts[3], /\p{Script=Han}/u, id)
        assert.equal(await diagram.locator('figcaption div').innerText(), parts[3], id)
      }
      await checkWidth(page)
    }
  })

  test(`角色路线从准备材料串联各步产出，展示交付成果和样例（${width}px）`, async (t) => {
    const page = await openPage(t, width)
    for (const flow of [product, developer, novel, drama, mechanical]) {
      await page.goto(base + '#/roles/' + flow.id)
      const sheet = page.locator('.result-sheet.' + flow.id)
      await sheet.waitFor()
      assert.match(await sheet.innerText(), /示例/)
      assert.deepEqual(await page.locator('.nodes > .endpoint strong').allInnerTexts(), [
        flow.material,
        flow.result,
      ])
      assert.deepEqual(
        await page.locator('.nodes button small').allInnerTexts(),
        flow.steps.map((step) => step.output),
      )
      await checkWidth(page)
    }
  })

  test(`Archify 切换官方示例时预览图、交互演示和原图链接同步更新（${width}px）`, async (t) => {
    const page = await openPage(t, width)
    await page.goto(base + '#/skill/archify')
    const gallery = page.locator('.archify-gallery')
    const demos = [
      ['explainer-p99-zh.png', '/cases/explainer/p99-tail-latency.html'],
      ['archify-demo-reach.png', '/gallery/artifacts/agent-tool-call.workflow.html'],
    ]
    for (const [index, [file, path]] of demos.entries()) {
      const tab = gallery.locator('button').nth(index)
      if (index) await tab.click()
      assert.equal(await tab.getAttribute('aria-pressed'), 'true')
      const image = gallery.locator('img')
      await image.waitFor()
      await image.evaluate((img) => img.decode())
      assert.equal(await image.evaluate((img) => img.src), base + 'examples/archify/' + file)
      const demo = new URL(await gallery.locator('.demo').getAttribute('href'))
      assert.equal(demo.origin + demo.pathname, 'https://archify.si' + path)
      const credit = await gallery.locator('.credit').getAttribute('href')
      assert.ok(credit.startsWith('https://github.com/tt-a1i/archify/blob/'))
      assert.ok(credit.endsWith('/docs/assets/' + file))
      await checkWidth(page)
    }
  })
}
