// Build deterministic skill archives. Never execute upstream files.
import assert from 'node:assert/strict'
import { createHash } from 'node:crypto'
import { execFileSync } from 'node:child_process'
import { existsSync, mkdirSync, readFileSync, readdirSync, renameSync, writeFileSync } from 'node:fs'
import { unzipSync, zipSync, strToU8, strFromU8 } from 'fflate'
import { selections, selectiveArchive } from './selective.mjs'
import { parse } from 'yaml'

const pack = process.argv[2] === 'pack'
const dir = 'public/downloads'
const manifest = 'src/downloads.json'
const index = {}
const sources = new Map()
const readJson = (path) => JSON.parse(readFileSync(path, 'utf8'))
const stages = readJson('src/stages.json')
const latest = readJson('src/latest.json')
const outcomes = readJson('src/outcomes.json')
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
  const diagram = outcomes[s.id]
  assert(
    Array.isArray(diagram) && diagram.length === 4 && diagram.every(content),
    s.id + ' 需要填写流程图的输入、动作、产出和示例',
  )
  assert(
    (safe(s.path) || (s.path === '.' && s.repo === 'Vincentwei1021/video-shotcraft')) &&
      safe(s.licensePath),
  )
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

const suiteFiles =
  /^(?:sd-[a-z]+-engine\/.+|short-drama-director\/.+|run_all_checks\.py|run_stage\.py|WIKI_INDEX\.md|README\.md|LICENSE)$/
function included(s, path) {
  if (s.id === 'short-drama-director') return suiteFiles.test(path)
  if (s.path === '.') return selections[s.repo].test(path)
  return path.startsWith(s.path + '/')
}
async function upstream(s) {
  const prefix = s.repo.split('/')[1] + '-' + s.ref + '/'
  if (!sources.has(prefix)) {
    const cache = '.cache/' + s.ref + '.zip'
    mkdirSync('.cache', { recursive: true })
    const partial = Object.hasOwn(selections, s.repo)
    if (!partial && !existsSync(cache)) {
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
    const bytes = partial ? await selectiveArchive(s) : readFileSync(cache)
    // Select only reviewed directories and their supporting licenses before inflating.
    const selected = records.filter((item) => item.repo === s.repo && item.ref === s.ref)
    const support = new Set(selected.map((item) => item.licensePath))
    if (s.repo === 'frankchu91/elemental-agent-skills') support.add('tools/elemental.py')
    if (s.repo === 'anthropics/skills') support.add('THIRD_PARTY_NOTICES.md')
    if (s.repo === 'tt-a1i/archify') for (const path of ['NOTICE', 'LICENSE-MIT']) support.add(path)
    if (s.repo === 'eternityspring/shuohao-skills') support.add('NOTICE')
    let total = 0
    const files = unzipSync(bytes, {
      filter: (file) => {
        if (file.name.endsWith('/')) return false
        const path = file.name.slice(prefix.length)
        if (!support.has(path) && !selected.some((item) => included(item, path))) return false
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

async function archive(s) {
  const files = await upstream(s)
  const entries = {}
  const add = (name, data) => {
    assert(data && !Object.hasOwn(entries, name), s.id + ' 文件缺失或重复 ' + name)
    const mode = /\.sh$/.test(name) ? 0o100755 : 0o100644
    entries[name] = [data, { os: 3, attrs: mode * 65536 }]
  }
  for (const path of Object.keys(files).sort()) {
    if (!included(s, path)) continue
    // Match upstream scripts/install.sh without running it. The raw file is a repo-only wrapper.
    if (s.id === 'project-goals' && path === s.path + '/scripts/elemental.py')
      add('scripts/elemental.py', files['tools/elemental.py'])
    else if (s.id === 'short-drama-director' || s.path === '.') add(path, files[path])
    else add(path.slice(s.path.length + 1), files[path])
  }
  if (s.repo === 'eternityspring/shuohao-skills') add('upstream/NOTICE', files.NOTICE)
  if (s.id === 'archify-pr')
    for (const name of ['NOTICE', 'LICENSE-MIT']) add('upstream/' + name, files[name])
  if (!included(s, s.licensePath)) add('upstream/' + s.licensePath, files[s.licensePath])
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
  const dir = s.path === '.' ? '' : '/' + s.path
  return `https://github.com/${s.repo}/tree/${s.ref}${dir}\n${s.license} · https://github.com/${s.repo}/blob/${s.ref}/${s.licensePath}\n`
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
  const suite = s.id === 'short-drama-director'
  if (suite) {
    for (const file of ['WIKI_INDEX.md', 'README.md', 'LICENSE', 'run_stage.py', 'run_all_checks.py'])
      read(file)
    assert.equal(names.filter((n) => /\/sd-[a-z]+-engine\/SKILL\.md$/.test(n)).length, 10)
  }
  if (s.id === 'video-shotcraft') {
    read('references/shots/ATTRIBUTION.md')
    assert(
      names.every(
        (n) =>
          n.endsWith('.md') ||
          n.endsWith('/LICENSE') ||
          n.endsWith('/agents/openai.yaml') ||
          n.endsWith('/upstream/SOURCE.txt'),
      ),
    )
  }
  if (s.repo === 'eternityspring/shuohao-skills') read('upstream/NOTICE')
  if (s.id === 'archify-pr') {
    read('upstream/NOTICE')
    read('upstream/LICENSE-MIT')
    read('bin/archify-pr.mjs')
    assert.equal(records.find((r) => r.id === 'archify')?.ref, s.ref, '请一同核对 Archify 核心版本')
  }
  if (s.id === 'project-goals') {
    read('templates/GOALS.md')
    assert(read('scripts/elemental.py').includes('def check_goals('))
  }
  const header = read(suite ? s.path + '/SKILL.md' : 'SKILL.md').match(/^---\r?\n([\s\S]+?)\r?\n---/)
  const meta = parse(header?.[1] || '', { maxAliasCount: 0 })
  assert.equal(meta?.name, s.id)
  assert(content(meta.description))
  assert.equal(read('upstream/SOURCE.txt'), sourceText(s))
  const license = read(
    s.path === '.' || suite
      ? s.licensePath
      : s.licensePath.startsWith(s.path + '/')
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
const directories = new Set()
assert.equal(Object.keys(outcomes).length, records.length, '请清理已下架的技能流程图')
for (const s of records) {
  const key = s.repo.toLowerCase() + '/' + s.path
  assert(!directories.has(key), s.id + ' 重复收录了上游技能目录 ' + key)
  directories.add(key)
}
assert(latest.ids.length && new Set(latest.ids).size === latest.ids.length, '上新清单为空或重复')
for (const id of latest.ids) {
  const item = records.find((s) => s.id === id)
  assert(
    item && item.updated >= latest.from && item.updated <= latest.published,
    id + ' 上新记录与目录不一致',
  )
}
const archives = new Map()
for (const file of readdirSync('src/flows').filter((f) => f.endsWith('.json'))) {
  const flow = readJson('src/flows/' + file)
  assert(file === flow.id + '.json' && /^[a-z][a-z0-9-]*$/.test(flow.id))
  assert(
    [
      flow.title,
      flow.summary,
      flow.prepare,
      flow.finish,
      flow.template,
      flow.material,
      flow.result,
    ].every(content),
  )
  assert(safe(flow.template) && !flow.template.includes('/') && flow.template !== '流程指南')
  assert(content(readFileSync('src/flows/' + flow.id + '-template.md', 'utf8')))
  assert(
    flow.steps.some((step) => !step.optional) && flow.warnings.length && flow.warnings.every(content),
  )
  const members = new Set()
  for (const step of flow.steps) {
    assert(
      content(step.title) &&
        content(step.output) &&
        typeof step.optional === 'boolean' &&
        step.choices.length,
    )
    for (const c of step.choices) {
      assert(
        records.some((s) => s.id === c.id),
        file + ' 引用了未收录的技能 ' + c.id,
      )
      assert(!members.has(c.id), file + ' 重复引用 ' + c.id)
      assert(c.id !== 'short-drama-director', '多目录套装不能按单个技能拼装')
      assert([c.when, c.handoff, c.prompt].every(content), file + ' 缺少交接说明或示例')
      members.add(c.id)
    }
  }
}
for (const s of records) {
  const path = dir + '/' + s.id + '.zip'
  const bytes = pack ? await archive(s) : readFileSync(path)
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
