<script setup lang="ts">
import { shallowRef } from 'vue'
import { ArrowUpRight, GalleryHorizontal } from '@lucide/vue'

const examples = [
  {
    label: '慢请求分析',
    file: 'explainer-p99-zh.png',
    alt: 'Archify 官方中文示例，用延迟分布和排查路径说明 P99 变慢的原因',
    url: 'https://archify.si/cases/explainer/p99-tail-latency.html',
  },
  {
    label: '工具调用链',
    file: 'archify-demo-reach.png',
    alt: 'Archify 官方英文示例，选中 Planner 节点，追踪受影响的下游组件',
    url: 'https://archify.si/gallery/artifacts/agent-tool-call.workflow.html?theme=dark&present=1#focus=planner&reach=downstream',
  },
]
const current = shallowRef(examples[0])
</script>

<template>
  <section class="archify-gallery">
    <h2><GalleryHorizontal />Archify 官方示例</h2>
    <div role="group" aria-label="切换官方示例">
      <button
        v-for="demo in examples"
        :key="demo.file"
        :aria-pressed="current === demo"
        @click="current = demo"
      >
        {{ demo.label }}
      </button>
    </div>
    <a :href="current.url" class="demo" target="_blank" rel="noopener">
      <img :src="'./examples/archify/' + current.file" :alt="current.alt" />
      打开交互演示 <ArrowUpRight :size="15" />
    </a>
    <a
      class="credit"
      target="_blank"
      rel="noopener"
      :href="
        'https://github.com/tt-a1i/archify/blob/4e9bcf344738873b4ae4601aee8be5a47262ddfa/docs/assets/' +
        current.file
      "
    >
      原图 © tt-a1i / Archify
    </a>
  </section>
</template>

<style scoped>
.archify-gallery div {
  display: flex;
  gap: 5px;
  margin-bottom: 12px;
  background: #f0f4fa;
  padding: 4px;
  border-radius: 7px;
}
button {
  flex: 1;
  font-size: 14px;
  min-height: 32px;
  color: var(--muted);
  border-radius: 5px;
}
button[aria-pressed='true'] {
  background: white;
  color: var(--blue);
  font-weight: 600;
  box-shadow: 0 1px 4px #1939651a;
}
.demo {
  display: block;
  color: var(--blue);
  font-weight: 550;
  font-size: 14px;
}
.demo:hover,
.credit:hover {
  text-decoration: underline;
}
.demo svg {
  vertical-align: middle;
}
img {
  display: block;
  width: 100%;
  aspect-ratio: 16/9;
  object-fit: contain;
  margin-bottom: 10px;
  border-radius: 5px;
  border: 1px solid var(--border);
}
.credit {
  font-size: 12px;
  color: var(--soft);
}
</style>
