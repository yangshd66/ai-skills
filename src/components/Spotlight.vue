<script setup lang="ts">
import { computed, ref } from 'vue'
import { ArrowRight, ChevronLeft, ChevronRight, Download } from '@lucide/vue'
import { featured } from '../catalog'
const current = ref(0)
const skill = computed(() => featured[current.value])
function move(n: number) {
  current.value = (current.value + n + featured.length) % featured.length
}
let startX = 0
let startY = 0
function start(e: TouchEvent) {
  startX = e.touches[0].clientX
  startY = e.touches[0].clientY
}
function end(e: TouchEvent) {
  const d = e.changedTouches[0].clientX - startX
  if (Math.abs(d) > 55 && Math.abs(e.changedTouches[0].clientY - startY) < 45) move(d > 0 ? -1 : 1)
}
</script>

<template>
  <section
    v-if="skill"
    class="hero"
    aria-label="编辑精选"
    aria-roledescription="轮播"
    @touchstart.passive="start"
    @touchend.passive="end"
    @keydown.left="move(-1)"
    @keydown.right="move(1)"
  >
    <img
      v-for="(s, i) in featured"
      :key="s.id"
      class="landscape"
      :class="{ shown: i === current }"
      alt=""
      :src="'./art/' + s.id + '.webp'"
      :fetchpriority="i === 0 ? 'high' : 'low'"
    />
    <div class="shade"></div>
    <div class="pitch" :key="skill.id" aria-live="polite">
      <div class="kicker">
        <svg width="21" height="21" viewBox="0 0 16 16" aria-hidden="true" shape-rendering="crispEdges">
          <path
            fill="#ed9230"
            d="M7 1h2v2h1v2h5v3h-2v2h-1v2h1v3h-3v-1H9v-1H7v1H6v1H3v-3h1v-2H3V8H1V5h5V3h1z"
          />
          <path
            fill="#ffda55"
            d="M7 1h2v2h1v2h5v2h-2v1h-1v1h-1v2h1v2h-2v-1H9v-1H7v1H6v1H4v-2h1V9H4V8H3V7H1V5h5V3h1z"
          />
          <path fill="#fff8b1" d="M7 3h1v3H7zM3 6h4v1H3z" /></svg
        >编辑精选
      </div>
      <h1>
        <a :href="skill.url">{{ skill.title }}</a>
      </h1>
      <p>{{ skill.summary }}</p>
      <div class="actions">
        <a :href="skill.url" class="btn primary">查看详情<ArrowRight :size="17" /></a>
        <a :href="skill.zip" :download="skill.id + '.zip'" class="btn glass"
          ><Download :size="17" />下载 ZIP</a
        >
      </div>
    </div>
    <template v-if="featured.length > 1">
      <div class="dots">
        <button
          v-for="(s, i) in featured"
          :key="s.id"
          :aria-label="'切换到 ' + s.title"
          :aria-current="current === i"
          @click="current = i"
        >
          <span></span>
        </button>
      </div>
      <div class="hero-switch">
        <button aria-label="上一个精选技能" @click="move(-1)"><ChevronLeft :size="18" /></button>
        <button aria-label="下一个精选技能" @click="move(1)"><ChevronRight :size="18" /></button>
      </div>
    </template>
  </section>
</template>
