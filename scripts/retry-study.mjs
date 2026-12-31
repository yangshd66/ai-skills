// Offline decision exercise. All responses and output ZIPs stay in memory.
import assert from 'node:assert/strict'
import { createHash } from 'node:crypto'
import { readFileSync } from 'node:fs'
import { unzipSync, zipSync } from 'fflate'

const read = (path) => readFileSync(new URL('../' + path, import.meta.url))
const manifest = JSON.parse(read('src/downloads.json'))
const ids = ['grilling', 'domain-modeling']
const sources = ids.map((id) => read('public/downloads/' + id + '.zip'))
const hash = (data) => createHash('sha256').update(data).digest('hex')
const unpack = (data) => unzipSync(data, { filter: (file) => !file.name.endsWith('/') })
const expected = Object.create(null)
for (const [i, id] of ids.entries()) {
  const bytes = sources[i]
  assert.equal(bytes.length, manifest[id].size)
  assert.equal(hash(bytes), manifest[id].sha256)
  const files = unpack(bytes)
  assert.equal(Object.keys(files).length, manifest[id].files)
  assert.ok(files[id + '/SKILL.md'])
  Object.assign(expected, files)
}

// Flip one ZIP timestamp bit in a copy. The contents still unzip, but the ZIP is no longer pinned.
const altered = Buffer.from(sources[1])
altered[10] ^= 1
assert.equal(altered.length, sources[1].length)
assert.notEqual(hash(altered), manifest[ids[1]].sha256)
assert.deepEqual(unpack(altered), unpack(sources[1]))

const scenarios = [
  ['正常', [200, 200]],
  ['一次 503 后恢复', [503, 200]],
  ['持续 503', [503, 503]],
  ['持续校验失败', ['altered', 'altered']],
]
const policies = [
  ['不自动重试', () => false],
  ['任一失败重试', () => true],
  ['仅 503 重试', (reason) => reason === 503],
]

function simulate(responses, retry) {
  let attempts = 0
  let bytes = 0
  const payload = Object.create(null)
  for (const [i, id] of ids.entries()) {
    for (let attempt = 0; ; attempt++) {
      attempts++
      const status = i === 0 ? 200 : responses[attempt]
      const body = status === 503 ? null : status === 'altered' ? altered : sources[i]
      bytes += body?.length ?? 0
      if (body && body.length === manifest[id].size && hash(body) === manifest[id].sha256) {
        assert.equal(status, 200)
        Object.assign(payload, unpack(body))
        break
      }
      if (attempt === 1 || !retry(body ? 'checksum' : 503)) return { attempts, bytes, files: 0 }
    }
  }
  const output = unpack(zipSync(payload))
  assert.deepEqual(output, expected)
  return { attempts, bytes, files: Object.keys(output).length }
}

const totalFiles = Object.keys(expected).length
console.log('每个完整组合应含 ' + totalFiles + ' 个技能文件。请求数含首轮，字节数只统计 ZIP 响应体。')
for (const [name, retry] of policies) {
  const results = scenarios.map(([scenario, responses]) => ({
    scenario,
    ...simulate(responses, retry),
  }))
  console.log('\n' + name)
  for (const row of results) {
    console.log(row.scenario, '请求', row.attempts, '字节', row.bytes, '出包文件', row.files)
  }
  const complete = results.filter((r) => r.files === totalFiles).length
  const calls = results.reduce((n, r) => n + r.attempts, 0)
  const bytes = results.reduce((n, r) => n + r.bytes, 0)
  console.log('完整出包', complete, '总请求', calls, '总字节', bytes)
  assert.deepEqual(
    results.map((r) => r.files),
    [totalFiles, retry(503) ? totalFiles : 0, 0, 0],
  )
}
