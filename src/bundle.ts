import { strToU8, unzipSync, zipSync, type Zippable } from 'fflate'
import type { Client, Flow, Selection } from './flows'
import { guideText } from './guides'
import { verifiedZip } from './verified'
import { roles } from './roles'
const templates = import.meta.glob<string>('./flows/*-template.md', {
  query: '?raw',
  import: 'default',
  eager: true,
})

function readme(flow: Flow, steps: Selection, client: Client, starter: string) {
  const profile = roles.find((r) => r.id === flow.id)!
  const lines = [
    '# ' + flow.title,
    flow.summary,
    '## 从这里开始',
    '1. 解压到空目录，打开包含本指南的项目文件夹。技能位于隐藏目录 `' +
      client.folder +
      '`。先阅读各目录的 SKILL.md、许可和脚本，按需安装依赖。不要覆盖已有项目。\n' +
      '2. ' +
      flow.prepare +
      '\n' +
      '3. 在 ' +
      client.name +
      ' 中打开这个项目并新建会话。将下方示例换成自己的任务，逐步确认结果后再继续。',
    '> ' + starter,
    '本次附带 [' + flow.template + '](' + flow.template + '.md)。先复制一份，再填写自己的材料。',
    '## ' + profile.name + '的模型分工参考',
    '只需处理本次选中的步骤。以下模型仅作举例，包内不含模型。也可以用同一个模型开两个独立会话，交接前先脱敏。',
    ...profile.models.map(([name, action]) => '- **' + name + '**　' + action),
    '人工确认　' + profile.check,
    '## 组合注意事项',
    ...flow.warnings.map((w) => '- ' + w),
  ]
  for (const [i, { title, choice }] of steps.entries()) {
    const s = choice.skill
    lines.push(
      '## ' + (i + 1) + '. ' + title + ' · ' + s.displayName,
      choice.handoff,
      '> ' + client.prefix + s.id + ' ' + choice.prompt,
      '运行前检查\n\n' + s.requirements.map((r) => '- ' + r).join('\n'),
      '[实操教程](教程/' +
        s.id +
        '.md) · [上游固定版本](' +
        s.src +
        ') · [' +
        s.license +
        '](' +
        s.licenseUrl +
        ')',
      '原始下载包 SHA-256　`' + s.sha256 + '`',
    )
  }
  return (
    lines
      .concat(
        '## 交付检查',
        flow.finish,
        '升级前备份整个项目。要停用技能，把相应目录移出技能文件夹后重开会话。各技能的原始许可及来源文件均随包保留。',
      )
      .join('\n\n') + '\n'
  )
}

export async function bundle(
  flow: Flow,
  steps: Selection,
  client: Client,
  starter: string,
  signal: AbortSignal,
) {
  const files: Zippable = Object.create(null)
  if (!steps.length || new Set(steps.map((s) => s.choice.id)).size !== steps.length)
    throw new Error('组合中存在空项或重复技能')
  const packages = await Promise.all(
    steps.map(async ({ choice }) => {
      try {
        const bytes = await verifiedZip(choice.skill, signal)
        const entries = unzipSync(bytes)
        if (!entries[choice.id + '/SKILL.md']) throw new Error()
        return entries
      } catch {
        throw new Error(
          '无法获取或校验「' + choice.skill.displayName + '」。未打包，请检查网络后重试。',
        )
      }
    }),
  )
  for (const [i, { choice }] of steps.entries()) {
    for (const [path, bytes] of Object.entries(packages[i])) {
      if (path.endsWith('/')) continue
      if (
        !path.startsWith(choice.id + '/') ||
        path.includes('\\') ||
        path.split('/').some((p) => !p || p === '.' || p === '..')
      ) {
        throw new Error('技能目录异常，已停止打包。')
      }
      files[client.folder + path] = [
        bytes,
        { os: 3, attrs: (/\.sh$/.test(path) ? 0o100755 : 0o100644) * 65536 },
      ]
    }
    files['教程/' + choice.id + '.md'] = strToU8(
      guideText(choice.id).replaceAll('](#/skill/', '](https://yangshd66.github.io/ai-skills/#/skill/'),
    )
  }
  files['流程指南.md'] = strToU8(readme(flow, steps, client, starter))
  files[flow.template + '.md'] = strToU8(templates['./flows/' + flow.id + '-template.md'])
  const root = 'ai-skills-' + flow.id + '-' + (client.name === 'Codex' ? 'codex' : 'claude')
  const bytes = zipSync({ [root]: files }, { level: 4, mtime: new Date(2000, 0, 1) })
  return { filename: root + '.zip', blob: new Blob([bytes], { type: 'application/zip' }) }
}
