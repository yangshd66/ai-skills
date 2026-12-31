import assert from 'node:assert/strict'
import { after, before, test } from 'node:test'
import { chromium } from 'playwright-core'
import { preview } from 'vite'
import downloads from '../src/downloads.json' with { type: 'json' }
import product from '../src/flows/product.json' with { type: 'json' }
import archify from '../catalog/archify.json' with { type: 'json' }

let browser, server, base
before(async () => {
  server = await preview({ base: '/ai-skills/', preview: { host: '127.0.0.1', port: 0 } })
  base = server.resolvedUrls.local[0]
  browser = await chromium.launch({ channel: 'chrome', headless: true })
})
after(async () => {
  await browser?.close()
  await server?.close()
})

async function open(t, hash, options = {}) {
  const page = await browser.newPage({ ...options, serviceWorkers: 'block' })
  page.setDefaultTimeout(8000)
  const errors = []
  page.on('pageerror', (error) => errors.push(error.message))
  page.on('download', (file) => errors.push('意外下载 ' + file.suggestedFilename()))
  await page.context().route('**/*', (route) => {
    const request = route.request()
    const url = new URL(request.url())
    if (
      url.origin !== new URL(base).origin ||
      url.pathname.endsWith('.zip') ||
      ['fetch', 'xhr'].includes(request.resourceType())
    ) {
      errors.push('意外请求 ' + request.url())
      return route.abort()
    }
    return route.continue()
  })
  t.after(async () => {
    await page.close()
    assert.deepEqual(errors, [])
  })
  // Keep the real system clipboard untouched, including when the permission is denied.
  await page.addInitScript(() => {
    Object.defineProperty(navigator, 'clipboard', {
      value: {
        async writeText(text) {
          window.installText = text
          if (window.denyCopy) throw new DOMException('denied', 'NotAllowedError')
        },
      },
    })
  })
  await page.goto(base + hash)
  return page
}

async function copy(scope) {
  const page = scope.page()
  await page.evaluate(() => (window.installText = ''))
  await scope.locator('.ai-install').click()
  await page.waitForFunction(() => !!window.installText)
  return page.evaluate(() => window.installText)
}

function checkPackages(text, ids) {
  const urls = text.match(/https?:\/\/[\w./-]+\.zip\?v=[a-f0-9]+/g) || []
  assert.deepEqual(
    urls.toSorted(),
    ids
      .map(
        (id) =>
          'https://yangshd66.github.io/ai-skills/downloads/' +
          id +
          '.zip?v=' +
          downloads[id].sha256.slice(0, 12),
      )
      .sort(),
  )
  for (const id of ids) assert.ok(text.includes(downloads[id].sha256), id)
  assert.doesNotMatch(text, /localhost|127\.0\.0\.1/)
  // An upstream source URL can legitimately contain a vendor-specific directory.
  const instructions = text.replace(/https?:\/\/\S+/g, '')
  assert.doesNotMatch(instructions, /\b(?:Codex|Claude|Gemini|GPT)\b|\.(?:agents|claude)\/skills\//i)
  assert.match(instructions, /项目级|项目内/)
  assert.match(instructions, /对话|聊天/)
  assert.match(instructions, /权限/)
  assert.match(instructions, /复用|沿用/)
  assert.match(instructions, /覆盖|冲突/)
}

test('技能卡和详情复制同一份通用说明，含项目识别、已有技能处理和纯对话示例', async (t) => {
  const page = await open(t, '#/')
  const link = page.locator('.card a[href="#/skill/archify"]')
  const card = page.locator('.card').filter({ has: page.locator('a[href="#/skill/archify"]') })
  const text = await copy(card)
  checkPackages(text, ['archify'])
  assert.ok(text.includes(archify.example))
  await link.click()
  assert.equal(await copy(page.locator('.story')), text)
})

test('Archify PR 带上依赖包，漫剧老李保留多目录套装入口', async (t) => {
  const page = await open(t, '#/skill/archify-pr')
  const story = page.locator('.story')
  checkPackages(await copy(story), ['archify-pr', 'archify'])
  await page.goto(base + '#/skill/short-drama-director')
  await story.locator('a[download="short-drama-director.zip"]').waitFor()
  const suite = await copy(story)
  checkPackages(suite, ['short-drama-director'])
  assert.ok(suite.includes('WIKI_INDEX.md'))
})

test('角色单项复制遇到剪贴板拒绝，仍能在对话框中获取完整多行提示词', async (t) => {
  const page = await open(t, '#/roles/product')
  const solo = page.locator('.solo').filter({ has: page.locator('a[href="#/skill/grilling"]') })
  await page.evaluate(() => (window.denyCopy = true))
  const text = await copy(solo)
  checkPackages(text, ['grilling'])
  assert.match(text, /\n/)
  const fallback = page.locator('dialog[open] textarea')
  await fallback.waitFor()
  assert.equal(await fallback.inputValue(), text)
  await page.keyboard.press('Escape')
  await fallback.waitFor({ state: 'hidden' })
})

test('手机端无需选择客户端，组合提示词随步骤替换和跳过变化，只包含所选包及交接', async (t) => {
  const page = await open(t, '#/flows/product', {
    viewport: { width: 375, height: 812 },
    isMobile: true,
    hasTouch: true,
  })
  const bundle = page.locator('.bundle')
  const initial = await copy(bundle)
  checkPackages(
    initial,
    product.steps.map((s) => s.choices[0].id),
  )
  assert.equal(await bundle.locator('select, .client, .mobile-client').count(), 0)

  const stages = page.locator('.stage')
  const skipped = product.steps.findIndex((s) => s.optional)
  await stages.first().locator('.choices button').nth(1).click()
  await stages.nth(skipped).locator('.optional').click()
  const selected = product.steps.filter((_, i) => i !== skipped)
  const choices = selected.map((s, i) => s.choices[i === 0 ? 1 : 0])
  const text = await copy(bundle)
  checkPackages(
    text,
    choices.map((c) => c.id),
  )
  assert.equal(await bundle.locator('.install-preview').textContent(), text)
  for (const s of selected) assert.ok(text.includes(s.title), s.title)
  assert.ok(text.includes(choices[0].handoff))
})

test('研发工具可从搜索进入，远程接入、隔离 CLI 和技能安装使用不同内容', async (t) => {
  const page = await open(t, '#/', { viewport: { width: 375, height: 812 } })
  const search = page.locator('.search input')
  await search.fill('context7')
  await page.locator('.tool-matches a[href="#/tools/context7"]').last().click()
  const tools = page.locator('.dev-tools')
  await tools.locator('h2').filter({ hasText: 'Context7' }).waitFor()
  for (const [id, part] of [
    ['context7', 'https://mcp.context7.com/mcp'],
    ['deepwiki', 'https://mcp.deepwiki.com/mcp'],
    ['graphify', '--code-only'],
    ['archify', 'archify.zip'],
    ['archify-pr', 'archify-pr.zip'],
  ]) {
    const tab = tools.locator('.tool-options a[href="#/tools/' + id + '"]')
    await tab.click()
    await tab.and(page.locator('[aria-current="page"]')).waitFor()
    const text = await copy(tools)
    assert.ok(text.includes(part), id)
    if (!id.startsWith('archify')) assert.doesNotMatch(text, /\.zip\?v=/)
    await tools.locator('summary').click()
    assert.equal(await tools.locator('pre').textContent(), text)
    assert.equal(await page.evaluate(() => document.documentElement.scrollWidth), 375)
    await tools.locator('.sample button').click()
    assert.equal(
      await page.evaluate(() => window.installText),
      await tools.locator('.sample p').textContent(),
    )
  }
  await tools.locator('.back').click()
  await page.locator('.tool-matches').waitFor()
  assert.equal(await search.inputValue(), 'context7')
})

test('角色主线排除可选步骤，技能详情无需选择客户端即可取得配套依赖', async (t) => {
  const page = await open(t, '#/roles/product')
  checkPackages(
    await copy(page.locator('.role-install')),
    product.steps.filter((s) => !s.optional).map((s) => s.choices[0].id),
  )
  await page.goto(base + '#/skill/blender-camera-framing')
  const text = await copy(page.locator('.story'))
  assert.equal(await page.locator('.installer .client, .installer select').count(), 0)
  checkPackages(text, ['blender-core', 'blender-camera-framing'])
})

test('全部技能卡片的通用提示词均包含匹配的公开包、校验值与无安装权限时的用法', async (t) => {
  const page = await open(t, '#/')
  await page.locator('.card .ai-install').first().waitFor()
  const prompts = await page.locator('.card').evaluateAll((cards) =>
    cards.map((card) => {
      window.installText = ''
      card.querySelector('.ai-install').click()
      return [card.querySelector('h2 a').hash.split('/').at(-1), window.installText]
    }),
  )
  const dependencies = { 'archify-pr': ['archify'], 'blender-camera-framing': ['blender-core'] }
  assert.deepEqual(prompts.map(([id]) => id).sort(), Object.keys(downloads).sort())
  for (const [id, text] of prompts) {
    checkPackages(text, [id, ...(dependencies[id] ?? [])])
    assert.match(text, /跳过安装/)
    assert.match(text, /示例/)
  }
})
