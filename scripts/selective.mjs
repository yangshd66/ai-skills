// Materialize only approved files for repositories with media, huge archives or export-ignore rules.
import assert from 'node:assert/strict'
import { execFile } from 'node:child_process'
import { createHash } from 'node:crypto'
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { promisify } from 'node:util'
import { zipSync } from 'fflate'
import { github } from './github.mjs'
const run = promisify(execFile)
export const selections = {
  'ConardLi/garden-skills':
    /^(?:LICENSE|skills\/motion-showreel\/.+\.(?:md|css|js|html|sh|json|mjs|npmrc))$/,
  'kajisho5/ffmpeg-skill': /^(?:LICENSE|skills\/ffmpeg-skill\/SKILL\.md)$/,
  'Vincentwei1021/video-shotcraft':
    /^(?:SKILL\.md|LICENSE|agents\/openai\.yaml|references\/.+\.md|template\/TEMPLATE\.md)$/,
  'heygen-com/hyperframes': /^(?:LICENSE|skills\/hyperframes\/.+\.(?:md|mjs|html|woff2|txt))$/,
  'blader/humanizer': /^(?:LICENSE|skills\/humanizer\/SKILL\.md)$/,
}
async function fetchBytes(url, limit) {
  const { stdout } = await run(
    'curl',
    [
      '-fsSL',
      '--retry',
      '2',
      '--retry-all-errors',
      '--connect-timeout',
      '12',
      '--max-time',
      '50',
      '--max-filesize',
      String(limit),
      url,
    ],
    { encoding: 'buffer', maxBuffer: limit },
  )
  return stdout
}
export async function selectiveArchive({ repo, ref }) {
  assert(Object.hasOwn(selections, repo) && /^[a-f0-9]{40}$/.test(ref))
  const cache = '.cache/selected/' + ref
  mkdirSync(cache, { recursive: true })
  const treeFile = cache + '/tree.json'
  const tree = existsSync(treeFile)
    ? JSON.parse(readFileSync(treeFile))
    : await github(`repos/${repo}/git/trees/${ref}?recursive=1`)
  assert(!tree.truncated && tree.sha === ref, repo + ' 提交或目录树不完整')
  if (!existsSync(treeFile)) writeFileSync(treeFile, JSON.stringify(tree))
  const paths = tree.tree.filter((item) => item.type === 'blob' && selections[repo].test(item.path))
  assert(
    paths.length &&
      paths.length <= 500 &&
      paths.reduce((total, file) => total + file.size, 0) <= 100_000_000,
  )
  const files = {}
  const pending = [...paths]
  async function download() {
    while (pending.length) {
      const { path, sha, size, mode } = pending.shift()
      assert(/^[0-9a-f]{40}$/.test(sha) && ['100644', '100755'].includes(mode))
      assert(
        path
          .split('/')
          .every(
            (p) =>
              p &&
              !['.', '..', '__proto__', 'constructor', 'prototype'].includes(p) &&
              !/[\\:\x00-\x1f]/.test(p),
          ),
      )
      const filename = cache + '/' + sha
      const url =
        'https://raw.githubusercontent.com/' +
        repo +
        '/' +
        ref +
        '/' +
        path.split('/').map(encodeURIComponent).join('/')
      const data = existsSync(filename)
        ? readFileSync(filename)
        : await fetchBytes(url, Math.max(size, 1024))
      const actual = createHash('sha1')
        .update('blob ' + data.length + '\0')
        .update(data)
        .digest('hex')
      assert(data.length === size && actual === sha, repo + ' 文件与 Git 对象不一致 ' + path)
      if (!existsSync(filename)) writeFileSync(filename, data)
      files[path] = data
    }
  }
  await Promise.all(Array.from({ length: 6 }, download))
  const prefix = repo.split('/')[1] + '-' + ref + '/'
  return zipSync(Object.fromEntries(paths.map(({ path }) => [prefix + path, files[path]])), {
    level: 0,
  })
}
