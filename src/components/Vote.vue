<script setup lang="ts">
import { ThumbsUp, LoaderCircle } from '@lucide/vue'
import { busy, liked, state, stats } from '../feedback'
import { compact, type Skill } from '../catalog'
defineProps<{ skill: Skill; full?: boolean }>()
defineEmits<{ like: [id: string] }>()
</script>
<template>
  <button
    class="vote"
    :class="{ 'btn secondary': full }"
    :aria-label="(liked[skill.id] ? '取消点赞 ' : '点赞 ') + skill.displayName"
    :title="liked[skill.id] ? '取消点赞' : '觉得好用？点个赞'"
    :aria-pressed="!!liked[skill.id]"
    :disabled="busy[skill.id]"
    @click="$emit('like', skill.id)"
  >
    <LoaderCircle v-if="busy[skill.id]" class="spin" :size="16" /><ThumbsUp
      v-else
      :size="16"
      :fill="liked[skill.id] ? 'currentColor' : 'none'"
    />
    <span v-if="full">{{ liked[skill.id] ? '已赞' : '点赞' }}</span>
    <span>{{ state === 'ready' ? compact(stats[skill.id].likes) : '–' }}</span>
  </button>
</template>
