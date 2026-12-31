import { createHash } from 'node:crypto'
import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import { after, before, test } from 'node:test'
import { unzipSync } from 'fflate'
import { chromium } from 'playwright-core'
import { preview } from 'vite'
import archify from '../catalog/archify.json' with { type: 'json' }
import product from '../src/flows/product.json' with { type: 'json' }

const release = 'https://yangshd66.github.io/ai-skills/'
const flow = '#/flows/product'
const key = 'ai-skills:flow:v1:product'
const initial = product.steps.map((s) => s.choices[0].id)
const shared = [...initial]
shared[0] = product.steps[0].choices[1].id
shared[3] = '-'
const hash = flow + '?steps=' + shared.join(',')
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

async function open(t, route) {
  const page = await browser.newPage({ viewport: { width: 360, height: 780 }, serviceWorkers: 'block' })
  page.setDefaultTimeout(8000)
  const errors = []
  page.on('pageerror', (error) => errors.push(error.message))
  await page.route('**/*', (r) => (r.request().url().startsWith(base) ? r.continue() : r.abort()))
  await page.addInitScript(() => {
    Object.defineProperty(navigator, 'clipboard', {
      value: {
        writeText: async (text) => {
          if (window.blockCopy) throw new DOMException('denied', 'NotAllowedError')
          window.copied = text
        },
      },
    })
  })
  t.after(async () => {
    await page.close()
    assert.deepEqual(errors, [])
  })
  await page.goto(base + route)
  return page
}

async function copy(page, name) {
  await page.evaluate(() => (window.copied = ''))
  const share = page.locator('.share')
  if (name !== '复制链接') await share.locator('.share-more').click()
  await share.getByRole('button', { name, exact: true }).click()
  await page.waitForFunction(() => !!window.copied)
  return page.evaluate(() => window.copied)
}

test('角色与技能可直接分享，剪贴板不可用时展示可选中的完整文案', async (t) => {
  const page = await open(t, '#/roles/product')
  assert.equal(await copy(page, '复制链接'), release + '#/roles/product')
  assert.ok((await copy(page, '复制推荐文案')).includes(product.summary))
  await page.goto(base + '#/skill/archify')
  await page.locator('.story .share').waitFor()
  assert.equal(await copy(page, '复制链接'), release + '#/skill/archify')
  await page.evaluate(() => (window.blockCopy = true))
  await page.locator('.share-more').click()
  await page.getByRole('button', { name: '复制 GitHub Markdown' }).click()
  const textarea = page.locator('dialog[open] textarea')
  await textarea.waitFor()
  const value = await textarea.inputValue()
  assert.ok(value.includes(archify.displayName) && value.includes('](' + release + '#/skill/archify)'))
  assert.equal(await textarea.evaluate((el) => el.selectionEnd - el.selectionStart), value.length)
})

test('分享当前组合，链接、推荐文案和 Markdown 都使用线上地址与实际步骤', async (t) => {
  const page = await open(t, flow)
  await page.locator('.stage').first().locator('.choices button').last().click()
  await page.locator('.stage').nth(3).locator('.optional').click()
  assert.equal(await copy(page, '复制链接'), release + hash)
  const recommendation = await copy(page, '复制推荐文案')
  assert.ok(recommendation.includes(product.title) && recommendation.includes(release + hash))
  assert.ok(recommendation.includes(product.material) && recommendation.includes(product.result))
  const markdown = await copy(page, '复制 GitHub Markdown')
  assert.ok(markdown.startsWith('[' + product.title + '](' + release + hash + ')'))
  await page.locator('.share-more').click()
  await page.locator('.share-options').waitFor()
  assert.equal(await page.evaluate(() => document.documentElement.scrollWidth), 360)
  await page.keyboard.press('Escape')
  await page.locator('.share-options').waitFor({ state: 'hidden' })
})

test('预览不修改本机组合，调整后可安装、下载，返回详情后仍能主动保存', async (t) => {
  const page = await open(t, flow)
  const saved = JSON.stringify({ ids: initial })
  const read = () => page.evaluate((k) => localStorage.getItem(k), key)
  await page.evaluate(([k, value]) => localStorage.setItem(k, value), [key, saved])
  await page.goto(base + hash)
  await page.locator('.shared-preview').waitFor()
  assert.equal(await read(), saved)
  await page.locator('.stage').last().locator('.optional').click()
  const edited = [...shared]
  edited[4] = '-'
  const updatedHash = flow + '?steps=' + edited.join(',')
  assert.equal(await copy(page, '复制链接'), release + updatedHash)
  assert.equal(new URL(page.url()).hash, updatedHash)
  await page.locator('.bundle .ai-install').click()
  const prompt = await page.evaluate(() => window.copied)
  assert.ok(prompt.includes('/downloads/brainstorming.zip'))
  assert.doesNotMatch(prompt, /downloads\/(grilling|docx|webapp-testing)\.zip/)
  const [download] = await Promise.all([
    page.waitForEvent('download'),
    page.locator('.zip-action').click(),
  ])
  const entries = Object.keys(unzipSync(await readFile(await download.path())))
  const packages = entries
    .filter((path) => path.endsWith('/SKILL.md'))
    .map((path) => path.split('/')[2])
  assert.deepEqual(packages.sort(), edited.filter((id) => id !== '-').sort())
  await page.locator('.bundle ol a').first().click()
  await page.getByRole('link', { name: '返回流程推荐' }).click()
  await page.locator('.shared-preview').waitFor()
  assert.equal(new URL(page.url()).hash, updatedHash)
  assert.equal(await read(), saved)
  await page.getByRole('button', { name: '存为我的组合' }).click()
  await page.locator('.shared-preview').waitFor({ state: 'hidden' })
  assert.equal(new URL(page.url()).hash, flow)
  assert.deepEqual(
    JSON.parse(await read()).ids,
    edited.map((id) => (id === '-' ? '' : id)),
  )
  await page.reload()
  assert.equal(await copy(page, '复制链接'), release + updatedHash)
})

test('缺少步骤、跳过必选项、跨步骤混用和重复参数均不能进入安装或影响本机记录', async (t) => {
  const page = await open(t, flow)
  for (const invalid of [
    shared.slice(1).join(','),
    ['-', ...shared.slice(1)].join(','),
    [shared[1], ...shared.slice(1)].join(','),
    shared.join(',') + '&steps=' + initial.join(','),
  ]) {
    await page.goto(base + flow + '?steps=' + invalid)
    await page.locator('.shared-preview[role="alert"]').waitFor()
    assert.equal(await page.locator('.bundle').count(), 0)
    assert.equal(await page.evaluate((k) => localStorage.getItem(k), key), null)
    await page.getByRole('link', { name: '返回我的组合' }).click()
    await page.locator('.bundle').waitFor()
  }
})

test('README 推荐包、校验清单、流程图和在线预览选项一致', async (t) => {
  const readme = await readFile('README.md', 'utf8')
  const manifest = await readFile('dist/downloads/sets/SHA256SUMS.txt', 'utf8')
  const rows = readme.split('\n').filter((row) => row.includes('/downloads/sets/ai-skills-'))
  const page = await open(t, '#/flows/product')
  assert.equal(rows.length, 5)
  for (const row of rows) {
    const route = row.match(/(#\/flows\/[a-z]+\?steps=[a-z0-9,-]+)/)[1]
    const path = row.match(/\/ai-skills\/(downloads\/sets\/ai-skills-[a-z]+.zip)/)[1]
    const filename = path.split('/').at(-1)
    const bytes = await readFile('dist/' + path)
    const digest = createHash('sha256').update(bytes).digest('hex')
    assert.ok(manifest.includes(digest + '  ' + filename))
    const zip = unzipSync(bytes)
    const guide = new TextDecoder().decode(zip[filename.slice(0, -4) + '/流程指南.md'])
    assert.ok(guide.includes(release + route))
    assert.ok(guide.includes('```mermaid\nflowchart TD'))
    await page.goto(base + route)
    await page.locator('.shared-preview strong').waitFor()
    const [file] = await Promise.all([
      page.waitForEvent('download'),
      page.locator('.zip-action').click(),
    ])
    assert.equal(file.suggestedFilename(), filename)
    const interactive = unzipSync(await readFile(await file.path()))
    assert.deepEqual(interactive, zip)
  }
})

test('技能搭配图包含当前替换项和可选项，直达对应的预览', async (t) => {
  const page = await open(t, '#/skill/story-short-write')
  for (const [id, route] of [
    ['story-short-write', '#/flows/novel?steps=story-short-write,story-review,-,-'],
    [
      'systematic-debugging',
      '#/flows/developer?steps=grilling,test-driven-development,systematic-debugging,webapp-testing,-',
    ],
  ]) {
    await page.goto(base + '#/skill/' + id)
    const map = page.locator('.combination-map')
    const target = map.locator('.btn')
    await target.waitFor()
    assert.equal(await map.locator('.here').count(), 1)
    assert.equal(await target.getAttribute('href'), route)
    await target.click()
    await page.locator('.shared-preview strong').waitFor()
    assert.equal(await page.locator('.bundle ol a[href="#/skill/' + id + '"]').count(), 1)
  }
})
