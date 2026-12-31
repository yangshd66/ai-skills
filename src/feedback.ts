import { computed, reactive, ref } from 'vue'
import { categoryNames, skills, type Skill } from './catalog'

const endpoint = 'https://ai-skills-feedback-ysd.amusingemery64.chatgpt.site/v1/stats'
export const preview = location.origin !== 'https://yangshd66.github.io'
const prefix = 'ai-skills:feedback:v1:'
type Stats = { likes: number; views: number }
type RecordRow = Stats & { skill: string }
type Action = 'like' | 'unlike' | 'view'
export const state = ref<'loading' | 'ready' | 'error'>('loading')
export const stats = reactive<Record<string, Stats>>(
  Object.fromEntries(skills.map((s) => [s.id, { likes: 0, views: 0 }])),
)
const marked = (id: string) => prefix + 'liked:' + id
export const liked = reactive<Record<string, boolean>>({})
export const busy = reactive<Record<string, boolean>>({})
const version: Record<string, number> = {}
const seen = new Set<string>()
function read(key: string) {
  try {
    return localStorage.getItem(key)
  } catch {
    return null
  }
}
function store(key: string, value: string) {
  try {
    localStorage.setItem(key, value)
    return true
  } catch {
    return false
  }
}
function update(row: RecordRow) {
  if (
    !Object.hasOwn(stats, row.skill) ||
    !Number.isSafeInteger(row.likes) ||
    !Number.isSafeInteger(row.views)
  )
    return
  stats[row.skill] = { likes: row.likes, views: row.views }
}
export async function refresh() {
  const known = { ...version }
  for (const s of skills) liked[s.id] = read(marked(s.id)) === '1'
  if (preview) {
    for (const s of skills) {
      stats[s.id] = { likes: liked[s.id] ? 1 : 0, views: Number(read(prefix + 'view:' + s.id) || 0) }
    }
    state.value = 'ready'
    return
  }
  try {
    const response = await fetch(endpoint, {
      referrerPolicy: 'no-referrer',
      signal: AbortSignal.timeout(12000),
    })
    if (!response.ok) throw Error()
    const rows: RecordRow[] = await response.json()
    for (const row of rows) if (known[row.skill] === version[row.skill]) update(row)
    state.value = 'ready'
  } catch {
    state.value = 'error'
  }
}
async function send(id: string, action: Action) {
  if (preview) {
    if (action === 'view') {
      if (!store(prefix + 'view:' + id, '1')) throw Error('storage')
      stats[id].views = 1
    } else {
      if (!store(marked(id), action === 'like' ? '1' : '0')) throw Error('storage')
      stats[id].likes = Number(action === 'like')
    }
    return
  }
  const visitor = read(prefix + 'visitor') || crypto.randomUUID()
  if (!store(prefix + 'visitor', visitor)) throw Error('storage')
  const current = (version[id] = (version[id] ?? 0) + 1)
  const response = await fetch(endpoint, {
    method: 'POST',
    referrerPolicy: 'no-referrer',
    signal: AbortSignal.timeout(12000),
    headers: { 'Content-Type': 'text/plain' },
    body: JSON.stringify({ skill: id, visitor, action }),
  })
  if (!response.ok) throw Error('feedback')
  const row = await response.json()
  if (row.skill !== id) throw Error('invalid')
  if (version[id] === current) update(row)
  else void refresh()
}
export async function recordView(id: string) {
  const today = id + ':' + Math.floor((Date.now() + 28800000) / 86400000)
  if (seen.has(today)) return
  seen.add(today)
  try {
    await send(id, 'view')
  } catch {
    seen.delete(today)
  }
}
export async function vote(id: string) {
  if (busy[id]) return
  busy[id] = true
  const value = !liked[id]
  try {
    await send(id, value ? 'like' : 'unlike')
    liked[id] = value
    if (!preview) store(marked(id), value ? '1' : '0')
    if (state.value !== 'ready') void refresh()
    return value ? '已点赞' : '已取消点赞'
  } catch (e) {
    return e instanceof Error && e.message === 'storage'
      ? '请允许浏览器存储以记录点赞'
      : '点赞未保存，请稍后重试'
  } finally {
    busy[id] = false
  }
}
// A top installed skill per category, plus a proven local favorite once enough views exist.
export const recommendations = computed(() => {
  const picks = new Map<string, string>()
  for (const category of categoryNames) {
    const group = skills.filter((s) => s.category === category)
    const top = group
      .filter((s) => s.metrics.installs)
      .sort((a, b) => (b.metrics.installs || 0) - (a.metrics.installs || 0))
    if (top[0]) picks.set(top[0].id, '该分类在 skills.sh 公开安装量最高的收录项')
    if (!top.length && group[0]) picks.set(group[0].id, '编辑推荐 · 查看详情中的实操案例')
    const best = group
      .filter((s) => stats[s.id].views >= 10 && stats[s.id].likes >= 3)
      .sort((a, b) => score(b) - score(a))[0]
    if (best) picks.set(best.id, '站内推荐 · 浏览和点赞综合领先')
  }
  return picks
})
export function score(s: Skill) {
  return stats[s.id].likes * 3 + stats[s.id].views
}
