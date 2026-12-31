// Cloudflare Worker + D1. The published site never gets a database credential.
const origin = 'https://yangshd66.github.io'
const skills = new Set([
  'ab-testing',
  'archify',
  'archify-pr',
  'baoyu-infographic',
  'baoyu-xhs-images',
  'blender-camera-framing',
  'blender-core',
  'brainstorming',
  'canvas-design',
  'character-refs',
  'character-sim-skill',
  'content-strategy',
  'copy-editing',
  'copywriting',
  'docx',
  'domain-modeling',
  'empirical-research',
  'ffmpeg-skill',
  'find-skills',
  'frontend-design',
  'grilling',
  'handoff',
  'humanizer',
  'hyperframes',
  'json-canvas',
  'mcp-builder',
  'motion-showreel',
  'novel-art',
  'novel-characters',
  'novel-outline',
  'novel-script',
  'novel-staging',
  'novel-storyboard',
  'obsidian-bases',
  'obsidian-markdown',
  'pdf',
  'pptx',
  'project-goals',
  'rederive',
  'scene-blocking',
  'seo-audit',
  'short-drama-assets',
  'short-drama-director',
  'short-drama-image-prompts',
  'short-drama-novel-analyze',
  'short-drama-review',
  'short-drama-storyboard',
  'short-drama-video-prompts',
  'skill-creator',
  'stack-diagram',
  'story-cover',
  'story-deslop',
  'story-long-analyze',
  'story-long-scan',
  'story-long-write',
  'story-review',
  'story-short-write',
  'systematic-debugging',
  'test-driven-development',
  'ui-ux-pro-max',
  'using-git-worktrees',
  'vercel-composition-patterns',
  'vercel-react-best-practices',
  'video-shotcraft',
  'web-design-guidelines',
  'webapp-testing',
  'worldbuilding',
  'writing-plans',
  'xlsx',
])
const totals = 'SELECT skill, sum(liked) likes, sum(visits) views FROM skill_feedback'

function json(value, status = 200) {
  return Response.json(value, {
    status,
    headers: {
      'Access-Control-Allow-Origin': origin,
      'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type',
      'Cache-Control': 'no-store',
      'X-Content-Type-Options': 'nosniff',
    },
  })
}

async function record(request, db) {
  if (request.headers.get('Origin') !== origin) return json({ error: 'origin' }, 403)
  if (
    !request.headers.get('content-type')?.startsWith('text/plain') ||
    Number(request.headers.get('content-length')) > 320
  )
    return json({ error: 'body' }, 400)
  const raw = await request.text()
  if (raw.length > 320) return json({ error: 'body' }, 400)
  const { skill, visitor, action } = parse(raw)
  if (
    !skills.has(skill) ||
    !['like', 'unlike', 'view'].includes(action) ||
    typeof visitor !== 'string' ||
    !/^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/.test(visitor)
  )
    return json({ error: 'invalid' }, 400)
  const input = new TextEncoder().encode(skill + '|' + visitor)
  const device = Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256', input)), (b) =>
    b.toString(16).padStart(2, '0'),
  ).join('')
  const day = Math.floor((Date.now() + 28800000) / 86400000)
  const statement =
    action === 'view'
      ? db
          .prepare(
            'INSERT INTO skill_feedback (skill,device,visits,last_day) VALUES (?,?,1,?) ON CONFLICT(skill,device) DO UPDATE SET visits=visits+1,last_day=excluded.last_day WHERE last_day < excluded.last_day',
          )
          .bind(skill, device, day)
      : action === 'like'
        ? db
            .prepare(
              'INSERT INTO skill_feedback (skill,device,liked) VALUES (?,?,1) ON CONFLICT(skill,device) DO UPDATE SET liked=1 WHERE liked=0',
            )
            .bind(skill, device)
        : db
            .prepare('UPDATE skill_feedback SET liked=0 WHERE skill=? AND device=? AND liked=1')
            .bind(skill, device)
  const [, summary] = await db.batch([
    statement,
    db.prepare(totals + ' WHERE skill=? GROUP BY skill').bind(skill),
  ])
  return json(summary.results[0] || { skill, likes: 0, views: 0 })
}
function parse(raw) {
  try {
    return JSON.parse(raw) || {}
  } catch {
    return {}
  }
}
export default {
  async fetch(request, env) {
    const path = new URL(request.url).pathname
    if (path === '/' && request.method === 'GET')
      return json({
        name: 'AI Skills',
        site: origin + '/ai-skills/',
        stats: '/v1/stats',
        policy: '匿名浏览按北京时间每日去重，点赞可取消。仅展示各技能汇总。',
      })
    if (path !== '/v1/stats') return json({ error: 'missing' }, 404)
    try {
      if (request.method === 'OPTIONS') return json({})
      if (request.method === 'GET')
        return json((await env.DB.prepare(totals + ' GROUP BY skill').all()).results)
      if (request.method === 'POST') return await record(request, env.DB)
      return json({ error: 'method' }, 405)
    } catch {
      return json({ error: 'storage' }, 503)
    }
  },
}
