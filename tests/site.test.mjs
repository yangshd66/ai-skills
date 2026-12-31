import assert from 'node:assert/strict'
import { createHash } from 'node:crypto'
import { readFile } from 'node:fs/promises'
import { after, before, test } from 'node:test'
import { chromium } from 'playwright-core'
import { preview } from 'vite'
import downloads from '../src/downloads.json' with { type: 'json' }
import popularity from '../src/popularity.json' with { type: 'json' }
import douyin from '../src/douyin.json' with { type: 'json' }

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

async function openSite(t, options = {}) {
  const page = await browser.newPage({ ...options, serviceWorkers: 'block' })
  page.setDefaultTimeout(5000)
  const errors = []
  // A regression in preview mode must never submit votes or visits to the live service.
  await page.context().route('**/*', (route) => {
    const url = new URL(route.request().url())
    if (url.origin === new URL(base).origin || url.protocol === 'data:') return route.continue()
    errors.push('Unexpected external request: ' + url.origin)
    return route.abort()
  })
  page.on('pageerror', (error) => errors.push(error.message))
  page.on('response', (response) => {
    if (response.status() >= 400) errors.push(response.url())
  })
  t.after(async () => {
    await page.close()
    assert.deepEqual(errors, [])
  })
  await page.goto(base)
  await page.getByRole('region', { name: '技能列表' }).waitFor()
  return page
}

const button = (parent, name) => parent.getByRole('button', { name, exact: true })
const link = (parent, name) => parent.getByRole('link', { name, exact: true })
const skillLink = (page, id) => page.locator('.results h2 a[href="#/skill/' + id + '"]')
const ids = (page) =>
  page.locator('.results h2 a').evaluateAll((links) => links.map((a) => a.hash.split('/').pop()))

test('场景推荐、细分任务、组合搜索与列表排序', async (t) => {
  const page = await openSite(t)
  const all = await ids(page)
  assert.deepEqual([...all].sort(), Object.keys(downloads).sort())
  await button(page, '推荐规则').click()
  await page.getByRole('dialog', { name: '数据与收录说明' }).waitFor()
  await button(page, '关闭说明').click()
  for (const category of ['代码研发', '画图设计', '办公效率', '文案营销', '拍漫剧', '写小说']) {
    await button(page, category).click()
    assert.ok(await page.locator('.results .pick[title]').count(), category + ' 应显示推荐依据')
    const task =
      category === '拍漫剧'
        ? ['分镜设计', 'short-drama-storyboard', 'novel-storyboard']
        : category === '写小说'
          ? ['人物设定', 'character-sim-skill', 'novel-characters']
          : null
    if (task) {
      await button(page, task[0]).click()
      assert.deepEqual((await ids(page)).sort(), task.slice(1).sort())
    }
  }
  await page.getByRole('textbox').fill('VERCEL-LABS React 性能')
  await button(page, '清除筛选').click()
  assert.deepEqual(await ids(page), all)
  await page.getByRole('textbox').fill('VERCEL-LABS React 性能')
  assert.deepEqual(await ids(page), ['vercel-react-best-practices'])
  await button(page, '清空搜索').click()
  await button(page, '列表视图').click()
  await page.locator('.results.rows').waitFor()
  await page.getByRole('combobox', { name: '排序方式' }).selectOption('最近更新')
  const dates = await page.locator('.results time').allTextContents()
  assert.equal(dates.length, all.length)
  assert.deepEqual(dates, dates.toSorted().reverse())
})

test('详情返回时保留细分任务，收藏刷新后可查且可从详情取消', async (t) => {
  const page = await openSite(t)
  await button(page, '写小说').click()
  await button(page, '大纲规划').click()
  await button(page, '收藏 长篇大纲与连载').click()
  await skillLink(page, 'story-long-write').click()
  await link(page, '返回技能库').click()
  await skillLink(page, 'story-long-write').waitFor()
  assert.equal(await button(page, '大纲规划').getAttribute('aria-pressed'), 'true')
  await page.reload()
  await link(page, '我的收藏').click()
  await page.getByRole('heading', { level: 1, name: /我的收藏/ }).waitFor()
  assert.deepEqual(await ids(page), ['story-long-write'])
  await skillLink(page, 'story-long-write').click()
  await button(page.locator('.story'), '取消收藏 长篇大纲与连载').click()
  await link(page, '返回我的收藏').click()
  await page.getByRole('heading', { name: '还没有收藏技能' }).waitFor()
})

test('本机预览的点赞和浏览记录可跨刷新排序，取消点赞同步回榜单', async (t) => {
  const page = await openSite(t)
  await button(page, '点赞 角色对话推演').click()
  await skillLink(page, 'story-review').click()
  await link(page, '返回技能库').click()
  await link(page, '人气排行').click()
  await page.getByRole('heading', { level: 1, name: /人气排行/ }).waitFor()
  await page.reload()
  await page.locator('.results.rows').waitFor()
  assert.equal((await ids(page))[0], 'character-sim-skill')
  assert.equal(await page.locator('.results .position').first().innerText(), '01')
  assert.equal(await page.locator('.results .position').nth(1).innerText(), '—')
  const liked = button(page, '取消点赞 角色对话推演')
  assert.equal(await liked.getAttribute('aria-pressed'), 'true')
  assert.equal((await liked.innerText()).trim(), '1')
  await button(page, '浏览最多').click()
  assert.equal((await ids(page))[0], 'story-review')
  await button(page, '安装最多').click()
  const installs = (await ids(page)).map((id) => popularity[id]?.installs ?? -1)
  assert.deepEqual(
    installs,
    installs.toSorted((a, b) => b - a),
  )
  await button(page, '点赞最多').click()
  await skillLink(page, 'character-sim-skill').click()
  await button(page.locator('.story'), '取消点赞 角色对话推演').click()
  await link(page, '返回人气排行').click()
  await button(page, '点赞 角色对话推演').waitFor()
  assert.equal(await page.locator('.results .vote[aria-pressed=true]').count(), 0)
  assert.equal(await page.locator('.results .position').first().innerText(), '—')
  await page.reload()
  assert.equal(await button(page, '点赞 角色对话推演').getAttribute('aria-pressed'), 'false')
})

async function download(page, name, filename) {
  const [file] = await Promise.all([
    page.waitForEvent('download'),
    page.getByRole('link', { name }).click(),
  ])
  assert.equal(file.suggestedFilename(), filename)
  return readFile(await file.path())
}

test('阅读 Archify 实操表格，核对下载教程原文、安装目录和 ZIP 校验值', async (t) => {
  const page = await openSite(t)
  await page.locator('.covers a[href="#/skill/archify"]').click()
  await page.getByRole('heading', { name: '实操教程' }).waitFor()
  assert.ok(await page.locator('.markdown table tbody tr').count())
  assert.ok(await page.locator('.step').count())
  const guide = await download(page, /下载教程 MD/, 'archify-guide.md')
  assert.deepEqual(guide, await readFile(new URL('../guides/archify.md', import.meta.url)))
  const path = page.locator('.installer .snippet')
  assert.equal(await path.innerText(), 'archify/SKILL.md')
  assert.equal(await page.locator('.installer .client, .installer select').count(), 0)
  const content = await download(page, /下载 ZIP/, 'archify.zip')
  assert.equal(createHash('sha256').update(content).digest('hex'), downloads.archify.sha256)
  await link(page, '安装指南').click()
  await page.getByRole('heading', { name: '安装指南', level: 1 }).waitFor()
  assert.doesNotMatch(
    await page.locator('.guide .story').innerText(),
    /Codex|Claude Code|\.(?:agents|claude)\/skills\//,
  )
  assert.equal(await page.locator('.guide .installer .snippet').innerText(), 'frontend-design/SKILL.md')
})

test('文件预览校验后可只读浏览 SKILL.md、脚本和许可', async (t) => {
  const page = await openSite(t)
  await skillLink(page, 'brainstorming').click()
  await button(page, '查看文件').click()
  const dialog = page.getByRole('dialog')
  const pre = dialog.locator('pre')
  await pre.waitFor()
  assert.match(await pre.innerText(), /name: brainstorming/)
  await button(dialog, 'scripts/start-server.sh').click()
  assert.match(await pre.innerText(), /^#!/)
  await button(dialog, 'upstream/LICENSE').click()
  assert.match(await pre.innerText(), /MIT License/)
  await page.keyboard.press('Escape')
  assert.equal(await dialog.isVisible(), false)
})

test('移动端首页、排行、含表格的教程和安装指南不产生页面级横向溢出', async (t) => {
  const page = await openSite(t, {
    viewport: { width: 375, height: 812 },
    isMobile: true,
    hasTouch: true,
  })
  for (const [hash, name] of [
    ['#/', /全部技能/],
    ['#/douyin', /抖音选品/],
    ['#/new', /本期上新/],
    ['#/ranking', /人气排行/],
    ['#/skill/archify', /架构图与流程图/],
    ['#/skill/vercel-react-best-practices', /React 性能优化/],
    ['#/guide', /安装指南/],
  ]) {
    await page.goto(base + hash)
    await page.getByRole('heading', { level: 1, name }).waitFor()
    if (hash.startsWith('#/skill/')) await page.locator('.markdown').waitFor()
    await page.evaluate(() => document.fonts.ready)
    assert.equal(await page.evaluate(() => document.documentElement.scrollWidth), 375, hash)
  }
})

test('本期上新按技能目录更新日排序，来源清单和分类筛选对应同一批技能', async (t) => {
  const page = await openSite(t)
  const edition = JSON.parse(await readFile(new URL('../src/latest.json', import.meta.url), 'utf8'))
  const source = 'docs/' + edition.published + '.md'
  const evidence = await readFile(new URL('../' + source, import.meta.url), 'utf8')
  await link(page, '本期上新').click()
  await page.getByRole('heading', { level: 1, name: /本期上新/ }).waitFor()
  assert.deepEqual((await ids(page)).sort(), edition.ids.toSorted())
  const dates = await page.locator('.card time').allTextContents()
  assert.equal(dates.length, edition.ids.length)
  assert.deepEqual(dates, dates.toSorted().reverse())
  assert.ok((await link(page, '选品依据与提交记录').getAttribute('href')).endsWith(source))
  const entries = await Promise.all(
    edition.ids.map(async (id) =>
      JSON.parse(await readFile(new URL('../catalog/' + id + '.json', import.meta.url), 'utf8')),
    ),
  )
  for (const item of entries) {
    assert.ok(evidence.includes('#/skill/' + item.id + ')'), item.id)
    assert.ok(
      evidence.includes(
        'https://github.com/' + item.repo + '/tree/' + item.ref + '/' + item.path + ')',
      ),
      item.id,
    )
    assert.ok(
      evidence.includes('[' + item.updated + '](https://github.com/' + item.repo + '/commit/'),
      item.id,
    )
  }
  const item = entries[0]
  await button(page, item.category).click()
  await button(page, item.subcategory).click()
  const expected = entries
    .filter((s) => s.category === item.category && s.subcategory === item.subcategory)
    .map((s) => s.id)
    .sort()
  assert.deepEqual((await ids(page)).sort(), expected)
  await skillLink(page, item.id).click()
  await link(page, '返回本期上新').click()
  await page.getByRole('heading', { level: 1, name: /本期上新/ }).waitFor()
  assert.deepEqual((await ids(page)).sort(), expected)
  await link(page, '技能库').click()
  await page.getByRole('heading', { level: 1, name: /全部技能/ }).waitFor()
  assert.equal((await ids(page)).length, Object.keys(downloads).length)
})

test('抖音选品按项目与视频去重，保留作者来源、发布窗口与可用的入口', async (t) => {
  const page = await openSite(t)
  const all = douyin.groups.flatMap((g) => g.ids)
  const urls = new Set()
  const files = new Set()
  const note = await readFile(new URL('../docs/douyin-2026-12.md', import.meta.url), 'utf8')
  assert.equal(all.length, new Set(all).size)
  for (const g of douyin.groups) {
    assert.equal(new Set(g.videos).size, g.videos.length)
    for (const id of g.ids) {
      const item = JSON.parse(
        await readFile(new URL('../catalog/' + id + '.json', import.meta.url), 'utf8'),
      )
      assert.equal(g.repo, item.repo)
      assert.ok(!files.has(item.repo + '/' + item.path))
      files.add(item.repo + '/' + item.path)
      assert.ok(note.includes('#/skill/' + id + ')'))
    }
    for (const key of g.videos) {
      assert.match(key, /^\d{19}$/)
      const { date } = douyin.videos[key]
      assert.ok(date >= douyin.from && date <= douyin.through)
      assert.ok(note.includes('https://www.douyin.com/video/' + key))
      urls.add(key)
    }
  }
  assert.deepEqual(urls, new Set(Object.keys(douyin.videos)))
  await page.locator('a.spot-new').click()
  await page.getByRole('heading', { level: 1, name: /抖音选品/ }).waitFor()
  assert.deepEqual((await ids(page)).sort(), all.toSorted())
  await button(page, '写小说').click()
  await button(page, '选题与拆书').click()
  assert.deepEqual((await ids(page)).sort(), ['story-long-analyze', 'story-long-scan'])
  await skillLink(page, 'story-long-scan').click()
  const evidence = page.locator('.evidence a')
  await evidence.first().waitFor()
  assert.equal(await evidence.count(), 2)
  assert.match(await evidence.first().getAttribute('href'), /douyin\.com\/video\/7691603053538990571$/)
  await link(page, '返回抖音选品').click()
  await skillLink(page, 'story-long-scan').waitFor()
  assert.equal(await button(page, '选题与拆书').getAttribute('aria-pressed'), 'true')
  await button(page, '全部技能').click()
  await page.getByRole('textbox').fill('grill-me')
  assert.deepEqual(await ids(page), ['grilling'])
})

test('多目录套装默认预览总控，并可查看十个独立引擎及许可', async (t) => {
  const page = await openSite(t)
  await skillLink(page, 'short-drama-director').click()
  await button(page, '查看文件').click()
  const modal = page.getByRole('dialog')
  const preview = modal.locator('pre')
  await preview.waitFor()
  assert.match(await preview.innerText(), /name: short-drama-director/)
  assert.equal(
    await modal
      .locator('.files button')
      .filter({ hasText: /^sd-[a-z]+-engine\/SKILL\.md$/ })
      .count(),
    10,
  )
  await button(modal, 'LICENSE').click()
  assert.match(await preview.innerText(), /MIT License/)
})

test('卡片同时显示仓库 Star 和技能安装量，分色、HOT 与并列名次依据各自的数据', async (t) => {
  const page = await openSite(t)
  const cards = await page.locator('.card').evaluateAll((nodes) =>
    nodes.map((card) => ({
      id: card.querySelector('h2 a').hash.split('/').pop(),
      tier: card.querySelector('a.stars').classList[1],
      url: card.querySelector('a.stars').href,
      title: card.querySelector('a.stars').title,
      category: card.querySelector('.traits span').textContent,
      hot: !!card.querySelector('.hot'),
      installs: card.querySelector('.metric').textContent,
    })),
  )
  const expected = new Set()
  for (const group of Map.groupBy(cards, (c) => c.category).values()) {
    const top = group
      .filter((c) => popularity[c.id].installs >= 10000)
      .sort((a, b) => popularity[b.id].installs - popularity[a.id].installs)
      .slice(0, 2)
    top.forEach((c) => expected.add(c.id))
  }
  for (const card of cards) {
    const { stars, starsDate } = popularity[card.id]
    assert.equal(card.tier, stars >= 100000 ? 'gold' : stars >= 10000 ? 'jade' : 'slate')
    assert.ok(card.title.includes(stars.toLocaleString('zh-CN')) && card.title.includes(starsDate))
    assert.ok(card.url.startsWith('https://github.com/'))
    assert.equal(card.hot, expected.has(card.id))
    assert.match(card.installs, /安装/)
  }
  await page.getByRole('combobox', { name: '排序方式' }).selectOption('Star 最多')
  const sorted = (await ids(page)).map((id) => popularity[id].stars)
  assert.deepEqual(
    sorted,
    sorted.toSorted((a, b) => b - a),
  )
  await link(page, '人气排行').click()
  await button(page, 'Star 最多').click()
  assert.deepEqual(
    (await ids(page)).map((id) => popularity[id].stars),
    sorted,
  )
  const order = [...new Set(sorted)]
  const ranks = (await page.locator('.position').allTextContents()).map(Number)
  assert.deepEqual(
    ranks,
    sorted.map((n) => order.indexOf(n) + 1),
  )
  assert.equal(await page.locator('.rows .stars').count(), cards.length)
})

test('分类和搜索均可进入流程，流程中搜索能返回技能库并保留关键词', async (t) => {
  const page = await openSite(t)
  await button(page, '写小说').click()
  await page.locator('a.flow-shortcut[href="#/flows/novel"]').click()
  await page.locator('.flows h1').waitFor()
  const box = page.getByRole('textbox')
  await box.fill('机械专业')
  const matched = page.locator('a.flow-shortcut[href="#/flows/mechanical"]')
  await matched.waitFor()
  assert.equal(await box.inputValue(), '机械专业')
  await matched.click()
  await page.getByRole('heading', { name: /机械专业课程设计/ }).waitFor()
  await page.locator('.stage-links a').first().click()
  await page.locator('.reading').waitFor()
  await box.fill('Archify')
  await skillLink(page, 'archify').waitFor()
  assert.equal(await box.inputValue(), 'Archify')
})
