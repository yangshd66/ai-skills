<script setup lang="ts">
import { computed, onUnmounted, ref, watch } from 'vue'
import {
  ArrowUpRight,
  Check,
  ChevronDown,
  CircleAlert,
  Copy,
  Download,
  FileText,
  ListChecks,
  LoaderCircle,
  RotateCcw,
} from '@lucide/vue'
import { flows, clients, type Flow, type Choice, type Selection } from '../flows'
import InstallButton from './InstallButton.vue'
import { flowInstallation } from '../installation'
import SkillIcon from './SkillIcon.vue'
const props = defineProps<{ flow: Flow }>()
defineEmits<{ copy: [text: string] }>()
const flow = props.flow
const key = 'ai-skills:flow:v1:' + flow.id
const defaults = flow.steps.map((step) => step.choices[0].id)
function read() {
  try {
    const saved = JSON.parse(localStorage.getItem(key) || '{}')
    const ids = flow.steps.map((step, i) => {
      const id = saved.ids?.[i]
      if (id === '' && step.optional) return ''
      return step.choices.some((c) => c.id === id) ? id : defaults[i]
    })
    return { ids, client: clients.find((c) => c.name === saved.client)?.name || clients[0].name }
  } catch {
    return { ids: [...defaults], client: clients[0].name }
  }
}
const settings = ref(read())
const client = computed(() => clients.find((c) => c.name === settings.value.client)!)
const current = computed(() =>
  flow.steps.map((step, i) => step.choices.find((c) => c.id === settings.value.ids[i])),
)
const selection = computed<Selection>(() =>
  current.value.flatMap((choice, i) => (choice ? [{ title: flow.steps[i].title, choice }] : [])),
)
const installPrompt = computed(() => flowInstallation(flow, client.value, selection.value))
const starter = computed(
  () =>
    client.value.prefix +
    selection.value[0].choice.id +
    ' 请先读项目根目录的《流程指南.md》。我要完成「' +
    flow.title +
    '」，请核对我的材料与依赖，问清缺失条件后只做第一步。每步列出交付文件，等我确认再继续。不要覆盖原件、上传材料或调用付费服务。',
)
const dirty = computed(() => settings.value.ids.some((id, i) => id !== defaults[i]))
const busy = ref(false)
const message = ref('')
const error = ref(false)
const persisted = ref(true)
watch(
  settings,
  (value) => {
    message.value = ''
    try {
      localStorage.setItem(key, JSON.stringify(value))
    } catch {
      persisted.value = false
    }
  },
  { deep: true },
)

function select(i: number, choice?: Choice) {
  if (!busy.value) settings.value.ids[i] = choice?.id ?? ''
}
let controller: AbortController | undefined
onUnmounted(() => controller?.abort())
async function download() {
  if (busy.value) return
  busy.value = true
  error.value = false
  message.value = ''
  controller = new AbortController()
  const signal = controller.signal
  try {
    const { bundle } = await import('../bundle')
    if (signal.aborted) return
    const { filename, blob } = await bundle(flow, selection.value, client.value, starter.value, signal)
    if (signal.aborted) return
    const url = URL.createObjectURL(blob)
    const link = document.createElement('a')
    link.href = url
    link.download = filename
    link.click()
    setTimeout(() => URL.revokeObjectURL(url), 60000)
    message.value = '已生成 ' + filename + '，解压后先看《流程指南.md》。'
  } catch (e) {
    controller.abort()
    error.value = true
    message.value =
      e instanceof Error && /[\u4e00-\u9fff]/.test(e.message)
        ? e.message
        : '暂时无法打包，请检查网络后重试。'
  } finally {
    busy.value = false
  }
}
</script>

<template>
  <div class="flows">
    <div class="flow-heading">
      <h1>流程推荐</h1>
      <p>选择目标，按需要替换技能或跳过可选步骤。</p>
    </div>
    <div class="scenarios" aria-label="选择任务">
      <a
        v-for="f in flows"
        :key="f.id"
        :href="f.url"
        :aria-current="f.id === flow.id ? 'page' : undefined"
        :aria-label="f.title"
      >
        <span :style="{ color: f.color }" class="scene-icon"
          ><component :is="f.icon" :size="23"
        /></span>
        <span class="scene-name"
          ><strong>{{ f.title }}</strong
          ><small>{{ f.role }}</small></span
        >
      </a>
    </div>
    <div class="flow-layout">
      <article>
        <header>
          <h2>
            {{ flow.title }}<small>{{ flow.steps.length }} 步</small>
          </h2>
          <p>{{ flow.prepare }}</p>
          <a class="text-link role-guide-link" :href="'#/roles/' + flow.id"
            >{{ flow.role }} · 查看单项用法与模型分工</a
          >
        </header>
        <div
          v-for="(step, i) of flow.steps"
          class="stage"
          :class="{ skipped: !current[i] }"
          :key="step.title"
        >
          <span class="seq">{{ i + 1 }}</span>
          <div class="stage-head">
            <h3>{{ step.title }}</h3>
            <span v-if="step.choices.length > 1">二选一</span>
            <span v-if="step.optional">可选</span>
            <button
              v-if="step.optional"
              class="optional"
              :disabled="busy"
              :aria-pressed="!!current[i]"
              @click="select(i, current[i] ? undefined : step.choices[0])"
            >
              {{ current[i] ? '跳过此步' : '加入组合' }}
            </button>
          </div>
          <div class="choices" v-if="step.choices.length > 1" role="group" :aria-label="step.title">
            <button
              v-for="c of step.choices"
              :key="c.id"
              :disabled="busy"
              :aria-pressed="current[i]?.id === c.id"
              :aria-label="c.skill.displayName"
              @click="select(i, c)"
            >
              <SkillIcon :skill="c.skill" />
              <span
                ><strong>{{ c.skill.displayName }}</strong
                ><small>{{ c.when }}</small></span
              >
              <span class="tick"><Check v-if="current[i]?.id === c.id" :size="13" /></span>
            </button>
          </div>
          <div class="single" v-else>
            <SkillIcon :skill="step.choices[0].skill" />
            <strong>{{ step.choices[0].skill.displayName }}</strong>
            <small>{{ step.choices[0].when }}</small>
          </div>
          <template v-if="current[i]">
            <p class="handoff">{{ current[i]!.handoff }}</p>
            <div class="stage-links">
              <a class="text-link" :href="current[i]!.skill.url"
                >技能详情 <ArrowUpRight :size="14"
              /></a>
              <details :key="current[i]!.id">
                <summary>示例指令 <ChevronDown :size="14" /></summary>
                <div class="prompt">
                  <p>
                    <b>{{ client.prefix + current[i]!.id }}</b> {{ current[i]!.prompt }}
                  </p>
                  <button
                    class="text-link"
                    @click="$emit('copy', client.prefix + current[i]!.id + ' ' + current[i]!.prompt)"
                  >
                    <Copy :size="14" />复制指令
                  </button>
                </div>
              </details>
            </div>
          </template>
        </div>
        <section class="finish">
          <ListChecks :size="21" />
          <div>
            <h3>交付前检查</h3>
            <p>{{ flow.finish }}</p>
          </div>
        </section>
      </article>
      <aside>
        <section class="bundle">
          <div class="bundle-head">
            <h2>
              我的组合<small>{{ selection.length }} 个技能</small>
            </h2>
            <button
              v-if="dirty"
              class="text-link"
              :disabled="busy"
              @click="settings.ids = [...defaults]"
            >
              <RotateCcw :size="14" />恢复默认
            </button>
          </div>
          <ol>
            <li v-for="{ choice: c } in selection" :key="c.id">
              <a :href="c.skill.url"
                ><SkillIcon :skill="c.skill" />{{ c.skill.displayName }} <ArrowUpRight :size="14"
              /></a>
            </li>
          </ol>
          <div class="client" role="group" aria-label="选择导入工具">
            <button
              v-for="c in clients"
              :key="c.name"
              :disabled="busy"
              :aria-pressed="client.name === c.name"
              @click="settings.client = c.name"
            >
              {{ c.name }}
            </button>
          </div>
          <div class="mobile-bar">
            <label class="mobile-client">
              {{ client.name }}<ChevronDown :size="14" /> · {{ selection.length }} 项
              <select aria-label="组合导入工具" v-model="settings.client" :disabled="busy">
                <option v-for="c in clients" :key="c.name">{{ c.name }}</option>
              </select>
            </label>
            <InstallButton :prompt="installPrompt" :disabled="busy" />
            <button
              class="btn secondary zip-action"
              :disabled="busy"
              @click="download"
              aria-label="下载组合 ZIP"
              title="下载组合 ZIP"
            >
              <LoaderCircle v-if="busy" class="spin" :size="17" /><Download v-else :size="17" />
              <span>{{ busy ? '正在校验和打包…' : '下载组合 ZIP' }}</span>
            </button>
            <p v-if="message" class="result" :class="{ error }" role="status">{{ message }}</p>
          </div>
          <p class="note">
            粘贴到 {{ client.name }} 的项目对话中，AI
            会先查重，再按当前选择补齐。冲突项保留原样，等你确认。
          </p>
          <details class="launch">
            <summary><FileText :size="16" />查看安装提示词 <ChevronDown :size="14" /></summary>
            <pre class="install-preview">{{ installPrompt }}</pre>
          </details>
          <details class="launch">
            <summary><FileText :size="16" />手动导入 ZIP 与开始 <ChevronDown :size="14" /></summary>
            <p>
              解压到空目录，审阅隐藏目录 <code>{{ client.folder }}</code> 中的技能和脚本。用
              {{ client.name }} 打开包含《流程指南.md》的项目文件夹，新建会话。
            </p>
            <div class="prompt">
              <p>{{ starter }}</p>
              <button class="text-link" @click="$emit('copy', starter)">
                <Copy :size="14" />复制开工指令
              </button>
            </div>
          </details>
          <p class="note">
            ZIP 含所选技能、流程指南、{{ flow.template }}和实操教程。依赖需另装，解压后先审阅文件。{{
              persisted ? '选择保存在本机。' : '当前浏览器无法保存选择。'
            }}
          </p>
        </section>
        <section class="conflicts">
          <h2><CircleAlert :size="18" />组合注意事项</h2>
          <ul>
            <li v-for="warning of flow.warnings" :key="warning">{{ warning }}</li>
          </ul>
        </section>
      </aside>
    </div>
  </div>
</template>
<style scoped>
.flows {
  max-width: 1400px;
  margin: auto;
  color: #182c47;
  font-size: 14px;
  line-height: 1.7;
  overflow-wrap: anywhere;
}
h1,
h2,
h3,
strong {
  font-weight: 650;
  line-height: 1.45;
}
h1 {
  font-size: 24px;
}
h2 {
  font-size: 20px;
}
h3 {
  font-size: 17px;
}
p {
  color: var(--muted);
}
.flow-heading,
h2,
.stage-head,
.single,
.bundle-head,
.bundle li a,
summary,
.finish {
  display: flex;
  align-items: center;
  gap: 10px;
}
.flow-heading {
  gap: 18px;
  margin-bottom: 16px;
}
.flow-heading p {
  color: var(--soft);
}
.scenarios,
.flow-layout,
.choices {
  display: grid;
  gap: 16px;
  grid-template-columns: repeat(5, minmax(0, 1fr));
}
.scenarios a,
article,
aside section {
  border: 1px solid var(--border);
  border-radius: 12px;
  background: white;
}
.scenarios a,
.choices button {
  display: flex;
  align-items: flex-start;
  gap: 14px;
  padding: 18px 20px;
  text-align: left;
  position: relative;
}
.scenarios a:hover,
.choices button:hover {
  border-color: #92aed3;
}
.scenarios a[aria-current],
.choices button[aria-pressed='true'] {
  background: #f2f7ff;
  border-color: #78a1dc;
  box-shadow: inset 0 0 0 0.5px #78a1dc;
}
.scenarios strong {
  display: block;
  font-size: 15px;
  margin: 0 0 3px;
}
.scenarios a[aria-current] strong {
  color: var(--blue);
}
.scene-icon {
  width: 36px;
  height: 36px;
  flex: none;
  display: grid;
  place-items: center;
  background: color-mix(in srgb, currentColor 10%, white);
  border-radius: 10px;
}
small {
  display: block;
  color: var(--soft);
  line-height: 1.6;
  font-size: 13px;
  font-weight: 400;
}
.flow-layout {
  grid-template-columns: minmax(0, 1fr) clamp(330px, 28vw, 394px);
  gap: 22px;
  align-items: start;
  margin-top: 20px;
}
article {
  padding: 24px clamp(22px, 2.3vw, 34px);
}
header {
  padding-bottom: 20px;
  border-bottom: 1px solid var(--border);
  margin-bottom: 22px;
}
header p,
.finish p {
  margin-top: 7px;
}
.stage {
  display: flow-root;
  position: relative;
  padding: 0 0 25px 43px;
}
.seq {
  position: absolute;
  top: 1px;
  left: 0;
  width: 27px;
  height: 27px;
  color: var(--blue);
  font-weight: 650;
  background: #e7effd;
  border-radius: 50%;
  display: grid;
  place-items: center;
}
.stage:before {
  content: '';
  position: absolute;
  top: 33px;
  bottom: 4px;
  left: 13px;
  border-left: 1px solid #d6e1f1;
}
.stage-head {
  min-height: 29px;
  margin-bottom: 10px;
}
.stage-head span {
  line-height: 1.65;
  font-size: 12px;
  padding: 0 6px;
  background: #edf1f6;
  color: var(--muted);
  border-radius: 4px;
}
.optional,
.bundle-head button {
  margin-left: auto;
  font-size: 13px;
  color: var(--blue);
}
.optional:hover {
  text-decoration: underline;
}
.choices {
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 12px;
}
.choices button {
  --icon-size: 36px;
  gap: 11px;
  border-radius: 8px;
  border: 1px solid var(--border);
  padding: 13px;
  align-items: center;
  justify-content: flex-start;
}
.choices small {
  margin-top: 2px;
}
.tick {
  display: grid;
  place-items: center;
  margin-left: auto;
  flex: none;
  width: 17px;
  height: 17px;
  border-radius: 50%;
  border: 1px solid #bac6d6;
}
button[aria-pressed='true'] .tick {
  background: var(--blue);
  border-color: var(--blue);
  color: white;
}
.single {
  --icon-size: 28px;
  gap: 9px;
}
.single strong {
  flex: none;
}
.handoff {
  margin-top: 8px;
}
.skipped .seq {
  background: #eff2f6;
  color: var(--soft);
}
.skipped .single {
  color: var(--soft);
  filter: grayscale(1);
}
.stage-links {
  margin-top: 6px;
}
.stage-links a {
  float: right;
  font-size: 13px;
  gap: 4px;
}
summary {
  list-style: none;
  cursor: pointer;
  color: var(--blue);
  width: fit-content;
  font-size: 13px;
  font-weight: 500;
  gap: 5px;
}
summary::-webkit-details-marker {
  display: none;
}
summary svg:last-child {
  transition: transform 0.2s;
}
details[open] > summary svg:last-child {
  transform: rotate(180deg);
}
.prompt {
  padding: 14px 16px;
  background: #f4f7fb;
  margin-top: 9px;
  border-radius: 8px;
  font-size: 14px;
}
.prompt b {
  color: #2b5489;
  font-weight: 600;
}
.prompt button {
  margin-top: 7px;
  font-size: 13px;
}
.finish {
  align-items: flex-start;
  gap: 17px;
  padding-top: 16px;
  border-top: 1px solid var(--border);
}
.finish svg {
  margin: 2px 0 0 3px;
  color: #267664;
}
aside {
  display: grid;
  gap: 16px;
}
aside section {
  padding: 21px 23px;
}
aside h2 {
  font-size: 18px;
}
ol,
ul {
  margin: 0;
  padding: 0;
}
ol {
  list-style: none;
  margin: 12px 0 15px;
}
.bundle li a {
  --icon-size: 26px;
  font-size: 14px;
  color: #354760;
  padding: 5px 0;
}
.bundle li svg {
  margin-left: auto;
  color: #7185a0;
}
.bundle li a:hover {
  color: var(--blue);
}
.mobile-bar {
  display: grid;
  gap: 9px;
}
.mobile-bar .btn {
  width: 100%;
  min-height: 43px;
  font-size: 15px;
}
.result {
  color: #246c5b;
  margin: 9px 0;
  font-size: 13px;
}
.result.error {
  color: #a53627;
}
.launch {
  margin-top: 14px;
}
.launch summary {
  font-size: 14px;
  gap: 7px;
}
.launch > p {
  margin-top: 8px;
  font-size: 13px;
}
.note {
  margin-top: 9px;
  color: var(--soft);
  font-size: 13px;
}
.conflicts svg {
  color: #a56329;
}
ul {
  padding-left: 18px;
  margin-top: 12px;
}
ul li {
  color: var(--muted);
}
ul li + li {
  margin-top: 8px;
}
ul li::marker {
  color: #b87940;
}
.mobile-client {
  display: none;
}
@media (min-width: 941px) {
  aside {
    position: sticky;
    top: 18px;
    max-height: calc(100dvh - 36px);
    overflow-y: auto;
    scrollbar-width: thin;
  }
}
@media (max-width: 1120px) {
  .flow-layout {
    gap: 15px;
  }
  .choices button {
    gap: 8px;
    padding: 10px;
  }
  .choices .skill-icon {
    display: none;
  }
  .single {
    flex-wrap: wrap;
    gap: 5px 9px;
  }
}
@media (max-width: 940px) {
  .flow-layout {
    grid-template-columns: minmax(0, 1fr);
    margin-top: 14px;
  }
  .flows {
    padding-bottom: 60px;
  }
  .scene-icon {
    width: 30px;
    height: 30px;
  }
  .scene-icon svg {
    width: 18px;
  }
  .mobile-bar {
    position: fixed;
    bottom: 0;
    left: 0;
    right: 0;
    z-index: 4;
    display: flex;
    align-items: center;
    justify-content: space-between;
    background: white;
    border-top: 1px solid var(--border);
    box-shadow: 0 -4px 18px #183b6b0a;
    padding: 10px 4% calc(10px + env(safe-area-inset-bottom));
    flex-wrap: wrap;
  }
  .mobile-client {
    display: flex;
    align-items: center;
    gap: 4px;
    position: relative;
    font-weight: 600;
    font-size: 13px;
    min-height: 38px;
  }
  .mobile-client select {
    position: absolute;
    inset: 0;
    width: 100%;
    opacity: 0;
  }
  .mobile-client:focus-within {
    outline: 2px solid var(--blue);
  }
  .mobile-bar .btn {
    width: auto;
    font-size: 14px;
    min-height: 38px;
  }
  .mobile-bar {
    gap: 6px;
  }
  .mobile-bar .ai-install {
    margin-left: auto;
    padding: 0 10px;
    gap: 5px;
  }
  .result {
    width: 100%;
    margin-bottom: 0;
  }
  .stage,
  aside {
    scroll-margin-block: 6rem;
  }
}
@media (max-width: 545px) {
  .zip-action span {
    display: none;
  }
  .mobile-bar .zip-action {
    padding: 0;
    min-width: 36px;
  }
}
@media (max-width: 394px) {
  .mobile-bar .ai-install {
    padding: 0 6px;
    font-size: 13px;
  }
  .mobile-client {
    font-size: 12px;
  }
  .mobile-bar {
    padding-inline: 8px;
  }
}
@media (max-width: 730px) {
  .flow-heading {
    display: block;
    margin-bottom: 12px;
  }
  .flow-heading h1 {
    font-size: 21px;
  }
  .flow-heading p {
    font-size: 13px;
    margin-top: 4px;
  }
  article,
  aside section {
    padding: 18px 15px;
  }
  h2 {
    font-size: 18px;
  }
  h3 {
    font-size: 16px;
  }
  .choices {
    grid-template-columns: 1fr;
    gap: 7px;
  }
  .stage {
    padding-left: 31px;
    padding-bottom: 21px;
  }
  .stage-head {
    gap: 6px;
    margin-bottom: 7px;
  }
  .seq {
    width: 22px;
    height: 22px;
    font-size: 12px;
    top: 3px;
  }
  .stage:before {
    left: 10px;
    top: 29px;
  }
  .single small {
    width: 100%;
  }
  .single strong {
    flex: 1;
  }
  .single {
    --icon-size: 25px;
  }
  .handoff {
    margin-top: 6px;
  }
  .finish {
    gap: 10px;
  }
}
@media (max-width: 416px) {
  .choices small {
    font-size: 12px;
  }
}
@media (max-width: 360px) {
  .stage-head h3 {
    font-size: 15px;
  }
  .stage-head span {
    display: none;
  }
  .mobile-bar .ai-install :deep(svg) {
    display: none;
  }
  .mobile-client {
    font-size: 11px;
    gap: 2px;
  }
}

.role-guide-link {
  margin-top: 7px;
  font-size: 14px;
}
.scenarios {
  gap: 12px;
}
.scenarios a {
  padding: 15px;
  align-items: center;
  gap: 11px;
}
@media (max-width: 1130px) {
  .scenarios a {
    padding: 12px 9px;
    gap: 7px;
  }
  .scenarios strong {
    font-size: 14px;
  }
}
@media (max-width: 940px) {
  .scenarios a {
    flex-direction: column;
    text-align: center;
  }
  .scenarios {
    gap: 6px;
  }
  .scenarios strong {
    font-size: 13px;
  }
  .scenarios small {
    display: none;
  }
}
@media (max-width: 740px) {
  .scenarios {
    grid-template-columns: repeat(6, minmax(0, 1fr));
  }
  .scenarios a {
    grid-column: span 2;
    padding: 9px 2px;
    gap: 5px;
  }
  .scenarios a:nth-child(n + 4) {
    grid-column: span 3;
    flex-direction: row;
    justify-content: center;
  }
  .scenarios strong {
    font-size: 12px;
  }
}
@media (max-width: 370px) {
  .scenarios strong {
    font-size: 11px;
  }
}
</style>
