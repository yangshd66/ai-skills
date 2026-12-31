import {
  BriefcaseBusiness,
  ChartNoAxesColumn,
  CodeXml,
  Feather,
  FlaskConical,
  Layers,
  Palette,
} from '@lucide/vue'
import downloads from './downloads.json'

export const repository = 'https://github.com/yangshd66/ai-skills'
export const submitUrl = repository + '/issues/new?template=skill.yml'
export const categories = {
  全部技能: { icon: Layers, color: '#bc9dff' },
  开发工具: { icon: CodeXml, color: '#80b4ff' },
  设计创意: { icon: Palette, color: '#c6a2ff' },
  内容写作: { icon: Feather, color: '#ffab89' },
  办公效率: { icon: BriefcaseBusiness, color: '#80decc' },
  数据分析: { icon: ChartNoAxesColumn, color: '#f6ce79' },
  测试质量: { icon: FlaskConical, color: '#8cdaa2' },
}
export type Category = keyof typeof categories
interface Entry {
  id: string
  title: string
  category: Category
  repo: string
  ref: string
  path: string
  updated: string
  license: string
  licensePath: string
  summary: string
  tags: string[]
  intro: string
  steps: { title: string; body: string }[]
  example: string
  requirements: string[]
  maintenance: string[]
}

// Position in the inventory sprite sheet, numbered from the top left.
const art: Record<string, number> = {
  'skill-creator': 0,
  'vercel-react-best-practices': 1,
  brainstorming: 2,
  'mcp-builder': 3,
  'obsidian-markdown': 4,
  'webapp-testing': 5,
  copywriting: 6,
  'systematic-debugging': 7,
  'canvas-design': 8,
  'frontend-design': 9,
  'writing-plans': 10,
  'test-driven-development': 11,
  'obsidian-bases': 12,
  'json-canvas': 13,
  'copy-editing': 14,
  'ab-testing': 15,
}
const picks = [
  'skill-creator',
  'vercel-react-best-practices',
  'brainstorming',
  'webapp-testing',
  'copywriting',
  'obsidian-markdown',
  'mcp-builder',
  'canvas-design',
  'systematic-debugging',
  'frontend-design',
  'writing-plans',
  'test-driven-development',
  'obsidian-bases',
  'json-canvas',
  'copy-editing',
  'ab-testing',
  'web-design-guidelines',
]
const entries = import.meta.glob<Entry>('../catalog/*.json', { eager: true, import: 'default' })
export const skills = Object.values(entries)
  .map((s) => {
    const base = 'https://github.com/' + s.repo
    const download = downloads[s.id as keyof typeof downloads]
    return {
      ...s,
      ...download,
      owner: s.repo.split('/')[0],
      color: categories[s.category].color,
      tile: art[s.id],
      rank: picks.includes(s.id) ? picks.indexOf(s.id) : picks.length,
      src: base + '/tree/' + s.ref + '/' + s.path,
      licenseUrl: base + '/blob/' + s.ref + '/' + s.licensePath,
      zip: './downloads/' + s.id + '.zip?v=' + download.sha256.slice(0, 12),
      url: '#/skill/' + s.id,
      search: [s.title, s.id, s.repo, s.summary, s.intro, s.category, ...s.tags]
        .join(' ')
        .toLowerCase(),
      prettySize:
        download.size >= 1048576
          ? (download.size / 1048576).toFixed(1) + ' MB'
          : Math.ceil(download.size / 1024) + ' KB',
    }
  })
  .sort((a, b) => a.rank - b.rank)
export type Skill = (typeof skills)[number]
export const featured = ['frontend-design', 'brainstorming', 'obsidian-markdown']
  .map((id) => skills.find((s) => s.id === id))
  .filter((s): s is Skill => Boolean(s))
