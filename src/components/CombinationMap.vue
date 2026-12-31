<script setup lang="ts">
import { ref, computed } from 'vue'
import { ArrowDown, ArrowUpRight, Waypoints } from '@lucide/vue'
import type { Flow } from '../flows'
import { snapshotUrl } from '../sharing'
import RoleResult from './RoleResult.vue'
import SkillIcon from './SkillIcon.vue'
const props = defineProps<{ flows: Flow[]; id: string }>()
const active = ref(0)
const flow = computed(() => props.flows[active.value])
// Include this exact skill, even when it replaces a default or is an optional step.
const choices = computed(() =>
  flow.value.steps.map(
    (step) =>
      step.choices.find((c) => c.id === props.id) ?? (step.optional ? undefined : step.choices[0]),
  ),
)
const url = computed(() => snapshotUrl(flow.value, choices.value))
const route = computed(() =>
  choices.value.flatMap((c, i) => (c ? [{ skill: c.skill, action: flow.value.steps[i].title }] : [])),
)
</script>

<template>
  <section class="combination-map">
    <h2><Waypoints />推荐搭配</h2>
    <div class="switch" v-if="flows.length > 1" role="group" aria-label="切换搭配场景">
      <button v-for="(f, i) in flows" :key="f.id" @click="active = i" :aria-pressed="i === active">
        {{ f.role }}
      </button>
    </div>
    <div class="chain" aria-live="polite">
      <div
        class="chain-step"
        v-for="({ skill, action }, i) of route"
        :key="skill.id"
        :class="{ here: skill.id === id }"
      >
        <ArrowDown class="next" v-if="i" :size="15" />
        <SkillIcon :skill="skill" />
        <div>
          <small>{{ action }}</small>
          <strong v-if="skill.id === id">{{ skill.displayName }}</strong>
          <a v-else :href="skill.url">{{ skill.displayName }} <ArrowUpRight :size="13" /></a>
        </div>
        <span v-if="skill.id === id">当前</span>
      </div>
    </div>
    <a class="btn secondary" :href="url">查看组合与安装 <ArrowUpRight :size="16" /></a>
    <RoleResult :id="flow.id" />
  </section>
</template>

<style scoped>
.result-sheet {
  margin-top: 16px;
}
.switch {
  display: flex;
  gap: 6px;
  margin: 0 0 13px;
}
.switch button {
  font-size: 13px;
  font-weight: 550;
  padding: 4px 10px;
  border-radius: 6px;
  color: var(--soft);
  background: #f4f6fa;
}
.switch button[aria-pressed='true'] {
  color: var(--blue);
  background: #e5efff;
}
.chain-step {
  display: flex;
  align-items: center;
  gap: 10px;
  border: 1px solid #e0e7f0;
  border-radius: 8px;
  padding: 8px 10px;
  position: relative;
  line-height: 1.5;
  --icon-size: 31px;
}
.chain-step + .chain-step {
  margin-top: 16px;
}
.next {
  position: absolute;
  top: -16px;
  left: 18px;
  color: #7492b7;
}
.chain-step small {
  display: block;
  color: var(--soft);
  font-size: 12px;
}
.chain-step a {
  color: #213e66;
  font-size: 14px;
  font-weight: 560;
}
.chain-step a:hover {
  text-decoration: underline;
  color: var(--blue);
}
.chain-step a svg {
  vertical-align: middle;
}
.here {
  background: #f2f7ff;
  border-color: #a6c2f3;
  color: #1b55aa;
}
.here > span:last-child {
  margin-left: auto;
  flex: none;
  font-size: 12px;
}
.combination-map .btn {
  width: 100%;
  margin-top: 14px;
  color: var(--blue);
  font-size: 14px;
}
</style>
