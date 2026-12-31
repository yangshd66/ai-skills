<script setup lang="ts">
import type { Skill } from '../catalog'
defineProps<{ skill: Skill }>()
</script>

<template>
  <span
    v-if="skill.tile !== undefined"
    class="skill-icon tile"
    aria-hidden="true"
    :style="{
      backgroundPosition:
        ((skill.tile % 4) * 100) / 3 + '% ' + (Math.floor(skill.tile / 4) * 100) / 3 + '%',
    }"
  ></span>
  <span v-else class="skill-icon fallback" aria-hidden="true"><img src="/cat.svg" alt="" /></span>
</template>

<style scoped>
.skill-icon {
  display: grid;
  place-items: center;
  width: var(--icon-size, 56px);
  aspect-ratio: 1;
  flex: none;
  border-radius: 13px;
  box-shadow: inset 0 0 0 1px #ffffff14;
}
.tile {
  background-image: url('/art/items.webp');
  background-size: 400% 400%;
}
.fallback {
  background: linear-gradient(140deg, #473474, #232043);
}
.fallback img {
  width: 70%;
}
</style>
