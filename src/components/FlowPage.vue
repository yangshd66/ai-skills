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
import {
  flows,
  flowResult,
  startPrompt,
  stepPrompt,
  type Flow,
  type Choice,
  type Selection,
} from '../flows'
import InstallButton from './InstallButton.vue'
import { flowInstallation } from '../installation'
import { readSnapshot, snapshotUrl } from '../sharing'
import ShareMenu from './ShareMenu.vue'
import SkillIcon from './SkillIcon.vue'
const props = defineProps<{ flow: Flow; hash: string }>()
const emit = defineEmits<{ copy: [text: string]; replace: [hash: string] }>()
const flow = props.flow
const snapshot = readSnapshot(flow, props.hash)
const preview = ref(!!snapshot)
const key = 'ai-skills:flow:v1:' + flow.id
const defaults = flow.steps.map((step) => step.choices[0].id)
const persisted = ref(true)
function read() {
  try {
    const saved = JSON.parse(localStorage.getItem(key) || '{}')
    const ids = flow.steps.map((step, i) => {
      const id = saved.ids?.[i]
      if (id === '' && step.optional) return ''
      return step.choices.some((c) => c.id === id) ? id : defaults[i]
    })
    // Older preferences also stored a target tool. Keep only the validated steps.
    if (Object.hasOwn(saved, 'client')) save(ids)
    return ids
  } catch {
    return [...defaults]
  }
}
function save(ids: string[]) {
  try {
    localStorage.setItem(key, JSON.stringify({ ids }))
    persisted.value = true
  } catch {
    persisted.value = false
  }
}
const ids = ref(snapshot === undefined ? read() : (snapshot ?? [...defaults]))
const current = computed(() =>
  flow.steps.map((step, i) => step.choices.find((c) => c.id === ids.value[i])),
)
const shareUrl = computed(() => snapshotUrl(flow, current.value))
const selection = computed<Selection>(() =>
  current.value.flatMap((choice, i) => (choice ? [{ title: flow.steps[i].title, choice }] : [])),
)
const shareSummary = computed(() =>
  [
    flow.material,
    ...selection.value.map(({ choice }) => choice.skill.displayName),
    flowResult(flow, selection.value),
  ].join(' → '),
)
const installPrompt = computed(() => flowInstallation(flow, selection.value))
const starter = computed(() => startPrompt(flow, selection.value))
const dirty = computed(() => ids.value.some((id, i) => id !== defaults[i]))
const busy = ref(false)
const message = ref('')
const error = ref(false)
watch(
  ids,
  (value) => {
    message.value = ''
    if (preview.value) emit('replace', shareUrl.value)
    else save(value)
  },
  { deep: true },
)

function adopt() {
  save(ids.value)
  if (!persisted.value) return
  preview.value = false
  emit('replace', flow.url)
  error.value = false
  message.value = '已存为我的组合。'
}

function select(i: number, choice?: Choice) {
  if (!busy.value) ids.value[i] = choice?.id ?? ''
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
    const { filename, blob } = await bundle(flow, selection.value, signal)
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
    <div v-if="snapshot === null" class="shared-preview" role="alert">
      <p>分享链接中的步骤不完整或已失效。你的组合没有改变。</p>
      <a :href="flow.url" class="text-link">返回我的组合</a>
    </div>
    <div v-else class="flow-layout">
      <article>
        <header>
          <div class="flow-title">
            <h2>
              {{ flow.title }}<small>{{ selection.length }} 步</small>
            </h2>
            <ShareMenu :title="flow.title" :summary="shareSummary" :url="shareUrl" />
          </div>
          <p>{{ flow.prepare }}</p>
          <a class="text-link role-guide-link" :href="'#/roles/' + flow.id"
            >{{ flow.role }} · 查看单项用法与分工建议</a
          >
          <div v-if="preview" class="shared-preview">
            <strong>分享的组合</strong>
            <p>可以改选、安装或下载。存为我的组合后，才会替换本机选择。</p>
            <button class="btn secondary" :disabled="busy" @click="adopt">存为我的组合</button>
            <a :href="flow.url" class="text-link">返回我的组合</a>
            <p v-if="!persisted" role="alert">浏览器未开放存储。请复制链接保留当前组合。</p>
          </div>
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
                  <p>{{ stepPrompt(current[i]!) }}</p>
                  <button class="text-link" @click="$emit('copy', stepPrompt(current[i]!))">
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
              {{ preview ? '分享的组合' : '我的组合' }}<small>{{ selection.length }} 个技能</small>
            </h2>
            <button v-if="dirty" class="text-link" :disabled="busy" @click="ids = [...defaults]">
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
          <div class="mobile-bar">
            <span class="mobile-count">已选 {{ selection.length }} 项</span>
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
          <p class="note">粘贴到常用的 AI 对话中。支持安装时先查重、再补齐，只能聊天时给出分步用法。</p>
          <details class="launch">
            <summary><FileText :size="16" />查看安装提示词 <ChevronDown :size="14" /></summary>
            <pre class="install-preview">{{ installPrompt }}</pre>
          </details>
          <details class="launch">
            <summary><FileText :size="16" />手动导入 ZIP 与开始 <ChevronDown :size="14" /></summary>
            <p>
              解压到空目录，先读《流程指南.md》。检查
              <code>skills/</code>
              下的技能和脚本，按当前工具的项目规则导入所需子目录。只用对话时，可直接复制指南中的示例。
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
              preview
                ? '当前组合尚未存入本机。'
                : persisted
                  ? '选择保存在本机。'
                  : '当前浏览器无法保存选择。'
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
.flow-title,
.shared-preview {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 8px 14px;
}
.flow-title {
  justify-content: space-between;
}
.shared-preview {
  margin-top: 14px;
  padding: 13px 16px;
  border-radius: 8px;
  background: #eff6ff;
  color: #244c86;
}
.shared-preview p {
  flex-basis: 100%;
  margin: 0;
}
.shared-preview .btn {
  font-size: 14px;
  min-height: 34px;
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
.mobile-count {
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
  .mobile-count {
    display: inline;
    font-size: 14px;
    color: #465c79;
    font-weight: 550;
    white-space: nowrap;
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
    flex: 1;
    max-width: 380px;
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
  .mobile-count {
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
  .flow-title {
    gap: 8px;
  }
  .flow-title h2 {
    font-size: 17px;
  }
  .flow-title small {
    display: none;
  }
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
