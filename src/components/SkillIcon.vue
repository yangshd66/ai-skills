<script setup lang="ts">
import type { Skill } from '../catalog'
defineProps<{ skill: Skill }>()
</script>
<template>
  <span class="skill-icon" aria-hidden="true" :style="{ color: skill.color }">
    <component :is="skill.icon" :stroke-width="1.85" />
  </span>
</template>
<style scoped>
.skill-icon {
  display: grid;
  place-items: center;
  flex: none;
  width: var(--icon-size, 46px);
  aspect-ratio: 1;
  border-radius: 11px;
  background: color-mix(in srgb, currentColor 10%, white);
}
.skill-icon svg {
  width: 55%;
  height: 55%;
}
</style>
