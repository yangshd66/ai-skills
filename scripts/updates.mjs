import { execFile } from 'node:child_process'
import { readdirSync, readFileSync } from 'node:fs'
import http from 'node:http'
import { promisify } from 'node:util'

const run = promisify(execFile)
const catalog = new URL('../catalog/', import.meta.url)
const shaPattern = /^[a-f0-9]{40}$/
let useCLI = true

// Prefer an authenticated GitHub CLI. Without it, public repositories work anonymously.
async function github(endpoint) {
  if (useCLI) {
    try {
      const { stdout } = await run(
        'gh',
        ['api', '--hostname', 'github.com', '--method', 'GET', endpoint],
        {
          timeout: 30_000,
          maxBuffer: 32 * 1024 * 1024,
        },
      )
      return JSON.parse(stdout)
    } catch (error) {
      if (error.code !== 'ENOENT' && error.code !== 4) throw error
      useCLI = false
      http.setGlobalProxyFromEnv?.()
    }
  }
  const response = await fetch(`https://api.github.com/${endpoint}`, {
    headers: { 'User-Agent': 'ai-skills-update-check' },
    signal: AbortSignal.timeout(30_000),
  })
  if (!response.ok) {
    const hint =
      response.headers.get('x-ratelimit-remaining') === '0'
        ? '，匿名额度已用完，可登录 GitHub CLI 后再试'
        : ''
    throw new Error(`GitHub HTTP ${response.status}${hint}`)
  }
  return response.json()
}

// Compare tree hashes, so an unrelated commit won't trigger a skill update.
async function readTree(repo, ref) {
  const data = await github(`repos/${repo}/git/trees/${ref}?recursive=1`)
  if (data.truncated) throw new Error(`${ref} 的目录树被 GitHub 截断，无法完整比对`)
  return new Map(data.tree.map((entry) => [entry.path, entry]))
}

function changes(skill, before, after) {
  const result = []
  const paths = [
    [skill.path, 'tree', '技能目录'],
    [skill.licensePath, 'blob', '许可文件'],
  ]
  if (['canvas-design', 'xlsx', 'pptx', 'docx', 'pdf'].includes(skill.id))
    paths.push(['THIRD_PARTY_NOTICES.md', 'blob', '第三方声明'])
  for (const [path, type, label] of paths) {
    const oldEntry = before.get(path)
    const newEntry = after.get(path)
    if (oldEntry?.type !== type) throw new Error(`固定版本 ${skill.ref} 中找不到 ${path}`)
    if (newEntry?.type !== type) result.push(`${label}已移除或迁移`)
    else if (oldEntry.sha !== newEntry.sha) result.push(`${label}有变化`)
  }
  return result
}

async function check(repo, skills) {
  if (!/^[\w-]+\/[\w-][\w.-]*$/.test(repo)) throw new Error('仓库名无效')
  const [latest] = await github(`repos/${repo}/commits?per_page=1`)
  const head = latest?.sha
  if (!shaPattern.test(head)) throw new Error('无法确定默认分支最新提交')
  console.log(`\n${repo}  ${head}`)
  const trees = new Map()
  function tree(ref) {
    if (!trees.has(ref)) trees.set(ref, readTree(repo, ref))
    return trees.get(ref)
  }
  for (const skill of skills) {
    try {
      if (!shaPattern.test(skill.ref)) throw new Error('固定版本 SHA 无效')
      const diff = skill.ref === head ? [] : changes(skill, await tree(skill.ref), await tree(head))
      if (diff.length) {
        console.log(
          `  待复核  ${skill.id}  ${diff.join('、')}\n          https://github.com/${repo}/compare/${skill.ref}...${head}`,
        )
      } else {
        console.log(`  无变化  ${skill.id}`)
      }
    } catch (error) {
      fail(skill.id, error)
    }
  }
}

function fail(label, error) {
  console.error(`检查失败  ${label}  ${error.message}`)
  process.exitCode = 1
}

const ids = new Set(process.argv.slice(2))
const all = !ids.size
const skills = []
for (const file of readdirSync(catalog).filter((name) => name.endsWith('.json'))) {
  const id = file.slice(0, -5)
  if (!all && !ids.delete(id)) continue
  try {
    if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(id)) throw new Error('文件名无效')
    const skill = JSON.parse(readFileSync(new URL(file, catalog), 'utf8'))
    if (skill.id !== id) throw new Error('id 与文件名不符')
    skills.push(skill)
  } catch (error) {
    fail(file, error)
  }
}
for (const id of ids) fail(id, new Error('找不到该技能，请使用 catalog 下的文件名（不含 .json）'))
for (const [repo, group] of Map.groupBy(skills, (skill) => skill.repo)) {
  try {
    await check(repo, group)
  } catch (error) {
    fail(`${repo} (${group.map((skill) => skill.id).join(', ')})`, error)
  }
}
