// Keep installs and repository stars distinct. A partial refresh must never overwrite data with zero.
import { execFile } from 'node:child_process'
import { promisify } from 'node:util'
import { readFileSync, readdirSync, existsSync, writeFileSync } from 'node:fs'
const run = promisify(execFile)
const file = 'src/popularity.json'
const old = existsSync(file) ? JSON.parse(readFileSync(file, 'utf8')) : {}
const result = {}
const entries = readdirSync('catalog')
  .filter((f) => f.endsWith('.json'))
  .sort()
  .map((f) => JSON.parse(readFileSync('catalog/' + f, 'utf8')))
const day = new Date().toISOString().slice(0, 10)
const github = new Map()
for (const repo of new Set(entries.map((s) => s.repo))) {
  if (!/^[\w-]+\/[\w.-]+$/.test(repo)) throw Error(repo)
  try {
    const { stdout } = await run('gh', ['api', 'repos/' + repo, '--jq', '.stargazers_count'], {
      timeout: 18000,
    })
    const stars = Number(stdout)
    if (Number.isInteger(stars)) github.set(repo, stars)
  } catch {
    console.warn('GitHub 查询失败', repo)
  }
}
async function snapshot({ id, repo }) {
  if (!/^[a-z0-9-]+$/.test(id)) throw Error(id)
  const page = 'https://skills.sh/' + repo + '/' + id
  const data = old[id]?.page === page ? old[id] : { page }
  try {
    const { stdout } = await run('curl', ['-fsSL', '--max-time', '24', '--retry', '1', page], {
      maxBuffer: 8_000_000,
      timeout: 55_000,
    })
    const visible = stdout
      .replace(/<script[\s\S]*?<\/script>/gi, '')
      .replace(/<[^>]+>/g, ' ')
      .replace(/\s+/g, ' ')
    const match = visible.match(/\bInstalls ([0-9,.]+)([KM]?) Repository /i)
    if (
      !match ||
      !visible
        .slice(0, 230)
        .toLowerCase()
        .includes((id + ' — ' + repo).toLowerCase())
    )
      throw Error('未找到匹配的安装统计')
    const n = Number(match[1].replaceAll(',', '')) * ({ M: 1e6, K: 1e3 }[match[2]] ?? 1)
    if (!Number.isFinite(n)) throw Error('数字无效')
    Object.assign(data, { installs: Math.round(n), installsDate: day })
    console.log(id, data.installs)
  } catch {
    console.warn('未更新安装量', id)
  }
  result[id] = data
}
const pending = entries.filter(
  (s) =>
    !process.argv.includes('--missing') ||
    !old[s.id]?.installs ||
    old[s.id]?.page !== 'https://skills.sh/' + s.repo + '/' + s.id,
)
Object.assign(result, old)
await Promise.all(
  Array.from({ length: 4 }, async () => {
    while (pending.length) await snapshot(pending.shift())
  }),
)
// Keep the repository-wide Star count consistent even when only missing installs were refreshed.
for (const { id, repo } of entries) {
  if (github.has(repo)) Object.assign(result[id], { stars: github.get(repo), starsDate: day })
}
writeFileSync(
  file,
  JSON.stringify(Object.fromEntries(entries.map(({ id }) => [id, result[id]])), null, 2) + '\n',
)
