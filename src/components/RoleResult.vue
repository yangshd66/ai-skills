<script setup lang="ts">
import { computed } from 'vue'
import { ChartBar, ClipboardList, BookOpen, Clapperboard, Ruler } from '@lucide/vue'

const props = defineProps<{ id: string }>()
const examples = {
  product: { icon: ChartBar, title: '下载重试对照实验' },
  developer: { icon: ClipboardList, title: '筛选回归用例' },
  novel: { icon: BookOpen, title: '《末班邮袋》审阅稿' },
  drama: { icon: Clapperboard, title: '《明日邮戳》分镜' },
  mechanical: { icon: Ruler, title: '轴颈测量记录' },
} as const
const example = computed(() =>
  Object.hasOwn(examples, props.id) ? examples[props.id as keyof typeof examples] : undefined,
)

// 离线实验口径见 docs/goal-study.md。
const trials = [
  { plan: '不重试', requests: 8, packages: 1 },
  { plan: '一律重试', requests: 11, packages: 2 },
  { plan: '仅重试 503', requests: 10, packages: 2 },
]
const cases = [
  ['搜索「封面」', 'CAB'],
  ['仅看未完成', 'CB'],
  ['关闭筛选', 'CAB'],
  ['清空搜索', 'CABD'],
]
</script>

<template>
  <figure v-if="example" :class="['result-sheet', id]">
    <figcaption>
      <component :is="example.icon" :size="17" aria-hidden="true" />
      {{ example.title }}
      <span>示例</span>
    </figcaption>

    <template v-if="id === 'product'">
      <table>
        <thead>
          <tr>
            <th scope="col">策略</th>
            <th scope="col">请求次数</th>
            <th scope="col">完整包</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="trial in trials" :key="trial.plan">
            <th scope="row">{{ trial.plan }}</th>
            <td>
              <div class="bar">
                <svg viewBox="0 0 11 1" preserveAspectRatio="none" aria-hidden="true">
                  <rect width="11" height="1" fill="#e7edf4" />
                  <rect :width="trial.requests" height="1" fill="currentColor" />
                </svg>
                {{ trial.requests }}
              </div>
            </td>
            <td>{{ trial.packages }} 份</td>
          </tr>
        </tbody>
      </table>
      <p>同样出两份包，仅重试 503 少发一次。</p>
    </template>

    <table v-else-if="id === 'developer'">
      <thead>
        <tr>
          <th scope="col">操作</th>
          <th scope="col">预期任务顺序</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="[action, order] of cases" :key="action">
          <th scope="row">{{ action }}</th>
          <td>
            <span v-for="task in order" :key="task" class="task" :class="{ done: task === 'A' }">{{
              task
            }}</span>
          </td>
        </tr>
      </tbody>
    </table>

    <template v-else-if="id === 'novel'">
      <div class="chapter">
        <b>第一章　撤站前夜</b>
        <blockquote>
          沈遥抖了抖空邮袋。一封信从<mark>裂开的袋底</mark>掉了出来。<br />
          姐姐的字。可她失踪五年了。
        </blockquote>
      </div>
      <p><strong>伏笔</strong> 留到验看针脚时再解释信的来历。</p>
    </template>

    <ol v-else-if="id === 'drama'" class="shots">
      <li>
        <svg viewBox="0 0 72 128" aria-hidden="true">
          <rect width="72" height="128" fill="#33465a" />
          <path d="M7 0H49V82H7Z" fill="#c0d2d5" />
          <path d="M36 0V72M5 29H50" stroke="#586e80" stroke-width="3" />
          <path d="M15 10L10 18M23 12L13 27M43 42L40 46" stroke="#f0fbff" />
          <path d="M0 128V71L72 54V128Z" fill="#8f6e55" />
          <path d="M0 75L72 58V103L0 117Z" fill="#d9b582" />
          <path d="M33 18H72V66L33 72Z" fill="#25394b" />
          <path d="M36 21H72V63L36 68Z" fill="#415566" />
          <path d="M41 33L71 31V40L41 43Z" fill="#142636" />
          <path d="M36 38L71 35" stroke="#e4b477" stroke-width="2" />
          <path d="M16 90L56 79L64 95L24 102Z" fill="#90614b" />
          <g transform="rotate(-16 35 76)">
            <rect x="15" y="64" width="41" height="24" rx="1" fill="#9f3b3a" />
            <path d="M15 64L35 79L56 64" fill="#cc6250" stroke="#76282c" />
          </g>
          <path d="M26 49L22 58M34 44L30 53" stroke="#fff4cf" stroke-width="1.5" />
        </svg>
        <b>来信落下</b>0–4 秒
      </li>
      <li>
        <svg viewBox="0 0 72 128" aria-hidden="true">
          <rect width="72" height="128" fill="#293e52" />
          <path d="M0 12H49V48H0Z" fill="#566d7a" />
          <path d="M0 20H42V31H0Z" fill="#162a39" />
          <path d="M0 53L72 48V128H0Z" fill="#c5996d" />
          <path d="M0 105L72 76V128H0Z" fill="#937059" />
          <path d="M31 87L19 65L43 42Q60 33 66 54L77 74V111Z" fill="#bb8064" />
          <g transform="rotate(-17 24 66)">
            <rect x="-15" y="42" width="67" height="43" fill="#a83d38" />
            <path d="M-3 63H19M-5 69H11" stroke="#e2a08b" />
            <circle cx="42" cy="52" r="7" fill="#f4ddad" />
          </g>
          <path
            d="M74 102L41 92Q27 87 25 73L29 45Q30 34 39 37Q46 40 44 54L47 63Q57 65 74 79Z"
            fill="#efbe91"
          />
          <path d="M31 47Q31 37 38 39Q43 41 41 49Z" fill="#fbd7b9" />
          <path d="M23 128L47 87L72 99V128Z" fill="#233549" />
          <path d="M43 95L72 109" stroke="#546a77" stroke-width="3" />
        </svg>
        <b>拇指遮戳</b>4–10 秒
      </li>
      <li>
        <svg viewBox="0 0 72 128" aria-hidden="true">
          <rect width="72" height="128" fill="#26394b" />
          <path d="M0 0H72V39L0 16Z" fill="#455c69" />
          <g transform="rotate(-9 35 60)">
            <path d="M-16 22H65V119H-16Z" fill="#a43837" />
            <circle cx="33" cy="54" r="25" fill="#f8e4bd" />
            <g fill="none" stroke="#704130" stroke-width="1.4">
              <circle cx="33" cy="54" r="21" />
              <circle cx="33" cy="54" r="19" stroke-dasharray="1 2" />
              <path d="M14 46H52M14 62H52M-5 83Q11 77 28 84T60 84M-5 88Q11 82 28 89T60 89" />
            </g>
            <text x="33" y="59" text-anchor="middle" font-size="13" font-weight="800" fill="#532c25">
              12.05
            </text>
          </g>
        </svg>
        <b>日期特写</b>10–12 秒
      </li>
    </ol>

    <template v-else-if="id === 'mechanical'">
      <svg class="shaft" viewBox="0 0 212 58" role="img" aria-label="阶梯轴右侧轴颈的 A 截面">
        <g stroke="#40668c" stroke-width="1.4" fill="#eff5fc">
          <path d="M10 21H45V10H111V17H169V23H202V43H169V49H111V56H45V45H10Z" />
          <path d="M45 21V45M111 17V49M169 23V43" />
          <path d="M0 33H212" stroke-dasharray="9 3 2 3" stroke-width="1" />
        </g>
        <path d="M139 15V51" stroke="#1a806c" stroke-width="3" stroke-dasharray="4 2" />
        <text x="139" y="11" text-anchor="middle" font-size="12" font-weight="700" fill="#146957">
          A
        </text>
      </svg>
      <table>
        <thead>
          <tr>
            <th scope="col">同向读数</th>
            <th scope="col">R01</th>
            <th scope="col">R02</th>
            <th scope="col">R03</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <th scope="row">外径 / mm</th>
            <td>19.99</td>
            <td>20.01</td>
            <td>20.00</td>
          </tr>
        </tbody>
      </table>
      <p>A 截面均值 20.00 mm，极差 0.02 mm</p>
    </template>
  </figure>
</template>

<style scoped>
.result-sheet {
  --ink: #254f83;
  margin: 0;
  width: 100%;
  min-width: 0;
  min-height: 202px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: 8px;
  padding: 14px;
  border: 1px solid #d7e0ec;
  border-radius: 10px;
  background: linear-gradient(#fff, #f9fbfe);
  color: #314761;
  font:
    13px/1.5 Inter,
    'PingFang SC',
    'Microsoft Yahei',
    sans-serif;
  font-variant-numeric: tabular-nums;
}
figcaption {
  display: flex;
  align-items: center;
  gap: 6px;
  color: var(--ink);
  font-size: 14px;
  font-weight: 650;
}
figcaption span {
  margin-left: auto;
  font-size: 12px;
  font-weight: 500;
  color: #5d6d81;
}
table {
  width: 100%;
  border-collapse: collapse;
}
th,
td {
  text-align: right;
  padding: 4px 0;
  font-weight: 500;
}
th:first-child {
  text-align: left;
}
thead th {
  color: #5b6b80;
  font-size: 12px;
}
tbody tr {
  border-top: 1px solid #e4ebf3;
}
p {
  color: #175f53;
  font-size: 12px;
}
.product :is(th, td):nth-child(2) {
  width: 44%;
  text-align: left;
}
.bar {
  display: grid;
  grid-template-columns: minmax(0, 1fr) 2em;
  align-items: center;
  text-align: right;
}
.bar svg {
  width: 100%;
  height: 9px;
  color: #7192bf;
  border-radius: 2px;
}
.product tbody tr:last-child :is(th, td) {
  color: #146957;
  font-weight: 650;
}
.product tbody tr:last-child svg {
  color: #218676;
}
.task {
  display: inline-block;
  margin-left: 3px;
  width: 21px;
  border-radius: 4px;
  text-align: center;
  background: #e6effb;
  color: #204f8d;
  font:
    600 13px/21px ui-monospace,
    monospace;
}
.task.done {
  background: #d8f2eb;
  color: #125a4a;
}
.novel {
  --ink: #80522a;
  background: linear-gradient(#fffefa, #fffaf1);
  border-color: #e8dcc8;
}
.chapter {
  font:
    15px/1.75 'Songti SC',
    SimSun,
    serif;
  color: #42382c;
}
.chapter b {
  display: block;
  text-align: center;
  margin-bottom: 5px;
}
mark {
  color: inherit;
  white-space: nowrap;
  background: linear-gradient(transparent 55%, #f5da9d 55%);
}
.novel p {
  padding-top: 7px;
  border-top: 1px dashed #d9c6a8;
  color: #77522b;
}
.shots {
  display: flex;
  justify-content: space-evenly;
  gap: 5px;
  margin: 0;
  padding: 0;
  list-style: none;
  color: #566478;
  text-align: center;
  font-size: 12px;
}
.shots svg {
  display: block;
  width: min(63px, 100%);
  border-radius: 4px;
}
.shots li {
  margin: 0;
  min-width: 0;
  line-height: 1.55;
  color: inherit;
}
.chapter blockquote {
  background: none;
  border: 0;
  padding: 0;
  font: inherit;
  color: inherit;
  margin: 0;
}
.shots b {
  display: block;
  margin-top: 5px;
  color: #243e5f;
  font-size: 13px;
}
.shaft {
  width: 100%;
  height: 54px;
}
</style>
