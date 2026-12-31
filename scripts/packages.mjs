// Build deterministic, single-skill archives. Third-party files stay in memory, never executed.
import assert from 'node:assert/strict'
import { createHash } from 'node:crypto'
import { execFileSync } from 'node:child_process'
import { existsSync, mkdirSync, readFileSync, readdirSync, renameSync, writeFileSync } from 'node:fs'
import { unzipSync, zipSync, strToU8, strFromU8 } from 'fflate'
import { parse } from 'yaml'

const pack = process.argv[2] === 'pack'
const dir = 'public/downloads'
const manifest = 'src/downloads.json'
const index = {}
const sources = new Map()
const readJson = (path) => JSON.parse(readFileSync(path, 'utf8'))
const stages = readJson('src/stages.json')
const latest = readJson('src/latest.json')
const safe = (path) =>
  path
    .split('/')
    .every(
      (p) =>
        p &&
        !['.', '..', '__proto__', 'constructor', 'prototype'].includes(p) &&
        !/[\\:\x00-\x1f]/.test(p),
    )
const content = (v) => typeof v === 'string' && v.trim().length > 0

function validate(s, file) {
  assert(/^[a-z0-9]+(-[a-z0-9]+)*$/.test(s.id) && s.id.length <= 64 && file === s.id + '.json', file)
  assert(
    /^[\w-]+\/[\w.-]+$/.test(s.repo) && safe(s.repo) && /^[a-f0-9]{40}$/.test(s.ref),
    s.id + ' 来源或版本无效',
  )
  const guide = readFileSync('guides/' + s.id + '.md', 'utf8')
  assert(/^## +\S/m.test(guide), s.id + ' 缺少 Markdown 实操教程')
  assert(safe(s.path) && safe(s.licensePath))
  assert(['MIT', 'Apache-2.0'].includes(s.license), '请先核对许可并配置打包规则')
  assert(
    Object.hasOwn(stages, s.category) && stages[s.category].includes(s.subcategory),
    s.id + ' 细分任务未配置',
  )
  assert([s.displayName, s.subcategory, s.title, s.intro, s.summary, s.example].every(content))
  assert(new Date(s.updated).toISOString().slice(0, 10) === s.updated)
  for (const items of [s.requirements, s.maintenance, s.tags])
    assert(Array.isArray(items) && items.length && items.every(content))
  assert(s.steps.length && s.steps.every((step) => content(step.title) && content(step.body)))
}

function upstream(s) {
  const prefix = s.repo.split('/')[1] + '-' + s.ref + '/'
  if (!sources.has(prefix)) {
    const cache = '.cache/' + s.ref + '.zip'
    mkdirSync('.cache', { recursive: true })
    if (!existsSync(cache)) {
      execFileSync('curl', [
        '-fsSL',
        '--retry',
        '2',
        '--max-time',
        '120',
        '--max-filesize',
        '104857600',
        'https://codeload.github.com/' + s.repo + '/zip/' + s.ref,
        '-o',
        cache + '.tmp',
      ])
      renameSync(cache + '.tmp', cache)
    }
    const bytes = readFileSync(cache)
    // Select only reviewed directories and their supporting licenses before inflating.
    const selected = records.filter((item) => item.repo === s.repo && item.ref === s.ref)
    const support = new Set(selected.map((item) => item.licensePath))
    if (s.repo === 'anthropics/skills') support.add('THIRD_PARTY_NOTICES.md')
    let total = 0
    const files = unzipSync(bytes, {
      filter: (file) => {
        if (file.name.endsWith('/')) return false
        const path = file.name.slice(prefix.length)
        if (!support.has(path) && !selected.some((item) => path.startsWith(item.path + '/')))
          return false
        total += file.originalSize
        assert(
          total < 300_000_000 && file.name.startsWith(prefix) && safe(file.name),
          s.repo + ' 压缩包路径或大小异常 ' + file.name,
        )
        return true
      },
    })
    sources.set(
      prefix,
      Object.fromEntries(
        Object.entries(files).map(([name, data]) => [name.slice(prefix.length), data]),
      ),
    )
  }
  return sources.get(prefix)
}

function archive(s) {
  const files = upstream(s)
  const entries = {}
  const add = (name, data) => {
    assert(data && !Object.hasOwn(entries, name), s.id + ' 文件缺失或重复 ' + name)
    const mode = /\.sh$/.test(name) ? 0o100755 : 0o100644
    entries[name] = [data, { os: 3, attrs: mode * 65536 }]
  }
  for (const path of Object.keys(files).sort()) {
    if (path.startsWith(s.path + '/')) add(path.slice(s.path.length + 1), files[path])
  }
  if (!s.licensePath.startsWith(s.path + '/')) add('upstream/' + s.licensePath, files[s.licensePath])
  if (s.repo === 'vercel-labs/agent-skills') {
    for (const file of ['LICENSE', 'NOTICE.md', 'web-interface-guidelines-LICENSE']) {
      add('upstream/' + file, readFileSync('licenses/vercel-labs/' + file))
    }
  }
  if (['canvas-design', 'xlsx', 'pptx', 'docx', 'pdf'].includes(s.id))
    add('upstream/THIRD_PARTY_NOTICES.md', files['THIRD_PARTY_NOTICES.md'])
  if (['copy-editing', 'copywriting'].includes(s.id))
    add('upstream/Profound-LICENSE', readFileSync('licenses/Profound-LICENSE'))
  add('upstream/SOURCE.txt', strToU8(sourceText(s)))
  return zipSync({ [s.id]: entries }, { level: 9, mtime: new Date(2000, 0, 1) })
}

function sourceText(s) {
  return `https://github.com/${s.repo}/tree/${s.ref}/${s.path}\n${s.license} · https://github.com/${s.repo}/blob/${s.ref}/${s.licensePath}\n`
}

function inspect(s, bytes) {
  const files = unzipSync(bytes)
  const names = Object.keys(files).filter((name) => !name.endsWith('/'))
  assert(names.every((name) => safe(name) && name.startsWith(s.id + '/')))
  const read = (name) => {
    const data = files[s.id + '/' + name]
    assert(data?.length, s.id + ' 缺少 ' + name)
    return strFromU8(data)
  }
  const header = read('SKILL.md').match(/^---\r?\n([\s\S]+?)\r?\n---/)
  const meta = parse(header?.[1] || '', { maxAliasCount: 0 })
  assert.equal(meta?.name, s.id)
  assert(content(meta.description))
  assert.equal(read('upstream/SOURCE.txt'), sourceText(s))
  const license = read(
    s.licensePath.startsWith(s.path + '/')
      ? s.licensePath.slice(s.path.length + 1)
      : 'upstream/' + s.licensePath,
  )
  assert(license.includes(s.license === 'MIT' ? 'MIT' : 'Apache License'))
  return {
    size: bytes.length,
    files: names.length,
    sha256: createHash('sha256').update(bytes).digest('hex'),
  }
}

const records = readdirSync('catalog')
  .filter((f) => f.endsWith('.json'))
  .sort()
  .map((file) => {
    const s = readJson('catalog/' + file)
    validate(s, file)
    return s
  })
assert(latest.ids.length && new Set(latest.ids).size === latest.ids.length, '上新清单为空或重复')
for (const id of latest.ids) {
  const item = records.find((s) => s.id === id)
  assert(
    item && item.updated >= latest.from && item.updated <= latest.published,
    id + ' 上新记录与目录不一致',
  )
}
const archives = new Map()
for (const s of records) {
  const path = dir + '/' + s.id + '.zip'
  const bytes = pack ? archive(s) : readFileSync(path)
  index[s.id] = inspect(s, bytes)
  if (pack) archives.set(path, bytes)
}
assert(Object.keys(index).length)
if (pack) {
  mkdirSync(dir, { recursive: true })
  for (const [path, bytes] of archives) writeFileSync(path, bytes)
  writeFileSync(manifest, JSON.stringify(index, null, 2) + '\n')
}
assert.deepEqual(readJson(manifest), index, '元数据与下载包不匹配，请检查来源或重建')
assert.deepEqual(
  readdirSync(dir)
    .filter((f) => f.endsWith('.zip'))
    .sort(),
  Object.keys(index)
    .map((id) => id + '.zip')
    .sort(),
  '请清理已下架的 ZIP',
)
console.log(
  `${pack ? '已打包并核对' : '已核对'} ${Object.keys(index).length} 个技能的元数据、入口、来源、许可与 SHA-256。`,
)
