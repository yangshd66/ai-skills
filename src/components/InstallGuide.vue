<script setup lang="ts">
import { ref, computed } from 'vue'
import { ArrowUpRight, Copy } from '@lucide/vue'
const props = withDefaults(defineProps<{ id?: string }>(), { id: 'frontend-design' })
defineEmits<{ copy: [text: string] }>()
const tools = [
  { name: 'Codex', folder: '.agents/skills/', url: 'https://developers.openai.com/codex/skills/' },
  { name: 'Claude Code', folder: '.claude/skills/', url: 'https://code.claude.com/docs/en/skills' },
]
const target = ref(tools[0])
const path = computed(() => target.value.folder + props.id + '/SKILL.md')
</script>

<template>
  <div class="installer">
    <div class="client">
      <button
        v-for="tool in tools"
        :key="tool.name"
        :aria-pressed="target.name === tool.name"
        @click="target = tool"
      >
        {{ tool.name }}
      </button>
    </div>
    <p v-if="id === 'short-drama-director'">
      这是多目录套装。先在空白测试项目里审阅文件。打开解压后含有 WIKI_INDEX.md 的目录，将其中的总控、10
      个引擎、说明和脚本一起放入
      <code>{{ target.folder }}</code>，不要再套一层文件夹，也不要覆盖已有文件。
    </p>
    <p v-else>
      解压 ZIP，先检查说明、脚本和权限。把整个 <code>{{ id }}</code> 目录放进项目的
      <code>{{ target.folder }}</code> 文件夹，确认入口路径如下。
    </p>
    <button class="snippet" title="复制入口路径" @click="$emit('copy', path)">
      <code>{{ path }}</code><Copy :size="15" />
    </button>
    <p>
      在项目中打开 {{ target.name }} 的新会话，输入
      <code>{{ target.name === 'Codex' ? '$' : '/' }}{{ id }}</code> 并描述任务。
    </p>
    <a class="text-link" :href="target.url" target="_blank" rel="noopener"
      >{{ target.name }} 官方指南 <ArrowUpRight :size="15"
    /></a>
  </div>
</template>
