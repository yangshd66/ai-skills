import { BookOpenText, Clapperboard, Settings2, BriefcaseBusiness, CodeXml } from '@lucide/vue'
import product from './flows/product.json'
import developer from './flows/developer.json'
import novel from './flows/novel.json'
import drama from './flows/drama.json'
import mechanical from './flows/mechanical.json'
import { categories, skills } from './catalog'

const scenarios = [
  {
    ...novel,
    role: '小说作者',
    category: '写小说',
    icon: BookOpenText,
    keywords: '网文 写小说 连载 投稿 短篇 出版',
  },
  {
    ...drama,
    role: '短剧导演',
    category: '拍漫剧',
    icon: Clapperboard,
    keywords: '拍漫剧 拍短剧 试拍 样片 剧本 拍摄 分镜 剪辑',
  },
  {
    ...mechanical,
    role: '机械学生',
    category: '办公效率',
    icon: Settings2,
    keywords: '机械专业学生 机械设计 机械工程 大学生 课程设计 读图 实验报告 数据分析 毕业答辩',
  },
  {
    ...product,
    role: '产品经理',
    category: '办公效率',
    icon: BriefcaseBusiness,
    keywords: '产品经理 PM 需求分析 产品设计 方案评审 产品验收 反证',
  },
  {
    ...developer,
    role: '研发工程师',
    category: '代码研发',
    icon: CodeXml,
    keywords: '程序员 开发者 研发工程师 开发人员 软件工程师 排错 测试 验收 回归',
  },
] as const

export const flows = scenarios.map((f) => ({
  ...f,
  url: '#/flows/' + f.id,
  color: categories[f.category].color,
  search: [f.title, f.summary, f.role, f.keywords, '流程推荐 技能组合 套装'].join(' ').toLowerCase(),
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

export function flowResult(flow: Flow, steps: Selection) {
  return steps.some(({ choice }) => choice.id === 'story-short-write') ? '短篇与投稿资料' : flow.result
}

export function stepPrompt(choice: Choice) {
  return '优先使用「' + choice.id + '」技能。若不可用，请按以下要求处理，说明能力限制。' + choice.prompt
}

export function startPrompt(flow: Flow, steps: Selection) {
  return (
    '我要完成「' +
    flow.title +
    '」。请先读《流程指南.md》，从「' +
    steps[0].choice.id +
    '」开始。优先复用已安装的技能，也可以参考解压目录中 skills/ 下的对应说明。请先核对材料和依赖，缺少权限或文件时说明限制。只做第一步，列出结果后等我确认。不要覆盖原件、上传材料或调用付费服务。'
  )
}
