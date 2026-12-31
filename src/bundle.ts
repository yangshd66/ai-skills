import { strToU8, unzipSync, zipSync, type Zippable } from 'fflate'
import { flowResult, startPrompt, stepPrompt, type Flow, type Selection } from './flows'
import { guideText } from './guides'
import { verifiedZip } from './verified'
import { roles } from './roles'
import { release } from './installation'
import { snapshotUrl } from './sharing'
const templates = import.meta.glob<string>('./flows/*-template.md', {
  query: '?raw',
  import: 'default',
  eager: true,
})

function readme(flow: Flow, steps: Selection) {
  const profile = roles.find((r) => r.id === flow.id)!
  const link =
    release +
    snapshotUrl(
      flow,
      flow.steps.map((step) => step.choices.find((c) => steps.some((s) => s.choice.id === c.id))),
    )
  const diagram = [
    flow.material,
    ...steps.map((s) => s.choice.skill.displayName),
    flowResult(flow, steps),
  ]
    .map((label, i) => 'n' + i + '["' + label.replaceAll('"', '#quot;') + '"]')
    .join(' --> ')
  const lines = [
    '# ' + flow.title,
    flow.summary,
    '[在线查看或分享这套组合](' + link + ') · [角色流程图](' + release + profile.url + ')',
    '```mermaid\nflowchart TD\n  ' + diagram + '\n```',
    '## 从这里开始',
    '1. 解压到空目录，审阅 `skills/<技能名>/SKILL.md`、许可和脚本。这里的 `skills/` 用于存放文件，解压不会自动安装。\n' +
      '2. 如果当前工具支持技能，按它的项目级规则导入所需子目录。先复用已有技能，遇到冲突保留原件。若只能对话，可直接从本指南复制每步示例，需要文件、脚本或外部服务的步骤请另行核实。\n' +
      '3. ' +
      flow.prepare,
    '## 开工指令',
    '> ' + startPrompt(flow, steps),
    '本次附带 [' + flow.template + '](' + flow.template + '.md)。先复制一份，再填写自己的材料。',
    '## ' + profile.name + '的分工建议',
    '按需完成以下任务。可以在同一对话中分步完成，也可以另开会话独立复核。交接前先脱敏。',
    ...profile.tasks.map(([name, action]) => '- **' + name + '**　' + action),
    '人工确认　' + profile.check,
    '## 组合注意事项',
    ...flow.warnings.map((w) => '- ' + w),
  ]
  for (const [i, { title, choice }] of steps.entries()) {
    const s = choice.skill
    lines.push(
      '## ' + (i + 1) + '. ' + title + ' · ' + s.displayName,
      choice.handoff,
      '> ' + stepPrompt(choice),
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
        '本包保留各技能的原始许可及来源。升级前先比较差异并备份。停用时只移出本次新增的技能目录，保留原有配置。',
      )
      .join('\n\n') + '\n'
  )
}

export async function bundle(
  flow: Flow,
  steps: Selection,
  signal: AbortSignal,
  readPackage = verifiedZip,
) {
  const files: Zippable = Object.create(null)
  if (!steps.length || new Set(steps.map((s) => s.choice.id)).size !== steps.length)
    throw new Error('组合中存在空项或重复技能')
  const packages = await Promise.all(
    steps.map(async ({ choice }) => {
      try {
        const bytes = await readPackage(choice.skill, signal)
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
      files['skills/' + path] = [
        bytes,
        { os: 3, attrs: (/\.sh$/.test(path) ? 0o100755 : 0o100644) * 65536 },
      ]
    }
    files['教程/' + choice.id + '.md'] = strToU8(
      guideText(choice.id).replaceAll('](#/skill/', '](https://yangshd66.github.io/ai-skills/#/skill/'),
    )
  }
  files['流程指南.md'] = strToU8(readme(flow, steps))
  files[flow.template + '.md'] = strToU8(templates['./flows/' + flow.id + '-template.md'])
  const root = 'ai-skills-' + flow.id
  const bytes = zipSync({ [root]: files }, { level: 4, mtime: new Date(2000, 0, 1) })
  return { filename: root + '.zip', blob: new Blob([bytes], { type: 'application/zip' }) }
}
