<script setup lang="ts">
import { computed, ref } from 'vue'
import {
  ArrowRight,
  ArrowUpRight,
  CircleCheck,
  CodeXml,
  FileInput,
  FileText,
  Film,
  FolderOpen,
  LayoutTemplate,
  ListChecks,
  Network,
  Table2,
  Waypoints,
} from '@lucide/vue'
import type { Skill } from '../catalog'
import type { Flow } from '../flows'
import outcomes from '../outcomes.json'
const props = defineProps<{ skill: Skill; flows: Flow[]; partner?: Skill }>()
const story = computed(() => outcomes[props.skill.id as keyof typeof outcomes])
const outputIcon = computed(() => {
  const output = story.value[2]
  if (/图|画布/.test(output)) return Network
  if (/表|工作簿/.test(output)) return Table2
  if (/清单|记录|验收|计划|问题单/.test(output)) return ListChecks
  if (/工程|代码|脚本|测试/.test(output)) return CodeXml
  if (/视频|片头|短片|镜头/.test(output)) return Film
  if (/页|海报|片|稿/.test(output)) return LayoutTemplate
  return FileText
})
const paths = [
  ['首次成功', '更新订单', '发货一次'],
  ['重复通知', '订单已支付', '不再发货'],
  ['签名无效', '拒绝请求', '订单不变'],
]
const active = ref(1)
const partnerUse: Record<string, string> = {
  archify: '要对照一次代码变更',
  'archify-pr': '先确认已安装制图核心',
  'blender-camera-framing': '先确认场景读取工具',
  'blender-core': '需要逐帧检查构图',
  'novel-outline': '把大纲中的角色整理成档案',
  'novel-script': '缺少分集大纲时先用',
  'novel-storyboard': '需要补齐台词时先用',
  'ffmpeg-skill': '还需要网页动效时',
  hyperframes: '还需要裁切与合并时',
}
</script>

<template>
  <figure class="outcome-map" aria-label="从输入到交付的使用流程">
    <div class="path">
      <div class="input">
        <span><FileInput />输入材料</span><b>{{ story[0] }}</b>
      </div>
      <ArrowRight class="arrow" aria-hidden="true" />
      <div class="task">
        <span><component :is="skill.icon" />技能处理</span><b>{{ story[1] }}</b>
      </div>
      <ArrowRight class="arrow" aria-hidden="true" />
      <div class="result">
        <span><component :is="outputIcon" />交付成果</span><b>{{ story[2] }}</b>
      </div>
    </div>
    <div v-if="skill.id === 'archify'" class="branches">
      <div role="group" aria-label="切换示例中的支付回调">
        <b>支付回调示例</b>
        <button
          v-for="([title], i) of paths"
          :key="title"
          @click="active = i"
          :aria-pressed="i === active"
        >
          {{ title }}
        </button>
      </div>
      <div class="route" aria-live="polite">
        <span>支付平台</span><ArrowRight /> <span>{{ paths[active][1] }}</span><ArrowRight />
        <strong>{{ paths[active][2] }}</strong>
      </div>
    </div>
    <figcaption v-else>
      <span><CircleCheck :size="16" />成品示例</span>
      <div>{{ story[3] }}</div>
    </figcaption>
    <div v-if="flows.length || partner" class="pairing">
      <template v-if="flows.length">
        <span><Waypoints :size="16" />组合使用</span>
        <a v-for="f in flows" :key="f.id" :href="'#/roles/' + f.id">
          {{ f.role }}流程图 <ArrowUpRight :size="14" />
        </a>
      </template>
      <template v-else-if="partner">
        <span><FolderOpen :size="16" />{{ partnerUse[skill.id] || '配套参考' }}</span>
        <a :href="partner.url">{{ partner.displayName }} <ArrowUpRight :size="14" /></a>
      </template>
    </div>
  </figure>
</template>

<style scoped>
.outcome-map {
  margin: 19px 0 0;
  container-type: inline-size;
}
.path {
  display: grid;
  grid-template-columns: minmax(0, 1fr) 5% minmax(0, 1.1fr) 5% minmax(0, 1fr);
  align-items: center;
}
.path div {
  display: flex;
  gap: 9px;
  flex-direction: column;
  align-self: stretch;
  align-items: center;
  justify-content: center;
  padding: 14px 10px;
  border-radius: 10px;
  border: 1px solid var(--border);
  background: #f5f7fb;
  color: #526687;
}
.path .task {
  border-color: #bcd2f6;
  background: #eef5ff;
  color: #225cb5;
}
.path .result {
  border-color: #b9e1d6;
  background: #eef9f5;
  color: #146955;
}
.path span,
figcaption span,
.pairing span,
.pairing a,
.route,
.branches div {
  display: flex;
  align-items: center;
  gap: 7px;
}
.path span {
  font-size: 13px;
  font-weight: 560;
}
.path b {
  font-size: clamp(14px, 2cqw, 16px);
  color: #1e3655;
  text-align: center;
  line-height: 1.5;
  text-wrap: balance;
}
.path svg {
  width: 20px;
  height: 20px;
}
.path .arrow,
.route svg {
  justify-self: center;
  color: #7693b9;
  max-width: 85%;
}
figcaption,
.pairing,
.branches {
  margin-top: 12px;
  display: flex;
  align-items: baseline;
  gap: 8px 14px;
  font-size: 14px;
  color: #334965;
}
figcaption,
.branches {
  background: #fafbfd;
  border-radius: 8px;
  border: 1px solid #e3e9f1;
  padding: 13px 17px;
  line-height: 1.75;
}
figcaption span,
.pairing span {
  flex: none;
  font-weight: 580;
  color: #445a76;
}
figcaption span svg {
  color: #167566;
}
.pairing {
  flex-wrap: wrap;
  font-size: 13px;
  align-items: center;
}
.pairing a {
  font-weight: 550;
  color: var(--blue);
  gap: 2px;
}
.pairing a:hover {
  text-decoration: underline;
}
.branches {
  display: block;
}
.branches div {
  flex-wrap: wrap;
}
.branches b {
  margin-right: auto;
  font-size: 14px;
  color: #304969;
}
.branches button {
  font-size: 13px;
  padding: 3px 10px;
  border: 1px solid var(--border);
  color: #4d6180;
  border-radius: 6px;
  background: white;
}
.branches button[aria-pressed='true'] {
  color: var(--blue);
  border-color: #b1c9f5;
  background: #ebf2fe;
  font-weight: 650;
}
.branches button:hover {
  border-color: #547db2;
}
.branches .route {
  display: grid;
  grid-template-columns: 1fr 8% 1fr 8% 1fr;
  margin-top: 13px;
  text-align: center;
  font-size: 14px;
  gap: 0;
}
.route span,
.route strong {
  border: 1px solid #dbe3ef;
  border-radius: 6px;
  padding: 6px 3px;
  background: white;
}
.route svg {
  width: 21px;
}
.route strong {
  background: #e9f7f3;
  color: #146955;
  border-color: #c7e7dd;
}
@container (max-width:545px) {
  .path {
    grid-template-columns: 100%;
    gap: 0;
  }
  .path div {
    flex-direction: row;
    justify-content: start;
    padding: 9px 12px;
    gap: 15px;
  }
  .path b {
    font-size: 14px;
    text-align: left;
  }
  .path span {
    flex: none;
    font-size: 12px;
  }
  .path svg {
    width: 17px;
    height: 17px;
  }
  .path .arrow {
    transform: rotate(90deg);
    height: 14px;
    justify-self: start;
    margin-left: 13px;
  }
  figcaption {
    display: grid;
    gap: 4px;
  }
  figcaption,
  .branches {
    padding: 10px 12px;
  }
  .branches b {
    width: 100%;
  }
  .branches .route {
    font-size: 12px;
  }
  .branches button {
    font-size: 12px;
    padding: 3px 7px;
  }
}
</style>
