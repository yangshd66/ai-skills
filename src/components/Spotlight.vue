<script setup lang="ts">
import { featured, promotedIds } from '../catalog'
import { CircleHelp } from '@lucide/vue'
defineEmits<{ rules: [] }>()
</script>
<template>
  <section class="spot" aria-label="精选案例">
    <div class="section-head">
      <h2>精选案例</h2>
      <a class="spot-new" href="#/douyin"
        >抖音选品 <span>{{ promotedIds.length }}</span></a
      >
      <button class="rule-link" @click="$emit('rules')"><CircleHelp :size="15" />推荐规则</button>
    </div>
    <div class="covers">
      <a v-for="cover in featured" :key="cover.id" class="cover" :href="cover.item.url">
        <img :src="'./covers/' + cover.art + '.webp'" alt="" />
        <span class="cover-cat">{{ cover.item.category }}</span>
        <div class="cover-text">
          <strong>{{ cover.title }}</strong><span>{{ cover.desc }}</span>
        </div>
      </a>
    </div>
  </section>
</template>
