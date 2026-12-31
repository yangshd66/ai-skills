import type { Choice, Flow } from './flows'
import { release } from './installation'

export function shareText(title: string, summary: string, url: string) {
  const link = release + new URL(url, release).hash
  const escape = (text: string) => text.replace(/[\\[\]_*~`<>]/g, '\\$&')
  return {
    link,
    recommendation: '推荐「' + title + '」\n' + summary + '\n' + link,
    markdown: '[' + escape(title) + '](' + link + ') · ' + escape(summary),
  }
}

export function snapshotUrl(flow: Flow, choices: (Choice | undefined)[]) {
  return flow.url + '?steps=' + choices.map((c) => c?.id ?? '-').join(',')
}

// A snapshot is positional. Never silently replace an obsolete or misplaced choice
// with another skill in a package that someone is about to install.
export function readSnapshot(flow: Flow, hash: string) {
  const query = new URLSearchParams(hash.slice(flow.url.length))
  if (!query.size) return undefined
  if (query.size !== 1 || !query.has('steps')) return null
  const steps = query.get('steps')!.split(',')
  if (steps.length !== flow.steps.length) return null
  const valid = flow.steps.every(
    (step, i) =>
      (step.optional && steps[i] === '-') || step.choices.some((choice) => choice.id === steps[i]),
  )
  return valid ? steps.map((id) => (id === '-' ? '' : id)) : null
}
