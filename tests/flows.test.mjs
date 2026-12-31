import assert from 'node:assert/strict'
import { createHash } from 'node:crypto'
import { readFile } from 'node:fs/promises'
import { after, before, test } from 'node:test'
import { strFromU8, unzipSync } from 'fflate'
import { chromium } from 'playwright-core'
import { preview } from 'vite'
import downloads from '../src/downloads.json' with { type: 'json' }
import novel from '../src/flows/novel.json' with { type: 'json' }
import drama from '../src/flows/drama.json' with { type: 'json' }
import mechanical from '../src/flows/mechanical.json' with { type: 'json' }
import product from '../src/flows/product.json' with { type: 'json' }
import developer from '../src/flows/developer.json' with { type: 'json' }

const flows = [novel, drama, mechanical, product, developer]
const file = (path, encoding) => readFile(new URL('../' + path, import.meta.url), encoding)
const button = (container, name) => container.getByRole('button', { name, exact: true })
const scenario = (page, flow) =>
  page.locator('.scenarios').getByRole('link', { name: flow.title, exact: true })
const defaults = (flow) => flow.steps.map((step) => step.choices[0])
const codex = { name: 'Codex', suffix: 'codex', folder: '.agents/skills/', prefix: '$' }
const claude = { name: 'Claude Code', suffix: 'claude', folder: '.claude/skills/', prefix: '/' }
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

async function openFlows(t, options = {}) {
  const page = await browser.newPage({ ...options, serviceWorkers: 'block' })
  page.setDefaultTimeout(8000)
  const errors = []
  await page.context().route('**/*', (route) => {
    const url = new URL(route.request().url())
    if (url.origin === new URL(base).origin || url.protocol === 'data:') return route.continue()
    errors.push('Unexpected external request: ' + url.origin)
    return route.abort()
  })
  page.on('pageerror', (error) => errors.push(error.message))
  t.after(async () => {
    await page.close()
    assert.deepEqual(errors, [])
  })
  await page.goto(base)
  await page.getByRole('navigation').getByRole('link', { name: '流程推荐' }).click()
  await page.locator('.flows h1').waitFor()
  return page
}

async function checkSelection(page, flow, choices) {
  const selected = scenario(page, flow).and(page.locator('[aria-current="page"]'))
  await selected.waitFor()
  assert.equal(await selected.getAttribute('href'), '#/flows/' + flow.id)
  const links = await page.locator('.bundle ol a').evaluateAll((list) => list.map((a) => a.hash))
  assert.deepEqual(
    links,
    choices.map((c) => '#/skill/' + c.id),
  )
  assert.deepEqual(
    await page.locator('.stage .handoff').allTextContents(),
    choices.map((c) => c.handoff),
  )
  assert.deepEqual(await page.locator('.conflicts li').allTextContents(), flow.warnings)
}

test('切换五套流程，手机端可跳过、加入、替换与恢复，刷新及返回保留各自选择', async (t) => {
  const page = await openFlows(t, {
    viewport: { width: 375, height: 812 },
    isMobile: true,
    hasTouch: true,
  })
  await checkSelection(page, novel, defaults(novel))
  const first = page.locator('.stage').first()
  await first.locator('.choices button').nth(1).click()
  const modified = [novel.steps[0].choices[1], ...defaults(novel).slice(1)]
  const optionalIndex = novel.steps.findIndex((step) => step.optional)
  const optional = page.locator('.stage').nth(optionalIndex)
  await button(optional, '跳过此步').click()
  await checkSelection(
    page,
    novel,
    modified.filter((_, i) => i !== optionalIndex),
  )
  await button(optional, '加入组合').click()
  await checkSelection(page, novel, modified)
  await button(page, claude.name).click()
  await page.reload()
  await checkSelection(page, novel, modified)
  assert.equal(await button(page, claude.name).getAttribute('aria-pressed'), 'true')
  await first.locator('.stage-links a').click()
  await page.getByRole('link', { name: '返回流程推荐' }).click()
  await checkSelection(page, novel, modified)
  for (const flow of [...flows.slice(1), novel]) {
    await scenario(page, flow).click()
    await checkSelection(page, flow, flow === novel ? modified : defaults(flow))
    assert.equal(
      await button(page, flow === novel ? claude.name : codex.name).getAttribute('aria-pressed'),
      'true',
    )
    await page.evaluate(() => document.fonts.ready)
    assert.equal(await page.evaluate(() => document.documentElement.scrollWidth), 375, flow.id)
  }
  await button(page, '恢复默认').click()
  await page.reload()
  await checkSelection(page, novel, defaults(novel))
})

test('产品与研发共用需求入口时，手机端的替换、选配与客户端选择互相独立', async (t) => {
  const page = await openFlows(t, {
    viewport: { width: 360, height: 780 },
    isMobile: true,
    hasTouch: true,
  })
  const client = page.getByRole('combobox', { name: '组合导入工具' })
  const stage = (index) => page.locator('.stage').nth(index)
  const skipped = product.steps.findIndex((step) => step.optional)
  const productChoices = defaults(product)
  productChoices[0] = product.steps[0].choices[1]
  productChoices.splice(skipped, 1)
  await scenario(page, product).click()
  await checkSelection(page, product, defaults(product))
  await stage(0).locator('.choices button').nth(1).click()
  await button(stage(skipped), '跳过此步').click()
  await client.selectOption(claude.name)
  await checkSelection(page, product, productChoices)
  await scenario(page, developer).click()
  await checkSelection(page, developer, defaults(developer))
  assert.equal(await client.inputValue(), codex.name)
  const debug = developer.steps.findIndex((step) =>
    step.choices.some((choice) => choice.id === 'systematic-debugging'),
  )
  await button(stage(debug), '跳过此步').click()
  await page.reload()
  await checkSelection(
    page,
    developer,
    defaults(developer).filter((_, i) => i !== debug),
  )
  await button(stage(debug), '加入组合').click()
  await checkSelection(page, developer, defaults(developer))
  await scenario(page, product).click()
  await checkSelection(page, product, productChoices)
  assert.equal(await client.inputValue(), claude.name)
  await checkBundle(page, product, claude, productChoices)
})

async function checkBundle(page, flow, client, choices) {
  const [download] = await Promise.all([
    page.waitForEvent('download'),
    button(page, '下载组合 ZIP').click(),
  ])
  const name = 'ai-skills-' + flow.id + '-' + client.suffix
  assert.equal(download.suggestedFilename(), name + '.zip')
  const contents = unzipSync(await readFile(await download.path()))
  const root = name + '/'
  const expected = new Set([root + '流程指南.md'])
  const guide = strFromU8(contents[root + '流程指南.md'])
  assert.ok(guide.includes('模型分工参考'))
  for (const text of [
    flow.title,
    flow.prepare,
    flow.finish,
    ...flow.warnings,
    client.name,
    client.folder,
  ]) {
    assert.ok(guide.includes(text), text)
  }
  const template = root + flow.template + '.md'
  expected.add(template)
  assert.equal(
    strFromU8(contents[template]),
    await file('src/flows/' + flow.id + '-template.md', 'utf8'),
  )
  assert.ok(guide.includes(flow.template + '.md'))
  for (const { id, handoff, prompt } of choices) {
    const bytes = await file('public/downloads/' + id + '.zip')
    assert.equal(createHash('sha256').update(bytes).digest('hex'), downloads[id].sha256)
    const originals = unzipSync(bytes)
    assert.ok(originals[id + '/SKILL.md'])
    assert.ok(
      Object.keys(originals).some((key) => /\/LICENSE(\.txt)?$/i.test(key)),
      id,
    )
    for (const [key, value] of Object.entries(originals)) {
      if (key.endsWith('/')) continue
      const path = root + client.folder + key
      expected.add(path)
      assert.deepEqual(contents[path], value, path)
    }
    const tutorial = '教程/' + id + '.md'
    const original = await file('guides/' + id + '.md', 'utf8')
    expected.add(root + tutorial)
    assert.equal(
      strFromU8(contents[root + tutorial]),
      original.replaceAll('](#/skill/', '](https://yangshd66.github.io/ai-skills/#/skill/'),
    )
    for (const text of [handoff, client.prefix + id + ' ' + prompt, tutorial, downloads[id].sha256]) {
      assert.ok(guide.includes(text), text)
    }
  }
  assert.deepEqual(new Set(Object.keys(contents).filter((key) => !key.endsWith('/'))), expected)
}

test('Codex 默认包和 Claude Code 自选包的技能目录、许可、教程、指令和任务模板与选择一致', async (t) => {
  const page = await openFlows(t)
  for (const flow of flows) {
    await scenario(page, flow).click()
    await checkSelection(page, flow, defaults(flow))
    await checkBundle(page, flow, codex, defaults(flow))
    for (const [i, step] of flow.steps.entries()) {
      const stage = page.locator('.stage').nth(i)
      if (step.optional) await button(stage, '跳过此步').click()
      else if (step.choices.length > 1) await stage.locator('.choices button').last().click()
    }
    await button(page, claude.name).click()
    const choices = flow.steps.filter((step) => !step.optional).map((step) => step.choices.at(-1))
    await checkSelection(page, flow, choices)
    await checkBundle(page, flow, claude, choices)
  }
})

test('单个技能的 ZIP 长度正确但校验值异常时停止下载，保留组合并允许重试', async (t) => {
  const page = await openFlows(t)
  const choices = defaults(novel)
  const id = choices[0].id
  const damaged = await file('public/downloads/' + id + '.zip')
  // Only alter a timestamp byte. The ZIP is still readable, so parsing alone cannot detect the change.
  damaged[10] ^= 1
  assert.ok(unzipSync(damaged)[id + '/SKILL.md'])
  await page.route(
    new URL('downloads/' + id + '.zip*', base).href,
    (route) => route.fulfill({ body: damaged, contentType: 'application/zip' }),
    { times: 1 },
  )
  let count = 0
  page.on('download', () => count++)
  await button(page, '下载组合 ZIP').click()
  const error = page.locator('.bundle .error')
  await error.waitFor()
  assert.match(await error.innerText(), /校验/)
  assert.equal(count, 0)
  await checkSelection(page, novel, choices)
  await checkBundle(page, novel, codex, choices)
  assert.equal(count, 1)
  assert.equal(await error.count(), 0)
})

test('角色指南支持独立学习、切换组合步骤、返回和查看按角色分工', async (t) => {
  const page = await openFlows(t, { viewport: { width: 390, height: 844 } })
  await page.getByRole('navigation').getByRole('link', { name: '技能库', exact: true }).click()
  await page.locator('.role-shelf a[href="#/roles/product"]').click()
  const scope = page.locator('.by-role')
  await scope.locator('.trial').waitFor()
  assert.equal(await scope.locator('.solo a[download]').count(), 3)
  assert.equal(await scope.locator('.model-box div h3').count(), 2)
  await scope.locator('.nodes button').nth(2).click()
  const learned = scope.locator('.lesson')
  assert.equal(await learned.locator('a').first().getAttribute('href'), '#/skill/empirical-research')
  await learned.locator('summary').click()
  assert.ok((await learned.innerText()).includes(product.steps[2].choices[0].prompt))
  await learned.locator('a').first().click()
  await page.getByRole('link', { name: '返回角色指南' }).click()
  await scope.locator('.trial').waitFor()
  assert.equal(await scope.locator('.nodes button').nth(2).getAttribute('aria-pressed'), 'true')
  for (const flow of flows) {
    await scope.locator('.role-nav a[href="#/roles/' + flow.id + '"]').click()
    await scope.locator('a.primary[href="#/flows/' + flow.id + '"]').waitFor()
    assert.equal(
      await scope.locator('.nodes button.branch').count(),
      flow.steps.filter((s) => s.optional).length,
    )
    for (const [i, step] of flow.steps.entries()) {
      await scope.locator('.nodes button').nth(i).click()
      assert.equal(
        await learned.locator('a').first().getAttribute('href'),
        '#/skill/' + step.choices[0].id,
      )
      assert.ok((await learned.innerText()).includes(step.choices[0].handoff))
    }
    assert.equal(await page.evaluate(() => document.documentElement.scrollWidth), 390)
    assert.ok(
      await scope
        .locator('.path-box .primary')
        .evaluate((el) => getComputedStyle(el).backgroundColor !== getComputedStyle(el).color),
    )
  }
  await scope.locator('.path-box .primary').click()
  await checkSelection(page, developer, defaults(developer))
})

test('图中两款技能保持独立名称，目标检查器使用完整的上游安装文件', async () => {
  const goal = unzipSync(await file('public/downloads/project-goals.zip'))
  const research = unzipSync(await file('public/downloads/empirical-research.zip'))
  assert.ok(goal['project-goals/templates/GOALS.md'])
  const checker = goal['project-goals/scripts/elemental.py']
  assert.match(strFromU8(checker), /def check_goals\(/)
  assert.match(
    strFromU8(goal['project-goals/upstream/SOURCE.txt']),
    /frankchu91\/elemental-agent-skills/,
  )
  assert.match(strFromU8(research['empirical-research/upstream/SOURCE.txt']), /DannyMac180\/skills/)
  assert.ok(!Object.keys(goal).some((k) => k.includes('empirical-research/')))
})
