<script setup lang="ts">
import { computed, nextTick, onMounted, onUnmounted, provide, ref, watch, watchEffect } from 'vue'
import { ArrowLeft, ArrowUpRight, Search, X } from '@lucide/vue'
import { refresh, vote, recordView } from './feedback'
import { repository, skills, submitUrl } from './catalog'
import { flows } from './flows'
import { roles } from './roles'
import DeveloperTools from './components/DeveloperTools.vue'
import { developerTools } from './developerTools'
import RolePage from './components/RolePage.vue'
import FlowPage from './components/FlowPage.vue'
import Directory from './components/Directory.vue'
import Detail from './components/Detail.vue'
import InstallButton from './components/InstallButton.vue'
import { copyKey } from './installation'
import InstallGuide from './components/InstallGuide.vue'
import GitMark from './components/GitMark.vue'

const key = 'ai-skills:bookmarks:v1'
function bookmarks(): string[] {
  try {
    const ids = JSON.parse(localStorage.getItem(key) || '[]')
    return skills.filter((s) => Array.isArray(ids) && ids.includes(s.id)).map((s) => s.id)
  } catch {
    return []
  }
}
const saved = ref(bookmarks())
const query = ref('')
const route = ref(location.hash || '#/')
const back = ref('#/')
const showingList = computed(() =>
  ['#/', '#/favorites', '#/ranking', '#/new', '#/douyin'].includes(route.value),
)
const activeDirectory = computed(() => (showingList.value ? route.value : back.value))
const flowVisit = ref(0)
const flow = computed(
  () =>
    flows.find((f) => f.url === route.value.split('?')[0]) ??
    (route.value === '#/flows' ? flows[0] : undefined),
)
const role = computed(
  () => roles.find((r) => r.url === route.value) ?? (route.value === '#/roles' ? roles[0] : undefined),
)
const tool = computed(
  () =>
    developerTools.find((t) => t.url === route.value) ??
    (route.value === '#/tools' ? developerTools[0] : undefined),
)
const overview = computed(() => showingList.value || !!flow.value || !!role.value)
const skill = computed(() => skills.find((s) => s.url === route.value))
const guide = computed(() => route.value === '#/guide')
const directory = ref<InstanceType<typeof Directory>>()
const search = ref<HTMLInputElement>()
const toast = ref('')
let timer: ReturnType<typeof setTimeout>
function notify(text: string) {
  clearTimeout(timer)
  toast.value = text
  timer = setTimeout(() => (toast.value = ''), 2200)
}
async function like(id: string) {
  const result = await vote(id)
  if (result) notify(result)
}
function toggle(id: string) {
  const remove = saved.value.includes(id)
  saved.value = remove ? saved.value.filter((item) => item !== id) : [...saved.value, id]
  try {
    localStorage.setItem(key, JSON.stringify(saved.value))
    notify(remove ? '已取消收藏' : '已添加到我的收藏')
  } catch {
    notify('浏览器未开放存储，收藏仅在本次页面有效')
  }
}
const manual = ref<HTMLDialogElement>()
const contents = ref<HTMLTextAreaElement>()
const copyText = ref('')
const exampleSkill = skills.find((s) => s.id === 'frontend-design')!
async function copy(text: string, notice = '已复制到剪贴板') {
  try {
    await navigator.clipboard.writeText(text)
    notify(notice)
  } catch {
    copyText.value = text
    await nextTick()
    manual.value?.showModal()
    contents.value?.select()
  }
}
provide(copyKey, copy)
let offset = 0
let searching = false
// Editing a received combination keeps this page mounted and its back link current.
function replaceFlow(hash: string) {
  history.replaceState(history.state, '', hash)
  route.value = back.value = hash
}
async function navigate() {
  const old = route.value
  const next = location.hash || '#/'
  if (overview.value) {
    back.value = old
    offset = window.scrollY
  }
  route.value = next
  if (flow.value) flowVisit.value++
  const restore = next === back.value && overview.value
  if (showingList.value && !restore && !searching) directory.value?.reset()
  searching = false
  if (overview.value) back.value = next
  await nextTick()
  window.scrollTo(0, restore ? offset : 0)
}
function home() {
  directory.value?.reset()
  offset = 0
  window.scrollTo(0, 0)
}
function clearSearch() {
  query.value = ''
  search.value?.blur()
}
function onSearch(event: Event) {
  if (/^#\/(roles|flows)/.test(back.value) || flow.value || role.value) {
    directory.value?.reset()
    back.value = '#/'
    searching = true
  }
  query.value = (event.target as HTMLInputElement).value
  if (!showingList.value) {
    offset = 0
    location.hash = back.value
  }
  window.scrollTo(0, 0)
}
function shortcut(e: KeyboardEvent) {
  if (
    !manual.value?.open &&
    e.key === '/' &&
    !e.metaKey &&
    !e.ctrlKey &&
    !e.altKey &&
    document.activeElement !== search.value
  ) {
    e.preventDefault()
    search.value?.focus()
  }
}
function syncBookmarks(e: StorageEvent) {
  if (e.key === key || e.key === null) saved.value = bookmarks()
}
watch(
  skill,
  (s) => {
    if (s) void recordView(s.id)
  },
  { immediate: true },
)
watchEffect(() => {
  const name =
    skill.value?.title ||
    (tool.value && tool.value.name + ' · 研发工具') ||
    (role.value && role.value.name + ' · 角色指南') ||
    flow.value?.title ||
    (route.value === '#/douyin'
      ? '抖音选品'
      : route.value === '#/new'
        ? '本期上新'
        : route.value === '#/ranking'
          ? '人气排行'
          : guide.value
            ? '安装指南'
            : route.value === '#/favorites'
              ? '我的收藏'
              : '发现实用的 AI 技能')
  document.title = name + ' · AI Skills'
})
onMounted(() => {
  history.scrollRestoration = 'manual'
  void refresh()
  window.addEventListener('focus', refresh)
  window.addEventListener('hashchange', navigate)
  window.addEventListener('keydown', shortcut)
  window.addEventListener('storage', syncBookmarks)
})
onUnmounted(() => {
  clearTimeout(timer)
  window.removeEventListener('focus', refresh)
  window.removeEventListener('hashchange', navigate)
  window.removeEventListener('keydown', shortcut)
  window.removeEventListener('storage', syncBookmarks)
})
</script>

<template>
  <header class="top">
    <div class="wrap nav-wrap">
      <a href="#/" class="brand" @click="home"
        ><img src="/mark.svg" alt="" width="38" height="34" />AI Skills</a
      >
      <nav aria-label="主导航">
        <a href="#/" :aria-current="route === '#/' ? 'page' : undefined" @click="home">技能库</a>
        <a href="#/roles" aria-label="角色指南" :aria-current="role || tool ? 'page' : undefined"
          >角色<span>指南</span></a
        >
        <a href="#/flows" aria-label="流程推荐" :aria-current="flow ? 'page' : undefined"
          >流程<span>推荐</span></a
        >
        <a href="#/new" :aria-current="['#/new', '#/douyin'].includes(route) ? 'page' : undefined"
          >本期上新</a
        >
        <a href="#/ranking" :aria-current="route === '#/ranking' ? 'page' : undefined">人气排行</a>
        <a href="#/favorites" :aria-current="route === '#/favorites' ? 'page' : undefined">我的收藏</a>
        <a href="#/guide" :aria-current="guide ? 'page' : undefined">安装指南</a>
      </nav>
      <label class="search">
        <Search :size="18" />
        <input
          ref="search"
          placeholder="搜索技能、作者或使用场景"
          aria-label="搜索技能、作者、标签"
          :value="showingList ? query : ''"
          @input="onSearch"
          @keydown.esc="clearSearch"
        />
        <button v-if="query && showingList" aria-label="清空搜索" @click="query = ''">
          <X :size="16" />
        </button>
        <kbd v-else>/</kbd>
      </label>
      <a
        class="github"
        :href="repository"
        aria-label="去 GitHub 为项目点 Star"
        target="_blank"
        rel="noopener"
        ><GitMark /><span>GitHub Star</span><ArrowUpRight :size="15"
      /></a>
    </div>
  </header>
  <main class="wrap">
    <div v-show="showingList">
      <Directory
        ref="directory"
        :query="query"
        :ranking="activeDirectory === '#/ranking'"
        :latest="activeDirectory === '#/new'"
        :promoted="activeDirectory === '#/douyin'"
        @like="like"
        @search="query = $event"
        :saved="saved"
        :favorites="activeDirectory === '#/favorites'"
        @toggle="toggle"
        @clear="query = ''"
      />
    </div>
    <DeveloperTools v-if="tool" :tool="tool" :back="back" @copy="copy" />
    <RolePage v-else-if="role" :key="role.id" :role="role" @copy="copy" />
    <FlowPage
      v-else-if="flow"
      :key="flowVisit"
      :flow="flow"
      :hash="route"
      @replace="replaceFlow"
      @copy="copy"
    />
    <Detail
      v-else-if="skill"
      :key="skill.id"
      :skill="skill"
      :saved="saved.includes(skill.id)"
      :back="back"
      @toggle="toggle(skill.id)"
      @like="like"
      @copy="copy"
    />
    <div v-else-if="guide" class="reading guide">
      <a class="back" :href="back"
        ><ArrowLeft :size="17" />返回{{
          back.startsWith('#/roles') ? '角色指南' : back.startsWith('#/flows') ? '流程推荐' : '技能库'
        }}</a
      >
      <article class="story">
        <h1>安装指南</h1>
        <h2>把安装交给 AI</h2>
        <p>
          在技能卡片点「AI 安装」，或在详情页、流程页点「复制 AI 安装提示词」。粘贴到常用的 AI
          对话中，直接发送即可。下面用
          <a class="text-link" :href="exampleSkill.url">Frontend Design</a> 试一次。
        </p>
        <InstallButton class="guide-install" :skill="exampleSkill" />
        <p>
          如果 AI
          能操作项目，它会按提示检查当前工具支持的安装方式，先复用已有技能，只补缺项。遇到同名冲突或定制版时保留原件。完成后核对实际路径与验证结果。
        </p>
        <p>
          如果只能聊天，同一份提示词会让 AI
          整理出所需材料、步骤和预期结果。复制本身不会访问或修改你的电脑。需要手动安装时，按照下面的步骤操作。
        </p>
        <section>
          <h2>1. 手动下载并检查</h2>
          <p>
            从详情页下载独立 ZIP，解压到临时目录。对照页面上的上游版本和 SHA-256
            校验值，阅读技能说明和脚本，确认是否需要安装依赖、联网、写文件或调用付费服务。仅启用你信任的内容。
          </p>
        </section>
        <section>
          <h2>2. 导入技能目录</h2>
          <InstallGuide @copy="copy" />
        </section>
        <section>
          <h2>3. 试用与更新</h2>
          <p>
            从详情页复制示例，替换成自己的任务，在测试项目中检查结果。找不到技能时，请检查是否重复嵌套了目录，并重新启动客户端。
          </p>
          <p>
            更新前先备份现有技能，比较新旧文件和权限，再替换整个目录。停用时将相应技能目录移出技能文件夹，重开会话即可。站内取消收藏不会改动本地文件。
          </p>
        </section>
      </article>
    </div>
    <section v-else-if="!showingList" class="empty">
      <h1>未找到这个页面</h1>
      <a href="#/" class="btn primary">返回技能库</a>
    </section>
  </main>
  <footer>
    <div class="wrap foot">
      <span>AI Skills · {{ skills.length }} 个技能</span
      ><a :href="submitUrl" target="_blank" rel="noopener">推荐技能<ArrowUpRight :size="14" /></a
      ><a :href="repository + '/blob/main/README.md'" target="_blank" rel="noopener"
        >关于项目<ArrowUpRight :size="14"
      /></a>
    </div>
  </footer>
  <dialog ref="manual" class="manual-copy" aria-labelledby="manual-heading" @close="copyText = ''">
    <h2 id="manual-heading">手动复制</h2>
    <p>浏览器未允许自动复制。文本已选中，请使用系统的复制操作。</p>
    <textarea
      ref="contents"
      readonly
      :value="copyText"
      aria-label="待复制内容"
      @focus="contents?.select()"
    />
    <div class="actions">
      <button class="btn secondary" @click="contents?.select()">全选文本</button>
      <button class="btn primary" @click="manual?.close()">关闭</button>
    </div>
  </dialog>
  <div role="status" class="toast" v-show="toast">{{ toast }}</div>
</template>
