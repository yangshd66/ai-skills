import { BookOpenText, Clapperboard, Settings2 } from '@lucide/vue'
import novel from './flows/novel.json'
import drama from './flows/drama.json'
import mechanical from './flows/mechanical.json'
import { categories, skills } from './catalog'

const scenarios = [
  { ...novel, category: '写小说', icon: BookOpenText, keywords: '网文 写小说 连载 投稿 短篇 出版' },
  {
    ...drama,
    category: '拍漫剧',
    icon: Clapperboard,
    keywords: '拍漫剧 拍短剧 试拍 样片 剧本 拍摄 分镜 剪辑',
  },
  {
    ...mechanical,
    category: '办公效率',
    icon: Settings2,
    keywords: '机械专业学生 机械设计 机械工程 大学生 课程设计 读图 实验报告 数据分析 毕业答辩',
  },
] as const

export const flows = scenarios.map((f) => ({
  ...f,
  url: '#/flows/' + f.id,
  color: categories[f.category].color,
  search: [f.title, f.summary, f.keywords, '流程推荐 技能组合 套装'].join(' '),
  steps: f.steps.map((step) => ({
    ...step,
    choices: step.choices.map((choice) => ({
      ...choice,
      skill: skills.find((s) => s.id === choice.id)!,
    })),
  })),
}))
export type Flow = (typeof flows)[number]
export type Choice = Flow['steps'][number]['choices'][number]
export type Selection = { title: string; choice: Choice }[]
export const clients = [
  { name: 'Codex', folder: '.agents/skills/', prefix: '$' },
  { name: 'Claude Code', folder: '.claude/skills/', prefix: '/' },
]
export type Client = (typeof clients)[number]
