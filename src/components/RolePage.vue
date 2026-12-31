<script setup lang="ts">
import { computed, ref } from 'vue'
import {
  Download,
  ArrowUpRight,
  Copy,
  BookOpenCheck,
  Route,
  ArrowRight,
  FolderInput,
  PackageCheck,
  MessagesSquare,
  CircleCheck,
  FileText,
} from '@lucide/vue'
import { developerTools } from '../developerTools'
import { roles, type Role } from '../roles'
import { repository } from '../catalog'
import InstallButton from './InstallButton.vue'
import { stepPrompt } from '../flows'
import { flowInstallation } from '../installation'
import RoleResult from './RoleResult.vue'
import ShareMenu from './ShareMenu.vue'
import SkillIcon from './SkillIcon.vue'
const props = defineProps<{ role: Role }>()
defineEmits<{ copy: [text: string] }>()
const active = ref(0)
const memory = 'ai-skills:role-step:' + props.role.id
try {
  const last = sessionStorage.getItem(memory)
  const index = props.role.flow.steps.findIndex((s) => s.choices[0].id === last)
  if (index >= 0) active.value = index
} catch {
  /* Storage is optional. */
}
function focusStep(index: number) {
  active.value = index
  try {
    sessionStorage.setItem(memory, current.value.id)
  } catch {
    /* Keep working in memory. */
  }
}
const step = computed(() => props.role.flow.steps[active.value])
const current = computed(() => step.value.choices[0])
const review = computed(
  () =>
    props.role.tasks.map(([name, task]) => name + '\n' + task).join('\n\n') + '\n\n' + props.role.check,
)
</script>

<template>
  <div class="catalog by-role">
    <aside class="sidebar role-nav">
      <h2>选择角色</h2>
      <div aria-label="按角色浏览" role="group">
        <a
          v-for="r in roles"
          :key="r.id"
          :href="r.url"
          :aria-current="role.id === r.id ? 'page' : undefined"
        >
          <component :is="r.flow.icon" :size="19" />{{ r.name }}
        </a>
      </div>
    </aside>
    <div class="workspace">
      <header>
        <h1>{{ role.name }}</h1>
        <p>{{ role.headline }}</p>
        <ShareMenu
          :url="role.url"
          :title="role.name + ' · ' + role.flow.title"
          :summary="role.flow.summary"
        />
      </header>
      <section class="path-box">
        <h2><Route />{{ role.flow.title }}<small>选择步骤，查看技能和交接方式</small></h2>
        <div class="nodes" role="group" aria-label="查看步骤交接">
          <div class="endpoint">
            <FolderInput :size="23" /><span>输入</span><strong>{{ role.flow.material }}</strong>
          </div>
          <button
            v-for="(s, i) in role.flow.steps"
            :key="s.title"
            :aria-pressed="i === active"
            :class="{ branch: s.optional }"
            :title="s.choices[0].skill.displayName"
            @click="focusStep(i)"
          >
            <ArrowRight class="connector" :size="18" aria-hidden="true" />
            <span
              ><component :is="s.choices[0].skill.icon" :size="18" />{{
                s.optional ? '可选' : '0' + (i + 1)
              }}</span
            >
            <strong>{{ s.title }}</strong>
            <small>{{ s.output }}</small>
          </button>
          <div class="endpoint final">
            <ArrowRight class="connector" :size="18" aria-hidden="true" />
            <PackageCheck :size="23" /><span>交付</span><strong>{{ role.flow.result }}</strong>
          </div>
        </div>
        <div class="role-columns">
          <div class="lesson" aria-live="polite">
            <a :href="current.skill.url"
              ><SkillIcon :skill="current.skill" />{{ current.skill.displayName }}
              <ArrowUpRight :size="16"
            /></a>
            <p><b>何时用</b>{{ current.when }}</p>
            <p><b>交接</b>{{ current.handoff }}</p>
            <p v-if="step.choices.length > 1">
              <b>替换</b>{{ step.choices[1].when }}，可改用
              <a :href="step.choices[1].skill.url">{{ step.choices[1].skill.displayName }}</a>。
            </p>
            <details :key="current.id">
              <summary>查看示例指令</summary>
              <p>{{ stepPrompt(current) }}</p>
              <button class="text-link" @click="$emit('copy', stepPrompt(current))">
                <Copy :size="15" />复制本步示例
              </button>
            </details>
          </div>
          <RoleResult :id="role.id" />
        </div>
        <div class="role-install">
          <InstallButton :prompt="flowInstallation(role.flow)" label="复制主线 AI 安装提示词" />
          <a :href="role.flow.url" class="btn primary"><Download :size="17" />自选步骤与下载</a>
        </div>
      </section>
      <h2><BookOpenCheck /> 单独使用 <small>有明确任务，选一项就够了</small></h2>
      <div class="individuals">
        <article v-for="{ skill, question, why } in role.cards" :key="skill.id" class="solo">
          <h3>{{ question }}</h3>
          <p>{{ why }}</p>
          <div>
            <a :href="skill.url"><SkillIcon :skill="skill" />{{ skill.displayName }}</a>
            <InstallButton compact :skill="skill" />
            <a
              :href="skill.zip"
              :download="skill.id + '.zip'"
              :aria-label="'下载 ' + skill.displayName"
              title="下载单项 ZIP"
              ><Download :size="17"
            /></a>
          </div>
        </article>
      </div>
      <div class="tool-matches" v-if="role.id === 'developer'">
        <a href="#/tools">研发工具怎么选 <ArrowUpRight :size="15" /></a>
        <a v-for="tool in developerTools" :href="tool.url" :key="tool.id">{{ tool.name }}</a>
      </div>
      <div class="advice">
        <section class="model-box">
          <h2><MessagesSquare />任务分工建议</h2>
          <p>{{ role.reason }}</p>
          <p>一个 AI 可以分步完成，需要独立复核时再开一个对话。</p>
          <div v-for="[title, task] of role.tasks" :key="title">
            <h3>{{ title }}</h3>
            <p>{{ task }}</p>
          </div>
          <h3><CircleCheck :size="16" /> 人工确认</h3>
          <p>{{ role.check }}</p>
          <button class="text-link" @click="$emit('copy', review)">
            <Copy :size="15" />复制分工说明
          </button>
          <small>交接时只提供必要的材料，先去除敏感信息。</small>
        </section>
      </div>
      <section v-if="role.id === 'product'" class="trial">
        <h2><FileText />决策练习 · 下载失败都该自动重试吗？</h2>
        <p>
          先用
          <a href="#/skill/project-goals">Frank Chu 的 Project Goals</a>
          定下底线，任何文件校验不通过都不能出包。再按
          <a href="#/skill/empirical-research">Dan McAteer 的 Empirical Research</a>
          找反例。如果只重试服务暂时不可用的请求，能否达到同样的结果？
        </p>
        <div class="readings">
          <strong>不重试 <span>1 份完整包 · 8 次请求</span></strong>
          <strong>一律重试一次 <span>2 份完整包 · 11 次请求</span></strong>
          <strong>仅对 503 重试一次 <span>2 份完整包 · 10 次请求</span></strong>
        </div>
        <p>
          在四种离线情境里，两个重试方案都只救回了那次短暂故障。持续校验失败时，一律重试多发了一次请求。这个结果支持优先验证
          503 重试，无法预测线上用户的成功率。
        </p>
        <p>
          两位作者的仓库都有 <code>empirical-research</code>。本组合只放 Dan 的版本，读取你已确认的
          <code>GOALS.md</code>，避免同名覆盖。
        </p>
        <a :href="repository + '/blob/main/docs/goal-study.md'" target="_blank" rel="noopener"
          >查看试验步骤与复现脚本</a
        >
      </section>
    </div>
  </div>
</template>
<style scoped>
.role-nav {
  padding-bottom: 14px;
}
.role-nav a {
  height: 44px;
  gap: 11px;
  padding: 0 14px;
  border-radius: 7px;
  color: #425571;
  font-weight: 530;
  font-size: 15px;
}
.role-nav a + a {
  margin-top: 4px;
}
.role-nav a:is(:hover, [aria-current]) {
  background: var(--pale);
  color: var(--blue);
}
.workspace header,
h2,
h3,
.solo > div,
.solo a,
.lesson > a {
  display: flex;
  align-items: center;
  gap: 9px;
}
.workspace header {
  gap: 6px 17px;
  margin-bottom: 17px;
  flex-wrap: wrap;
}
.workspace header p {
  flex: 1;
}
.path-box {
  margin-bottom: 24px;
  container-type: inline-size;
}
h1 {
  font-size: 25px;
  color: #142943;
  line-height: 1.4;
}
h2 {
  font-size: 18px;
  margin-bottom: 13px;
}
h2 svg {
  width: 20px;
  color: var(--blue);
}
small {
  color: var(--soft);
  font-weight: 400;
  font-size: 14px;
}
p {
  font-size: 15px;
  line-height: 1.75;
  color: var(--muted);
}
.individuals,
.role-columns,
.readings {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 16px;
}
.solo,
.workspace section {
  background: white;
  border: 1px solid var(--border);
  border-radius: 12px;
  padding: 20px;
}
.solo {
  display: flex;
  flex-direction: column;
}
h3 {
  font-size: 16px;
  line-height: 1.55;
  font-weight: 650;
}
.solo p {
  margin: 7px 0 14px;
  flex: 1;
}
.solo > div {
  border-top: 1px solid #e8edf4;
  padding-top: 13px;
  justify-content: space-between;
}
a {
  color: var(--blue);
}
.solo a:first-child,
.lesson > a {
  --icon-size: 32px;
  font-size: 14px;
  font-weight: 620;
  color: #263d5c;
  line-height: 1.45;
}
.solo a:first-child:hover,
.lesson > a:hover {
  color: var(--blue);
}
.solo a:last-child {
  height: 32px;
  width: 34px;
  flex: none;
  justify-content: center;
  background: #edf4ff;
  border-radius: 6px;
}
.solo a:last-child:hover {
  background: var(--pale);
}
.role-columns {
  grid-template-columns: minmax(0, 1.65fr) minmax(285px, 1fr);
  gap: 16px;
}
.workspace section {
  padding: 23px;
}
.workspace section h2 {
  margin-bottom: 7px;
}
.model-box {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 4px 25px;
}
.model-box > :not(div) {
  grid-column: 1/-1;
}
.model-box h3 {
  margin-top: 17px;
  font-size: 15px;
  color: #264f86;
}
.model-box p {
  margin-top: 4px;
  font-size: 14px;
}
.model-box button {
  font-size: 14px;
  margin: 15px 0;
}
.model-box small {
  display: block;
  border-top: 1px solid var(--border);
  padding-top: 12px;
  font-size: 13px;
}
.advice {
  margin: 20px 0;
}
.nodes {
  display: flex;
  gap: 21px;
  margin: 17px 0;
}
.nodes > * {
  display: flex;
  flex: 1 1 0;
  flex-direction: column;
  position: relative;
  justify-content: center;
  align-items: center;
  min-width: 0;
  text-align: center;
  border: 1px solid #c7d7ec;
  border-radius: 9px;
  padding: 12px 3px;
  line-height: 1.4;
  color: #224062;
}
.nodes > .endpoint {
  background: #f3f6fa;
  border-color: #e2e9f1;
  color: #475f80;
}
.nodes > .final {
  background: #eaf8f5;
  border-color: #bbe2d9;
  color: #116656;
}
.nodes span {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  margin-bottom: 8px;
  font-weight: 600;
  font-size: 12px;
  color: #496d9f;
}
.nodes .endpoint span {
  margin: 4px 0;
  color: inherit;
}
.nodes strong {
  font-size: clamp(13px, 1.32cqw, 15px);
  font-weight: 620;
  text-wrap: balance;
}
.nodes small {
  margin-top: 4px;
  font-size: 12px;
  color: #536983;
}
.nodes .branch {
  border-style: dashed;
  border-color: #a3b8d2;
}
.nodes .branch span {
  color: #636b80;
}
.nodes .connector {
  position: absolute;
  top: calc(50% - 9px);
  left: -20.5px;
  color: #7794b7;
}
.nodes button:hover {
  background: #edf4ff;
  border-color: #79a1db;
}
.nodes button[aria-pressed='true'] {
  background: #235fb6;
  color: white;
  border-color: #225baf;
  box-shadow: 0 3px 7px #1d458618;
}
.nodes button[aria-pressed='true'] :is(span, small) {
  color: #eff6ff;
}
.nodes button[aria-pressed='true']:after {
  content: '';
  position: absolute;
  bottom: -7px;
  width: 12px;
  height: 12px;
  background: inherit;
  transform: rotate(45deg);
}
@container (max-width: 850px) {
  .nodes {
    gap: 15px;
  }
  .nodes .connector {
    width: 13px;
    left: -15px;
  }
  .nodes strong {
    font-size: 13px;
  }
}
@container (max-width: 725px) {
  .nodes {
    display: grid;
    grid-template-columns: 100%;
    gap: 9px;
  }
  .nodes > * {
    flex-direction: row;
    align-items: center;
    justify-content: start;
    gap: 6px;
    padding: 8px 9px;
    text-align: left;
  }
  .nodes span,
  .nodes .endpoint span {
    margin: 0;
  }
  .nodes span {
    min-width: 48px;
    gap: 5px;
  }
  .nodes .endpoint span {
    min-width: 22px;
  }
  .nodes .endpoint svg:not(.connector) {
    width: 18px;
    height: 18px;
  }
  .nodes .connector {
    left: 12px;
    top: -12px;
    transform: rotate(90deg);
    height: 13px;
  }
  .nodes button[aria-pressed='true']:after {
    display: none;
  }
  .nodes small {
    margin: 0 0 0 auto;
    text-align: right;
  }
  .role-columns {
    grid-template-columns: minmax(0, 1fr);
    gap: 10px;
  }
}
.lesson {
  background: #f5f8fc;
  padding: 16px 18px;
  border-radius: 9px;
  border: 1px solid #e3ebf5;
}
.lesson > a {
  width: fit-content;
  --icon-size: 30px;
  margin-bottom: 8px;
  font-size: 16px;
}
.lesson p {
  font-size: 14px;
  margin-top: 6px;
}
.lesson b {
  font-size: 13px;
  display: inline-block;
  color: #38557d;
  min-width: 53px;
}
.lesson summary {
  margin-top: 12px;
  font-size: 14px;
  cursor: pointer;
  color: var(--blue);
}
.lesson button {
  margin-top: 13px;
  font-size: 14px;
}
.solo .ai-install {
  margin-left: auto;
}
.solo > div {
  gap: 7px;
  flex-wrap: wrap;
}
.solo > div > a:first-child {
  flex: 1 1 135px;
}
.role-install {
  margin-top: 17px;
  display: flex;
  gap: 9px;
  flex-wrap: wrap;
}
.path-box .primary {
  width: fit-content;
  color: white;
}
.trial p {
  margin: 11px 0;
}
.trial a:hover,
.lesson p a:hover {
  text-decoration: underline;
}
.readings {
  margin: 16px 0;
}
.readings strong {
  display: flex;
  flex-wrap: wrap;
  gap: 4px 14px;
  background: #f4f7fb;
  padding: 14px;
  border-radius: 7px;
  font-size: 14px;
}
.readings span {
  font-weight: 500;
  color: #38557d;
}
@media (max-width: 1200px) {
  .individuals {
    gap: 10px;
  }
  .solo {
    padding: 15px;
  }
  .role-nav a {
    padding: 0 9px;
  }
}
@media (max-width: 940px) {
  .role-nav {
    padding: 0;
  }
  .role-nav > div {
    display: flex;
    gap: 6px;
  }
  .role-nav a {
    flex: 1;
    justify-content: center;
    background: white;
    border: 1px solid var(--border);
    font-size: 14px;
    gap: 6px;
  }
  .role-nav a + a {
    margin: 0;
  }
}
@media (max-width: 760px) {
  .role-nav a {
    flex-direction: column;
    font-size: 12px;
    white-space: nowrap;
    gap: 4px;
    height: 62px;
    padding: 3px;
  }
  .individuals,
  .readings,
  .model-box {
    display: grid;
    grid-template-columns: minmax(0, 1fr);
  }
  .workspace header p {
    order: 3;
    flex-basis: 100%;
    font-size: 14px;
  }
  .workspace header {
    justify-content: space-between;
    margin-bottom: 14px;
  }
  h1 {
    font-size: 21px;
  }
  h2 {
    font-size: 16px;
    gap: 6px;
    flex-wrap: wrap;
  }
  h2 small {
    font-size: 13px;
  }
  .solo,
  .workspace section {
    padding: 15px;
  }
  .solo p {
    margin: 4px 0 9px;
    font-size: 14px;
  }
  .solo > div {
    padding-top: 9px;
  }
  .solo a:first-child {
    --icon-size: 26px;
  }
  .lesson {
    padding: 13px;
  }
  .readings {
    gap: 7px;
  }
  .readings strong {
    padding: 10px;
    justify-content: space-between;
  }
  .role-install .btn {
    width: 100%;
  }
}
@media (max-width: 375px) {
  .role-nav > div {
    display: grid;
    grid-template-columns: 1fr 1.18fr repeat(3, 1fr);
    gap: 3px;
  }
  .role-nav a {
    font-size: 11px;
    white-space: normal;
    text-align: center;
    line-height: 1.3;
  }
}
</style>
