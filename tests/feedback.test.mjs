import assert from 'node:assert/strict'
import { readFileSync, readdirSync } from 'node:fs'
import { DatabaseSync } from 'node:sqlite'
import { test } from 'node:test'
import worker from '../feedback/worker.js'

const schema = readFileSync(new URL('../feedback/0000_feedback.sql', import.meta.url), 'utf8')
const origin = 'https://yangshd66.github.io'
const alice = '0fdceb14-17ef-45a4-8e36-bc8500c60679'
const bob = 'a0ccbc04-0834-4b73-b633-f8db3c59d4ad'

// Use the Worker's real SQL against a fresh database, including atomic D1 batches.
function fixture(t) {
  const sqlite = new DatabaseSync(':memory:')
  t.after(() => sqlite.close())
  sqlite.exec(schema)
  const DB = {
    prepare(sql) {
      const statement = sqlite.prepare(sql)
      function bind(...values) {
        return { bind, all: () => ({ results: statement.all(...values) }) }
      }
      return bind()
    },
    batch(queries) {
      sqlite.exec('BEGIN')
      try {
        const results = queries.map((query) => query.all())
        sqlite.exec('COMMIT')
        return results
      } catch (error) {
        sqlite.exec('ROLLBACK')
        throw error
      }
    },
  }
  function request(method, body, headers = { Origin: origin }, path = '/v1/stats') {
    return worker.fetch(new Request('https://feedback.invalid' + path, { method, body, headers }), {
      DB,
    })
  }
  async function post(skill, visitor, action) {
    const response = await request('POST', JSON.stringify({ skill, visitor, action }))
    assert.equal(response.status, 200, skill + ' ' + action)
    return response.json()
  }
  async function totals() {
    const response = await request('GET')
    assert.equal(response.status, 200)
    assert.equal(response.headers.get('cache-control'), 'no-store')
    return response.json()
  }
  return { sqlite, request, post, totals }
}

test('点赞与取消均可重试，取消未点过的技能不会新增记录', async (t) => {
  const { post, totals } = fixture(t)
  const skill = 'archify'
  const zero = { skill, likes: 0, views: 0 }
  assert.deepEqual(await post(skill, alice, 'unlike'), zero)
  assert.deepEqual(await totals(), [])
  for (const action of ['like', 'like', 'unlike', 'unlike', 'like']) {
    const expected = { ...zero, likes: action === 'like' ? 1 : 0 }
    assert.deepEqual(await post(skill, alice, action), expected)
    assert.deepEqual(await totals(), [expected])
  }
})

test('多访客的赞可按技能汇总排序，返回值仅有技能名和计数', async (t) => {
  const { post, totals, sqlite } = fixture(t)
  await post('archify', alice, 'like')
  await post('story-review', alice, 'like')
  await post('story-review', alice, 'view')
  await post('story-review', bob, 'view')
  const winner = { skill: 'story-review', likes: 2, views: 2 }
  assert.deepEqual(await post('story-review', bob, 'like'), winner)
  const ranking = (await totals()).sort((a, b) => b.likes - a.likes)
  assert.deepEqual(ranking, [winner, { skill: 'archify', likes: 1, views: 0 }])
  assert.deepEqual(await post('story-review', alice, 'unlike'), { ...winner, likes: 1 })
  const devices = sqlite
    .prepare('SELECT device FROM skill_feedback')
    .all()
    .map((row) => row.device)
  assert.equal(new Set(devices).size, 3)
  for (const device of devices) assert.match(device, /^[0-9a-f]{64}$/)
})

test('同一访客同日浏览去重，按北京时间零点跨日，浏览与点赞相互独立', async (t) => {
  const { post } = fixture(t)
  let now = Date.parse('2026-12-31T23:59:59.999+08:00')
  t.mock.method(Date, 'now', () => now)
  const skill = 'story-long-write'
  const first = { skill, likes: 0, views: 1 }
  assert.deepEqual(await post(skill, alice, 'view'), first)
  await post(skill, alice, 'like')
  assert.deepEqual(await post(skill, alice, 'view'), { ...first, likes: 1 })
  now += 1
  const nextDay = { skill, likes: 1, views: 2 }
  assert.deepEqual(await post(skill, alice, 'view'), nextDay)
  assert.deepEqual(await post(skill, alice, 'view'), nextDay)
  assert.deepEqual(await post(skill, bob, 'view'), { ...nextDay, views: 3 })
  assert.deepEqual(await post('archify', alice, 'view'), { ...first, skill: 'archify' })
})

test('非站点来源不能写入，预检和读取响应不会向其他域授予浏览器权限', async (t) => {
  const { request, totals } = fixture(t)
  const body = JSON.stringify({ skill: 'archify', visitor: alice, action: 'like' })
  for (const headers of [{}, { Origin: 'null' }, { Origin: origin + '.example.org' }]) {
    const response = await request('POST', body, headers)
    assert.equal(response.status, 403)
    assert.deepEqual(await response.json(), { error: 'origin' })
  }
  for (const method of ['GET', 'OPTIONS']) {
    const response = await request(method, undefined, { Origin: 'https://other.invalid' })
    assert.equal(response.headers.get('access-control-allow-origin'), origin)
  }
  const options = await request('OPTIONS')
  assert.ok(options.ok)
  assert.match(options.headers.get('access-control-allow-methods'), /POST/)
  assert.deepEqual(await totals(), [])
})

test('无效参数、请求过大、错误类型及未知端点不会留下统计', async (t) => {
  const { request, totals } = fixture(t)
  const valid = { skill: 'archify', visitor: alice, action: 'like' }
  for (const payload of [
    'bad json',
    'null',
    '[]',
    '{}',
    ' '.repeat(321) + JSON.stringify(valid),
    JSON.stringify({ ...valid, skill: 'unknown-skill' }),
    JSON.stringify({ ...valid, visitor: alice.replace('-45a4-', '-15a4-') }),
    JSON.stringify({ ...valid, visitor: 123 }),
    JSON.stringify({ ...valid, action: 'vote' }),
  ]) {
    assert.equal((await request('POST', payload)).status, 400)
  }
  const body = JSON.stringify(valid)
  for (const headers of [{ 'Content-Type': 'application/json' }, { 'Content-Length': '321' }]) {
    assert.equal((await request('POST', body, { Origin: origin, ...headers })).status, 400)
  }
  assert.equal((await request('DELETE')).status, 405)
  assert.equal((await request('GET', undefined, {}, '/unknown')).status, 404)
  assert.deepEqual(await totals(), [])
})

test('数据库不可用时只返回通用错误，不回显请求或 SQL', async (t) => {
  const { request, sqlite } = fixture(t)
  sqlite.exec('DROP TABLE skill_feedback')
  const body = JSON.stringify({ skill: 'archify', visitor: alice, action: 'like' })
  for (const response of [await request('GET'), await request('POST', body)]) {
    assert.equal(response.status, 503)
    assert.deepEqual(await response.json(), { error: 'storage' })
  }
})

test('每个 catalog 条目都能通过服务端白名单并进入统计列表', async (t) => {
  const { post, totals } = fixture(t)
  const folder = new URL('../catalog/', import.meta.url)
  const ids = readdirSync(folder)
    .filter((f) => f.endsWith('.json'))
    .map((f) => JSON.parse(readFileSync(new URL(f, folder), 'utf8')).id)
  assert.ok(ids.length)
  for (const skill of ids) {
    assert.deepEqual(await post(skill, alice, 'like'), { skill, likes: 1, views: 0 })
  }
  assert.deepEqual((await totals()).map((row) => row.skill).sort(), ids.sort())
})
