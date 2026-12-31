<script setup lang="ts">
import { computed } from 'vue'
import MarkdownIt from 'markdown-it'
import { FileDown } from '@lucide/vue'
const props = defineProps<{ id: string }>()
const guides = import.meta.glob<string>('../../guides/*.md', {
  query: '?raw',
  import: 'default',
  eager: true,
})
const markdown = new MarkdownIt({ html: false, linkify: false })
markdown.disable('image')
const content = computed(() => guides['../../guides/' + props.id + '.md'])
const html = computed(() => markdown.render(content.value))
</script>
<template>
  <section class="guide-text">
    <div class="guide-top">
      <h2>实操教程</h2>
      <a
        class="text-link"
        :href="'data:text/markdown;charset=utf-8,' + encodeURIComponent(content)"
        :download="id + '-guide.md'"
        ><FileDown :size="16" />下载教程 MD</a
      >
    </div>
    <div class="markdown" v-html="html"></div>
  </section>
</template>
