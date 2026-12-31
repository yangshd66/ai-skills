import { execFile } from 'node:child_process'
import http from 'node:http'
import { promisify } from 'node:util'

const run = promisify(execFile)
let useCLI = true

// Prefer an authenticated GitHub CLI. Without it, public repositories work anonymously.
export async function github(endpoint) {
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
