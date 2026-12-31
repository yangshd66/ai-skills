import type { Skill } from './catalog'

// Both previews and project exports must use the exact bytes in the release manifest.
export async function verifiedZip(skill: Skill, signal?: AbortSignal) {
  const response = await fetch(skill.zip, { signal })
  if (!response.ok) throw new Error('下载失败')
  const bytes = await response.arrayBuffer()
  if (bytes.byteLength !== skill.size) throw new Error('大小不符')
  const digest = await crypto.subtle.digest('SHA-256', bytes)
  const hash = Array.from(new Uint8Array(digest), (b) => b.toString(16).padStart(2, '0')).join('')
  if (hash !== skill.sha256) throw new Error('校验失败')
  return new Uint8Array(bytes)
}
