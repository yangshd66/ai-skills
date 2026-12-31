import assert from 'node:assert/strict'
import { createHash } from 'node:crypto'
import { readFile } from 'node:fs/promises'
import { after, before, test } from 'node:test'
import { chromium } from 'playwright-core'
import { preview } from 'vite'
import downloads from '../src/downloads.json' with { type: 'json' }

let server, browser
before(async () => {
  server = await preview({ base: '/ai-skills/', preview: { host: '127.0.0.1', port: 0 } })
  browser = await chromium.launch({ channel: 'chrome', headless: true })
})
after(async () => {
  await browser?.close()
  await server?.close()
})

async function openSite(t, options = {}) {
  const page = await browser.newPage(options)
  page.setDefaultTimeout(5000)
  const errors = []
  page.on('pageerror', (error) => errors.push(error.message))
  page.on('response', (response) => {
    if (response.status() >= 400) errors.push(response.url())
  })
  t.after(async () => {
    await page.close()
    assert.deepEqual(errors, [])
  })
  await page.goto(server.resolvedUrls.local[0])
  await page.getByRole('region', { name: '技能列表' }).waitFor()
  return page
}

test('精选切换、组合搜索、分类、清空和排序', async (t) => {
  const page = await openSite(t)
  const titles = page.locator('.results h2')
  const all = await titles.allTextContents()
  assert.equal(all.length, Object.keys(downloads).length)
  const featured = page.locator('.hero h1')
  const initial = await featured.innerText()
  await page.getByRole('button', { name: '下一个精选技能' }).click()
  assert.notEqual(await featured.innerText(), initial)

  await page.getByRole('textbox').fill('VERCEL-LABS React-Best-Practices')
  await page.getByRole('button', { name: '开发工具' }).click()
  assert.deepEqual(await titles.allTextContents(), ['React Best Practices'])
  await page.getByRole('button', { name: '测试质量' }).click()
  await page.getByRole('button', { name: '清除筛选' }).click()
  assert.deepEqual(await titles.allTextContents(), all)
  await page.getByRole('button', { name: '列表视图' }).click()
  await page.locator('.results.rows').waitFor()
  const sort = page.getByRole('combobox')
  await sort.selectOption('名称排序')
  assert.deepEqual(
    await titles.allTextContents(),
    all.toSorted((a, b) => a.localeCompare(b, 'en')),
  )
  await sort.selectOption('最近更新')
  const dates = await page.locator('.results .extra').allTextContents()
  assert.equal(dates.length, all.length)
  assert.deepEqual(dates, dates.toSorted().reverse())
})

test('收藏刷新后可查，详情页取消收藏后返回空列表', async (t) => {
  const page = await openSite(t)
  await page.getByRole('button', { name: '收藏 Brainstorming' }).click()
  await page.reload()
  await page.getByRole('link', { name: '我的收藏' }).click()
  await page.getByRole('heading', { name: '我的收藏 1' }).waitFor()
  await page.getByRole('link', { name: 'Brainstorming', exact: true }).click()
  await page.locator('.story').getByRole('button', { name: '取消收藏 Brainstorming' }).click()
  await page.getByRole('link', { name: '返回我的收藏' }).click()
  await page.getByRole('heading', { name: '还没有收藏技能' }).waitFor()
})

test('阅读讲解、切换安装目录并校验实际下载的 ZIP', async (t) => {
  const page = await openSite(t)
  await page.getByRole('link', { name: '查看详情' }).click()
  await page.getByRole('heading', { name: '设计思路' }).waitFor()
  assert.ok(await page.locator('.step').count())
  const path = page.getByTitle('复制入口路径')
  assert.equal(await path.innerText(), '.agents/skills/frontend-design/SKILL.md')
  await page.getByRole('button', { name: 'Claude Code' }).click()
  assert.equal(await path.innerText(), '.claude/skills/frontend-design/SKILL.md')
  const [zip] = await Promise.all([
    page.waitForEvent('download'),
    page.getByRole('link', { name: /下载 ZIP/ }).click(),
  ])
  assert.equal(zip.suggestedFilename(), 'frontend-design.zip')
  const content = await readFile(await zip.path())
  assert.equal(createHash('sha256').update(content).digest('hex'), downloads['frontend-design'].sha256)
  await page.getByRole('link', { name: '安装指南' }).click()
  await page.getByRole('heading', { name: '安装指南' }).waitFor()
})

test('移动端首页、详情、安装指南无横向溢出', async (t) => {
  const page = await openSite(t, {
    viewport: { width: 375, height: 812 },
    isMobile: true,
    hasTouch: true,
  })
  const routes = [
    ['#/', 'Frontend Design'],
    ['#/skill/vercel-react-best-practices', 'React Best Practices'],
    ['#/guide', '安装指南'],
  ]
  for (const [hash, name] of routes) {
    await page.goto(server.resolvedUrls.local[0] + hash)
    await page.getByRole('heading', { level: 1, name }).waitFor()
    await page.evaluate(() => document.fonts.ready)
    assert.equal(await page.evaluate(() => document.documentElement.scrollWidth), 375, hash)
  }
})

test('完整性检查后可只读浏览 SKILL.md、脚本和许可', async (t) => {
  const page = await openSite(t)
  await page.getByRole('link', { name: 'Brainstorming', exact: true }).click()
  await page.getByRole('button', { name: '查看文件' }).click()
  const dialog = page.getByRole('dialog')
  const pre = dialog.locator('pre')
  await pre.waitFor()
  assert.match(await pre.innerText(), /name: brainstorming/)
  await dialog.getByRole('button', { name: 'scripts/start-server.sh' }).click()
  assert.match(await pre.innerText(), /^#!/)
  await dialog.getByRole('button', { name: 'upstream\/LICENSE' }).click()
  assert.match(await pre.innerText(), /MIT License/)
  await page.keyboard.press('Escape')
  assert.equal(await dialog.isVisible(), false)
})
