<script setup lang="ts">
import { computed, inject } from 'vue'
import { Sparkle } from '@lucide/vue'
import { copyKey, skillInstallation } from '../installation'
import type { Skill } from '../catalog'

const props = defineProps<
  ({ skill: Skill; prompt?: never } | { skill?: never; prompt: string }) & {
    compact?: boolean
    label?: string
  }
>()
const copy = inject(copyKey)!
const text = computed(() => props.prompt ?? skillInstallation(props.skill!))
const name = computed(() => props.label || '复制 AI 安装提示词')
</script>
<template>
  <button
    type="button"
    class="btn ai-install"
    :class="{ compact }"
    :aria-label="compact && skill ? name + ' · ' + skill.displayName : name"
    :title="name + '，粘贴到项目中的 AI 对话，先查重再补齐'"
    @click="copy(text, '提示词已复制，请粘贴到项目的 AI 对话中')"
  >
    <Sparkle :size="compact ? 14 : 16" fill="currentColor" :stroke-width="1.4" aria-hidden="true" />
    <span>{{ compact ? 'AI 安装' : name }}</span>
  </button>
</template>
<style scoped>
.btn.ai-install {
  background: #f8fdfc;
  border-color: #8dcebd;
  color: #235b94;
  min-height: 41px;
  font-weight: 620;
  letter-spacing: 0.02em;
  transition:
    background 0.15s,
    border-color 0.15s;
}
.btn.ai-install:hover,
.btn.ai-install:focus-visible {
  background: #e9f8f4;
  border-color: #50ab96;
  color: #1b517f;
}
.btn.ai-install.compact {
  flex: none;
  min-height: 32px;
  padding: 0 9px;
  gap: 5px;
  font-size: 13px;
  border-radius: 6px;
  letter-spacing: 0;
}
</style>
