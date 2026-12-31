<script setup lang="ts">
import { ref, shallowRef, computed } from 'vue'
import { FileText, FolderOpen, X } from '@lucide/vue'
import type { Skill } from '../catalog'
const props = defineProps<{ skill: Skill }>()
const modal = ref<HTMLDialogElement>()
const files = shallowRef<Record<string, Uint8Array>>({})
const entry = props.skill.id === 'short-drama-director' ? 'short-drama-director/SKILL.md' : 'SKILL.md'
const selected = ref(entry)
const error = ref(false)
const loading = ref(false)
const paths = computed(() => Object.keys(files.value))
const text = computed(() => {
  const bytes = files.value[selected.value]
  if (!bytes) return ''
  if (bytes.byteLength > 1024 * 1024) return '文件超过 1 MB，请在本地查看。'
  if (bytes.includes(0)) return '二进制文件，请在本地查看。'
  try {
    return new TextDecoder('utf-8', { fatal: true }).decode(bytes)
  } catch {
    return '当前文件无法按 UTF-8 文本展示。'
  }
})

async function show() {
  modal.value?.showModal()
  if (paths.value.length || loading.value) return
  error.value = false
  loading.value = true
  try {
    const [response, { unzipSync }] = await Promise.all([fetch(props.skill.zip), import('fflate')])
    if (!response.ok) throw new Error()
    const bytes = await response.arrayBuffer()
    const digest = await crypto.subtle.digest('SHA-256', bytes)
    const hash = Array.from(new Uint8Array(digest), (b) => b.toString(16).padStart(2, '0')).join('')
    if (hash !== props.skill.sha256) throw new Error()
    const prefix = props.skill.id + '/'
    const zip = unzipSync(new Uint8Array(bytes), {
      filter: (file) => file.name.startsWith(prefix) && !file.name.endsWith('/'),
    })
    const entries = Object.entries(zip).map(
      ([name, contents]) => [name.slice(prefix.length), contents] as const,
    )
    files.value = Object.fromEntries(
      entries.sort(([a], [b]) =>
        a === b ? 0 : a === entry ? -1 : b === entry ? 1 : a.localeCompare(b),
      ),
    )
  } catch {
    error.value = true
  } finally {
    loading.value = false
  }
}
</script>

<template>
  <button class="btn secondary preview" @click="show"><FolderOpen :size="17" />查看文件</button>
  <dialog ref="modal" aria-labelledby="preview-title" @click.self="modal?.close()">
    <div class="package">
      <header>
        <h2 id="preview-title"><FileText />{{ skill.title }}</h2>
        <button aria-label="关闭文件预览" @click="modal?.close()"><X :size="21" /></button>
      </header>
      <p v-if="loading" class="message">正在读取并校验 ZIP…</p>
      <p v-else-if="error" class="message">
        无法读取或校验下载包。请确认使用 HTTPS 或 localhost 后重试。
      </p>
      <div v-else class="browser">
        <div class="files">
          <button
            v-for="path in paths"
            :key="path"
            @click="selected = path"
            :aria-pressed="path === selected"
          >
            {{ path }}
          </button>
        </div>
        <select v-model="selected" aria-label="选择包内文件">
          <option v-for="path in paths" :key="path">{{ path }}</option>
        </select>
        <pre :key="selected" tabindex="0">{{ text }}</pre>
      </div>
      <footer>{{ skill.files }} 个文件 · 仅预览文本，脚本不会运行</footer>
    </div>
  </dialog>
</template>

<style scoped>
:global(body:has(dialog[open])) {
  overflow: hidden;
}
dialog {
  background: #fff;
  border: 1px solid #d9e1eb;
  padding: 0;
  width: min(1020px, 94vw);
  max-width: 96vw;
  border-radius: 16px;
  color: #15223b;
}
dialog::backdrop {
  background: #040409bd;
  backdrop-filter: blur(5px);
}
header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 15px;
  padding: 14px 21px;
}
header h2 {
  margin: 0;
  font-size: 18px;
}
header button {
  padding: 6px;
  border-radius: 7px;
}
.message {
  padding: 32px 21px;
}
.browser {
  display: grid;
  grid-template-columns: minmax(160px, 28%) minmax(0, 1fr);
  height: min(65dvh, 680px);
  background: #f8fafd;
}
.files,
pre {
  overflow: auto;
  overscroll-behavior: contain;
}
.files {
  padding: 13px;
  background: #eef3f9;
}
.files button {
  padding: 9px 12px;
  border-radius: 6px;
  justify-content: start;
  width: 100%;
  text-align: left;
  font-size: 13px;
  color: #455972;
  overflow-wrap: anywhere;
}
.files button:hover,
header button:hover {
  background: #dde6f3;
  color: #15223b;
}
.files button[aria-pressed='true'] {
  color: #194e9b;
  background: #d8e8ff;
}
select {
  display: none;
}
pre {
  font:
    14px/1.75 'SFMono-Regular',
    Consolas,
    monospace;
  white-space: pre-wrap;
  overflow-wrap: anywhere;
  padding: 20px 26px;
  color: #24324a;
  margin: 0;
}
pre:focus-visible {
  outline-offset: -2px;
}
footer {
  margin: 0;
  padding: 11px 21px;
  font-size: 13px;
  color: #596c88;
}
@media (max-width: 660px) {
  .browser {
    display: flex;
    flex-direction: column;
  }
  .files {
    display: none;
  }
  select {
    margin: 12px 16px 0;
    display: block;
    padding: 8px;
    font-size: 14px;
    border-radius: 7px;
    background: #e7edf7;
    color: #15223b;
  }
  pre {
    font-size: 12px;
    padding: 15px 17px;
  }
  header h2 {
    font-size: 15px;
  }
}
</style>
