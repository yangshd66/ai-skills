// Reuse the website's ZIP builder. The five pinned links in the README define
// the exact choices so the static downloads and interactive previews stay in sync.
import assert from 'node:assert/strict'
import { mkdir, readFile, writeFile } from 'node:fs/promises'
import { createHash } from 'node:crypto'
import { createServer } from 'vite'

const rows = (await readFile('README.md', 'utf8')).split('\n')
const dir = 'dist/downloads/sets'
await mkdir(dir, { recursive: true })
const vite = await createServer({
  configFile: false,
  server: { middlewareMode: true, hmr: false, watch: null },
  appType: 'custom',
  optimizeDeps: { noDiscovery: true },
})
try {
  const { flows } = await vite.ssrLoadModule('/src/flows.ts')
  const { bundle } = await vite.ssrLoadModule('/src/bundle.ts')
  const { readSnapshot } = await vite.ssrLoadModule('/src/sharing.ts')
  const { release } = await vite.ssrLoadModule('/src/installation.ts')
  const hashes = []
  for (const flow of flows) {
    const download = '(' + release + 'downloads/sets/ai-skills-' + flow.id + '.zip)'
    const recommendations = rows.filter((row) => row.includes(download))
    assert.equal(recommendations.length, 1, flow.id + ' 需要一行 README 推荐组合和下载链接')
    const link = recommendations[0].match(
      /\((https:\/\/[^)]+#\/flows\/[a-z]+\?steps=[a-z0-9,-]+)\)/,
    )?.[1]
    assert(link?.startsWith(release + flow.url + '?'), flow.id + ' 缺少对应的组合预览')
    const ids = readSnapshot(flow, new URL(link).hash)
    assert(ids, '请检查 README 中的 ' + flow.id + ' 推荐组合')
    const selection = flow.steps.flatMap((step, i) =>
      ids[i] ? [{ title: step.title, choice: step.choices.find((c) => c.id === ids[i]) }] : [],
    )
    // check:skills has already verified the locally pinned archives.
    const { filename, blob } = await bundle(flow, selection, new AbortController().signal, (skill) =>
      readFile('public/downloads/' + skill.id + '.zip'),
    )
    assert(download.endsWith('/' + filename + ')'))
    const data = new Uint8Array(await blob.arrayBuffer())
    await writeFile(dir + '/' + filename, data)
    hashes.push(createHash('sha256').update(data).digest('hex') + '  ' + filename)
  }
  await writeFile(dir + '/SHA256SUMS.txt', hashes.join('\n') + '\n')
  console.log('已生成 ' + flows.length + ' 个 README 推荐组合包与校验清单。')
} finally {
  await vite.close()
}
