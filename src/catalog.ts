import {
  MonitorPlay,
  PanelsTopLeft,
  PencilRuler,
  SquarePen,
  BookOpenText,
  Clapperboard,
  CodeXml,
  PenTool,
  BriefcaseBusiness,
  Megaphone,
  Workflow,
  Palette,
  Braces,
  Bot,
  ListChecks,
  FileCheck2,
  NotebookPen,
  MessagesSquare,
  BookOpenCheck,
  ScanText,
  GitFork,
  ChartSpline,
  FileSpreadsheet,
  Presentation,
  NotebookTabs,
  Database,
  Film,
  Images,
  Lightbulb,
  SquareCode,
  Frame,
  Bug,
  FlaskConical,
  MousePointerClick,
  BookMarked,
  Feather,
} from '@lucide/vue'
import type { Component } from 'vue'
import downloads from './downloads.json'
import popularity from './popularity.json'

export const repository = 'https://github.com/yangshd66/ai-skills'
export const submitUrl = repository + '/issues/new?template=skill.yml'
export const categories = {
  写小说: {
    icon: BookOpenText,
    color: '#337362',
    stages: ['大纲规划', '人物设定', '章节写作', '润色校对'],
  },
  拍漫剧: {
    icon: Clapperboard,
    color: '#9c5c35',
    stages: ['剧本改编', '角色与场景', '分镜设计', '画面生成', '后期制作'],
  },
  代码研发: {
    icon: CodeXml,
    color: '#315eae',
    stages: ['需求与规划', '前端开发', '工具集成', '技能开发', '测试调试'],
  },
  画图设计: {
    icon: PenTool,
    color: '#7055a4',
    stages: ['网页设计', '海报插画', '架构制图', '知识画布'],
  },
  办公效率: { icon: BriefcaseBusiness, color: '#277482', stages: ['演示文稿', '表格分析', '笔记管理'] },
  文案营销: { icon: Megaphone, color: '#a05252', stages: ['文案创作', '文案润色', '效果分析'] },
}
export type Category = keyof typeof categories
export const categoryNames = Object.keys(categories) as Category[]
interface Entry {
  id: string
  title: string
  displayName: string
  category: Category
  subcategory: string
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
export interface Snapshot {
  page: string
  installs?: number
  installsDate?: string
  stars?: number
  starsDate?: string
}
const icons: Record<string, Component> = {
  archify: Workflow,
  'story-long-write': BookOpenText,
  'story-short-write': NotebookPen,
  'character-sim-skill': MessagesSquare,
  'story-review': BookOpenCheck,
  'story-deslop': ScanText,
  'short-drama-assets': Images,
  'short-drama-image-prompts': Frame,
  'short-drama-review': MonitorPlay,
  'short-drama-storyboard': Clapperboard,
  'short-drama-novel-analyze': Film,
  'skill-creator': Bot,
  'vercel-react-best-practices': Braces,
  brainstorming: Lightbulb,
  'mcp-builder': GitFork,
  'obsidian-markdown': NotebookTabs,
  'webapp-testing': MousePointerClick,
  copywriting: Feather,
  'systematic-debugging': Bug,
  'canvas-design': Palette,
  'frontend-design': PanelsTopLeft,
  'writing-plans': ListChecks,
  'test-driven-development': FlaskConical,
  'web-design-guidelines': PencilRuler,
  'obsidian-bases': Database,
  'json-canvas': SquareCode,
  'copy-editing': SquarePen,
  'ab-testing': ChartSpline,
  xlsx: FileSpreadsheet,
  pptx: Presentation,
}
export const covers = [
  { id: 'story-long-write', art: 'novel', title: '长篇小说创作', desc: '从第一卷大纲，到每一处伏笔' },
  {
    id: 'short-drama-storyboard',
    art: 'drama',
    title: '漫剧分镜设计',
    desc: '把一场戏拆成能拍的镜头表',
  },
  { id: 'archify', art: 'archify', title: 'Archify 架构制图', desc: '让代码和流程变成可交互的图' },
]
const picks = [
  'frontend-design',
  'story-long-write',
  'short-drama-storyboard',
  'archify',
  'skill-creator',
  'xlsx',
  'brainstorming',
  'copywriting',
  'story-review',
  'short-drama-novel-analyze',
  'canvas-design',
  'pptx',
  'vercel-react-best-practices',
  'character-sim-skill',
  'short-drama-image-prompts',
  'webapp-testing',
  'obsidian-markdown',
  'copy-editing',
  'story-short-write',
  'short-drama-assets',
  'systematic-debugging',
  'mcp-builder',
  'writing-plans',
  'story-deslop',
  'short-drama-review',
]
export function compact(n: number) {
  return n >= 10000 ? (n / 10000).toFixed(1).replace(/\.0$/, '') + '万' : n.toLocaleString('zh-CN')
}
const entries = import.meta.glob<Entry>('../catalog/*.json', { eager: true, import: 'default' })
export const skills = Object.values(entries)
  .map((s) => {
    const base = 'https://github.com/' + s.repo
    const download = downloads[s.id as keyof typeof downloads]
    const metrics: Snapshot = (popularity as Record<string, Snapshot>)[s.id] || { page: '' }
    const accent = categories[s.category].color
    return {
      ...s,
      ...download,
      metrics,
      color: s.id === 'archify' ? '#385b8d' : accent,
      icon: icons[s.id] ?? categories[s.category].icon,
      rank: picks.includes(s.id) ? picks.indexOf(s.id) : picks.length,
      src: base + '/tree/' + s.ref + '/' + s.path,
      licenseUrl: base + '/blob/' + s.ref + '/' + s.licensePath,
      zip: './downloads/' + s.id + '.zip?v=' + download.sha256.slice(0, 12),
      url: '#/skill/' + s.id,
      search: [
        s.title,
        s.displayName,
        s.id,
        s.repo,
        s.summary,
        s.intro,
        s.category,
        s.subcategory,
        ...s.tags,
      ]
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
export const featured = covers.flatMap((c) => {
  const item = skills.find((s) => s.id === c.id)
  return item ? [{ ...c, item }] : []
})
