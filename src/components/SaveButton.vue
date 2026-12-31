<script setup lang="ts">
import { Bookmark } from '@lucide/vue'
import { computed } from 'vue'
const props = defineProps<{ title: string; saved: boolean; full?: boolean }>()
defineEmits<{ toggle: [] }>()
const label = computed(() => (props.saved ? '取消收藏 ' : '收藏 ') + props.title)
</script>

<template>
  <button
    class="save"
    :class="{ saved, 'btn secondary': full }"
    :aria-label="label"
    :title="label"
    :aria-pressed="saved"
    @click="$emit('toggle')"
  >
    <Bookmark :size="19" :fill="saved ? 'currentColor' : 'none'" />
    <template v-if="full">{{ saved ? '已收藏' : '收藏' }}</template>
  </button>
</template>
