import { readdirSync, readFileSync } from 'node:fs'
import { github } from './github.mjs'

const catalog = new URL('../catalog/', import.meta.url)
const shaPattern = /^[a-f0-9]{40}$/

// Compare tree hashes, so an unrelated commit won't trigger a skill update.
async function readTree(repo, ref) {
  const data = await github(`repos/${repo}/git/trees/${ref}?recursive=1`)
  if (data.truncated) throw new Error(`${ref} 的目录树被 GitHub 截断，无法完整比对`)
  return new Map(data.tree.map((entry) => [entry.path, entry]))
}

function changes(skill, before, after) {
  const result = []
  const paths = [
    ...(skill.path === '.'
      ? [
          ['SKILL.md', 'blob', '技能入口'],
          ['references', 'tree', '镜头卡'],
          ['template/TEMPLATE.md', 'blob', '模板说明'],
          ['agents', 'tree', '工具配置'],
        ]
      : [[skill.path, 'tree', '技能目录']]),
    [skill.licensePath, 'blob', '许可文件'],
  ]
  if (['canvas-design', 'xlsx', 'pptx', 'docx', 'pdf'].includes(skill.id))
    paths.push(['THIRD_PARTY_NOTICES.md', 'blob', '第三方声明'])
  if (skill.repo === 'eternityspring/shuohao-skills') paths.push(['NOTICE', 'blob', '版权声明'])
  if (skill.id === 'archify-pr')
    paths.push(['NOTICE', 'blob', '版权声明'], ['LICENSE-MIT', 'blob', '历史许可'])
  if (skill.id === 'project-goals')
    paths.push(['tools/elemental.py', 'blob', '目标检查器'], ['scripts/install.sh', 'blob', '分发规则'])
  if (skill.id === 'short-drama-director') {
    for (const file of ['run_all_checks.py', 'run_stage.py', 'LICENSE', 'README.md', 'WIKI_INDEX.md'])
      paths.push([file, 'blob', file])
    for (const key of new Set([...before.keys(), ...after.keys()]))
      if (/^sd-[a-z]+-engine$/.test(key)) {
        if (!before.has(key)) result.push(key + ' 已新增')
        else paths.push([key, 'tree', key])
      }
  }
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
