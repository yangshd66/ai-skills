<script setup lang="ts">
import { computed, inject, onMounted, onUnmounted, ref, useId } from 'vue'
import { ChevronDown, FileCode2, Link2, MessageSquareText } from '@lucide/vue'
import { copyKey } from '../installation'
import { shareText } from '../sharing'

const props = defineProps<{ title: string; summary: string; url: string }>()
const text = computed(() => shareText(props.title, props.summary, props.url))
const copy = inject(copyKey)!
const menuId = useId()
const root = ref<HTMLElement>()
const more = ref<HTMLButtonElement>()
const open = ref(false)
const left = ref(false)
const above = ref(false)

function toggle() {
  const rect = root.value!.getBoundingClientRect()
  left.value = rect.right < 220
  above.value = rect.bottom + 120 > window.innerHeight && rect.top > 120
  open.value = !open.value
}
function close() {
  if (!open.value) return
  open.value = false
  more.value?.focus({ preventScroll: true })
}
function write(value: string, notice: string) {
  close()
  void copy(value, notice)
}
function outside(event: Event) {
  if (!root.value?.contains(event.target as Node)) open.value = false
}
onMounted(() => {
  document.addEventListener('pointerdown', outside)
  document.addEventListener('focusin', outside)
})
onUnmounted(() => {
  document.removeEventListener('pointerdown', outside)
  document.removeEventListener('focusin', outside)
})
</script>

<template>
  <div ref="root" class="share" @keydown.esc="close">
    <button type="button" class="share-link" @click="write(text.link, '已复制分享链接')">
      <Link2 :size="16" />复制链接
    </button>
    <button
      ref="more"
      type="button"
      class="share-more"
      aria-label="更多分享方式"
      title="更多分享方式"
      :aria-expanded="open"
      :aria-controls="menuId"
      @click="toggle"
    >
      <ChevronDown :size="16" />
    </button>
    <div v-show="open" :id="menuId" class="share-options" :class="{ left, above }">
      <button type="button" @click="write(text.recommendation, '已复制推荐文案')">
        <MessageSquareText :size="16" />复制推荐文案
      </button>
      <button type="button" @click="write(text.markdown, '已复制 GitHub Markdown')">
        <FileCode2 :size="16" />复制 GitHub Markdown
      </button>
    </div>
  </div>
</template>

<style scoped>
.share {
  padding: 0;
  position: relative;
  display: inline-flex;
  min-height: 36px;
  background: white;
  border: 1px solid #cbd9eb;
  border-radius: 7px;
  color: #2c5999;
  font-size: 14px;
  line-height: 1.5;
  font-weight: 550;
  white-space: nowrap;
}
.share button {
  gap: 6px;
}
.share-link {
  flex: 1;
  padding: 0 11px;
  border-radius: 6px 0 0 6px;
}
.share-more {
  width: 35px;
  border-left: 1px solid #d9e3f0;
  border-radius: 0 6px 6px 0;
}
.share button:is(:hover, :focus-visible, [aria-expanded='true']) {
  color: var(--blue);
  background: #f0f6ff;
}
.share-options {
  position: absolute;
  right: 0;
  top: calc(100% + 6px);
  z-index: 6;
  display: grid;
  width: 208px;
  border-radius: 9px;
  padding: 5px;
  background: white;
  border: 1px solid var(--border);
  box-shadow: 0 6px 22px #1b355b1a;
}
.share-options.left {
  left: 0;
  right: auto;
}
.share-options.above {
  top: auto;
  bottom: calc(100% + 6px);
}
.share-options button {
  color: #314868;
  font-size: 13px;
  font-weight: 500;
  justify-content: flex-start;
  padding: 9px 10px;
  border-radius: 5px;
}
</style>
