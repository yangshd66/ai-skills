<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import {
  Bookmark,
  ChartNoAxesColumn,
  ArrowRight,
  UsersRound,
  ChevronDown,
  CircleHelp,
  Download,
  Flame,
  Eye,
  FolderPlus,
  LayoutGrid,
  List,
  SearchX,
  X,
  PackageOpen,
  Star,
} from '@lucide/vue'
import {
  categories,
  categoryNames,
  skills,
  compact,
  hot,
  starTier,
  starTitle,
  submitUrl,
  selection,
  promotedIds,
  evidenceCount,
  repository,
  type Category,
  type Skill,
} from '../catalog'
import { state, stats, recommendations, preview, refresh } from '../feedback'
import edition from '../latest.json'
import { flows } from '../flows'
import { developerTools } from '../developerTools'
import { roles } from '../roles'
import GitMark from './GitMark.vue'
import InstallButton from './InstallButton.vue'
import Vote from './Vote.vue'
import SaveButton from './SaveButton.vue'
import SkillIcon from './SkillIcon.vue'
import Spotlight from './Spotlight.vue'
const props = defineProps<{
  saved: string[]
  favorites: boolean
  ranking: boolean
  promoted: boolean
  latest: boolean
  query: string
}>()
const emit = defineEmits<{
  toggle: [id: string]
  clear: []
  like: [id: string]
  search: [word: string]
}>()
const category = ref<Category | ''>('')
const stage = ref('')
const sort = ref('综合推荐')
const list = ref(false)
const rules = ref<HTMLDialogElement>()
const tags = ['大纲', '分镜', 'React', '架构图', 'PPT', 'PDF', 'Blender', '小红书', 'Obsidian']
const terms = computed(() => props.query.toLowerCase().trim().split(/\s+/).filter(Boolean))
const suggested = computed(() => {
  if (props.favorites || props.ranking || props.promoted || props.latest) return []
  if (terms.value.length)
    return flows.filter(
      (f) =>
        (!category.value || category.value === f.category) &&
        terms.value.every((word) => f.search.includes(word)),
    )
  return flows.filter((f) => f.category === category.value && !stage.value)
})
const toolMatches = computed(() => {
  if (
    props.favorites ||
    props.ranking ||
    props.promoted ||
    props.latest ||
    stage.value ||
    (category.value && category.value !== '代码研发')
  )
    return []
  if (!terms.value.length) return category.value === '代码研发' ? developerTools : []
  return developerTools.filter((tool) => terms.value.every((word) => tool.search.includes(word)))
})
const collection = computed(() =>
  props.promoted
    ? skills
        .filter((s) => promotedIds.includes(s.id))
        .sort((a, b) => promotedIds.indexOf(a.id) - promotedIds.indexOf(b.id))
    : props.latest
      ? skills.filter((s) => edition.ids.includes(s.id))
      : skills,
)
const selectionCategories = computed(() => new Set(collection.value.map((s) => s.category)))
const base = computed(() =>
  collection.value.filter(
    (s) =>
      (!props.favorites || props.saved.includes(s.id)) &&
      terms.value.every((word) => s.search.includes(word)),
  ),
)
const count = (name: Category) => base.value.filter((s) => s.category === name).length
const stages = computed(() =>
  category.value
    ? categories[category.value].stages.filter((sub) =>
        collection.value.some((s) => s.category === category.value && s.subcategory === sub),
      )
    : [],
)
const results = computed(() => {
  const rows = base.value.filter(
    (s) =>
      (!category.value || s.category === category.value) &&
      (!stage.value || stage.value === s.subcategory),
  )
  const option = sort.value
  if (option === '最近更新') rows.sort((a, b) => b.updated.localeCompare(a.updated))
  if (option === '名称排序') rows.sort((a, b) => a.displayName.localeCompare(b.displayName, 'zh-CN'))
  if (option === '点赞最多')
    rows.sort((a, b) => stats[b.id].likes - stats[a.id].likes || stats[b.id].views - stats[a.id].views)
  if (option === '浏览最多')
    rows.sort((a, b) => stats[b.id].views - stats[a.id].views || stats[b.id].likes - stats[a.id].likes)
  if (option === '安装最多')
    rows.sort((a, b) => (b.metrics.installs ?? -1) - (a.metrics.installs ?? -1))
  if (option === 'Star 最多')
    rows.sort(
      (a, b) =>
        (b.metrics.stars ?? -1) - (a.metrics.stars ?? -1) ||
        (b.metrics.installs ?? -1) - (a.metrics.installs ?? -1),
    )
  if (option === '综合推荐' && category.value)
    rows.sort(
      (a, b) => Number(recommendations.value.has(b.id)) - Number(recommendations.value.has(a.id)),
    )
  return rows
})
watch(
  [() => props.ranking, () => props.latest, () => props.promoted],
  ([ranking, latest]) => {
    sort.value = ranking ? '点赞最多' : latest ? '最近更新' : '综合推荐'
    list.value = ranking
  },
  { immediate: true },
)
function pick(name: Category | '') {
  category.value = name
  stage.value = ''
  window.scrollTo(0, 0)
}
function byTag(tag: string) {
  pick('')
  emit('search', tag)
}
function rankValue(s: Skill) {
  if (sort.value === 'Star 最多') return s.metrics.stars || 0
  if (sort.value === '安装最多') return s.metrics.installs || 0
  if (state.value !== 'ready') return 0
  return sort.value === '点赞最多' ? stats[s.id].likes : stats[s.id].views
}
const starRanks = computed(() => {
  const ranks = new Map<number, number>()
  for (const s of results.value) {
    const stars = s.metrics.stars
    if (stars && !ranks.has(stars)) ranks.set(stars, ranks.size + 1)
  }
  return ranks
})
function position(s: Skill, index: number) {
  const value = rankValue(s)
  if (!value) return '—'
  return String(sort.value === 'Star 最多' ? starRanks.value.get(value) : index + 1).padStart(2, '0')
}
const rankNote = computed(() => {
  if (sort.value === 'Star 最多') return '按 GitHub 仓库 Star 排序，星数相同并列，组内按安装量排列'
  if (state.value === 'ready' && results.value.length && !rankValue(results.value[0])) {
    if (sort.value === '点赞最多') return '还没有点赞，点击技能旁的赞即可参与排名'
    if (sort.value === '浏览最多') return '还没有浏览记录，打开技能详情可参与统计'
  }
  return '可按站内人气、安装量或仓库 Star 查看排名'
})
function reset() {
  pick('')
  emit('clear')
}
defineExpose({ reset })
const heading = computed(() =>
  props.favorites
    ? '我的收藏'
    : props.promoted
      ? '抖音选品'
      : props.latest
        ? '本期上新'
        : props.ranking
          ? '人气排行'
          : terms.value.length
            ? '搜索结果'
            : category.value || '全部技能',
)
</script>

<template>
  <div class="catalog">
    <aside class="sidebar">
      <h2>使用场景</h2>
      <div class="groups" :class="{ selectedGroups: promoted }" aria-label="按用途浏览" role="group">
        <button :aria-pressed="category === ''" aria-label="全部技能" @click="pick('')">
          <LayoutGrid />全部<i class="label-suffix">技能</i><span>{{ base.length }}</span>
        </button>
        <button
          v-for="name of categoryNames.filter((n) => !promoted || selectionCategories.has(n))"
          :key="name"
          :aria-label="name"
          :aria-pressed="category === name"
          @click="pick(name)"
        >
          <component :is="categories[name].icon" />{{ name }}<span>{{ count(name) }}</span>
        </button>
      </div>
      <section class="tag-index">
        <h2>常用标签</h2>
        <div>
          <button
            v-for="tag in promoted
              ? ['选题', '拆书', '烁皓', '音色', '站位', '老李', '分镜', '配音', '剪辑']
              : tags"
            :key="tag"
            @click="byTag(tag)"
          >
            {{ tag }}
          </button>
        </div>
      </section>
      <section class="side-links">
        <a :href="submitUrl" target="_blank" rel="noopener"><FolderPlus :size="17" />提交技能</a>
        <button @click="rules?.showModal()"><CircleHelp :size="17" />数据与收录说明</button>
      </section>
    </aside>
    <div class="workspace">
      <Spotlight
        v-if="!favorites && !ranking && !latest && !promoted && !terms.length && !category"
        @rules="rules?.showModal()"
      />
      <div
        v-if="!favorites && !ranking && !latest && !promoted && !terms.length && !category"
        class="role-shelf"
      >
        <a href="#/roles"><UsersRound :size="17" />按角色找</a>
        <a v-for="r of roles" :key="r.id" :href="r.url">{{ r.name }}</a>
      </div>
      <div class="section-head directory-heading">
        <h1>
          {{
            !results.length && toolMatches.length
              ? '相关研发工具'
              : !results.length && suggested.length
                ? '相关流程'
                : heading
          }}<span class="total">{{ results.length || toolMatches.length || suggested.length }}</span>
        </h1>
        <a
          class="install-tip"
          v-if="!terms.length && !category && !ranking && !latest && !promoted && !favorites"
          href="#/guide"
          >点「AI 安装」复制提示词，粘贴到常用 AI 即可</a
        >
        <div v-if="results.length || !toolMatches.length" class="tools">
          <label v-if="!ranking" class="order"
            ><ChartNoAxesColumn :size="16" />{{ sort }}<ChevronDown :size="15" />
            <select v-model="sort" aria-label="排序方式">
              <option>综合推荐</option>
              <option>点赞最多</option>
              <option>浏览最多</option>
              <option>安装最多</option>
              <option>Star 最多</option>
              <option>最近更新</option>
              <option>名称排序</option>
            </select>
          </label>
          <div class="view-mode">
            <button aria-label="网格视图" :aria-pressed="!list" @click="list = false">
              <LayoutGrid :size="17" />
            </button>
            <button aria-label="列表视图" :aria-pressed="list" @click="list = true">
              <List :size="19" />
            </button>
          </div>
        </div>
      </div>
      <div v-if="latest || promoted" class="editions">
        <a href="#/new" :aria-current="latest ? 'page' : undefined"
          >GitHub 选品 {{ edition.ids.length }}</a
        >
        <a href="#/douyin" :aria-current="promoted ? 'page' : undefined"
          >抖音选品 {{ promotedIds.length }}</a
        >
      </div>
      <p v-if="promoted" class="hint">
        {{ selection.from }} 至 {{ selection.through }} · 核对
        {{ evidenceCount }} 条抖音视频页面，整理出
        {{ selection.groups.length }} 个开源项目。按用途选取，未按播放量排名。
        <a
          class="text-link"
          :href="repository + '/blob/main/docs/douyin-2026-12.md'"
          target="_blank"
          rel="noopener"
          >选品依据与去重记录</a
        >
      </p>
      <p class="hint" v-if="latest">
        {{ edition.from }} 至 {{ edition.published }} · 共选入
        {{ edition.ids.length }} 个技能，卡片日期为上游目录最近更新日。
        <a
          class="text-link"
          :href="repository + '/blob/main/docs/' + edition.published + '.md'"
          target="_blank"
          rel="noopener"
          >选品依据与提交记录</a
        >
      </p>
      <p class="hint" v-if="favorites">收藏保存在当前浏览器中。</p>
      <div v-if="ranking" class="rank-info">
        <div><ChartNoAxesColumn :size="17" />{{ rankNote }}</div>
        <button
          v-for="label in ['点赞最多', '浏览最多', '安装最多', 'Star 最多']"
          :key="label"
          :aria-pressed="sort === label"
          @click="sort = label"
        >
          {{ label }}
        </button>
      </div>
      <div v-if="category" class="subcategories" aria-label="细分任务" role="group">
        <button :aria-pressed="!stage" @click="stage = ''">全部</button>
        <button v-for="part in stages" :aria-pressed="part === stage" :key="part" @click="stage = part">
          {{ part }}
        </button>
      </div>
      <div class="flow-match" v-for="f in suggested" :key="f.id">
        <component :is="f.icon" :size="18" />
        <a :href="'#/roles/' + f.id"
          ><strong>{{ f.role }}指南</strong></a
        >
        <span>{{ f.title }}</span>
        <a class="flow-shortcut" :href="f.url"
          ><b>查看流程 <ArrowRight :size="14" /></b
        ></a>
      </div>
      <div v-if="toolMatches.length" class="tool-matches">
        <a :href="toolMatches[0].url">研发工具怎么选 <ArrowRight :size="15" /></a>
        <a v-for="tool in toolMatches" :key="tool.id" :href="tool.url"
          >{{ tool.name }}<span v-if="terms.length"> · {{ tool.task }}</span></a
        >
      </div>
      <p v-if="state === 'error'" class="hint">
        站内人气统计暂时无法连接。<button class="text-link" @click="refresh">重试</button>
      </p>
      <p v-else-if="preview && ranking" class="hint">
        本地预览的浏览与点赞仅保存在此浏览器，不计入线上排名。
      </p>
      <section v-if="results.length" class="results" :class="{ rows: list }" aria-label="技能列表">
        <article class="card" v-for="(s, idx) of results" :key="s.id">
          <span v-if="ranking" class="position" :class="{ ranked: Number(position(s, idx)) <= 3 }">{{
            position(s, idx)
          }}</span>
          <div class="identity">
            <SkillIcon :skill="s" />
            <div>
              <div class="card-title">
                <h2>
                  <a :href="s.url">{{ s.id === 'archify' ? 'Archify' : s.displayName }}</a>
                </h2>
                <span
                  v-if="hot.has(s.id)"
                  class="hot"
                  title="HOT · 同场景公开安装量前两名，且至少 1 万次安装"
                  aria-label="HOT 同类热门"
                >
                  <Flame :size="15" fill="currentColor" /><b>HOT</b>
                </span>
              </div>
              <div class="repo-line">
                <span class="source"><GitMark />{{ s.repo }}</span>
                <a
                  class="stars"
                  :class="starTier(s.metrics.stars ?? 0)"
                  :href="'https://github.com/' + s.repo"
                  target="_blank"
                  rel="noopener"
                  :aria-label="starTitle(s)"
                  :title="starTitle(s)"
                >
                  <Star :size="13" fill="currentColor" />{{
                    s.metrics.stars == null ? '–' : compact(s.metrics.stars)
                  }}
                </a>
              </div>
            </div>
          </div>
          <SaveButton
            :title="s.displayName"
            :saved="saved.includes(s.id)"
            @toggle="emit('toggle', s.id)"
          />
          <p class="summary">{{ s.summary }}</p>
          <div class="traits">
            <span>{{ s.category }}</span><span>{{ s.subcategory }}</span>
            <span v-if="recommendations.has(s.id)" class="pick" :title="recommendations.get(s.id)"
              >推荐</span
            >
            <time v-if="latest || sort === '最近更新'">{{ s.updated }}</time>
          </div>
          <div class="card-bottom">
            <span
              v-if="s.metrics.installs"
              class="metric"
              :title="
                'skills.sh 累计安装量约 ' +
                s.metrics.installs.toLocaleString() +
                ' · ' +
                s.metrics.installsDate
              "
              ><PackageOpen />{{ compact(s.metrics.installs) }} 安装</span
            >
            <span class="metric" v-else>安装量暂缺</span>
            <span class="metric" title="站内浏览量，按浏览器每日去重"
              ><Eye />{{ state === 'ready' ? compact(stats[s.id].views) : '–' }}</span
            >
            <Vote :skill="s" @like="emit('like', $event)" />
            <div class="card-install">
              <InstallButton compact :skill="s" />
              <a
                class="download"
                :href="s.zip"
                :download="s.id + '.zip'"
                :aria-label="'下载 ' + s.displayName"
                :title="'下载 ZIP · ' + s.prettySize"
                ><Download :size="16" /><span>下载</span></a
              >
            </div>
          </div>
        </article>
      </section>
      <section v-else-if="favorites && !saved.length" class="empty">
        <Bookmark :size="32" />
        <h2>还没有收藏技能</h2>
        <p>点击技能右上角的书签，下次就能在这里找到它。</p>
        <a href="#/" class="btn primary">浏览技能库</a>
      </section>
      <section v-else-if="!suggested.length && !toolMatches.length" class="empty">
        <SearchX :size="34" />
        <h2>没有匹配的技能</h2>
        <p>可以换个关键词，或试试其他分类。</p>
        <button class="btn secondary" @click="reset">清除筛选</button>
      </section>
    </div>
    <dialog class="rules" ref="rules" aria-label="数据与收录说明" @click.self="rules?.close()">
      <article>
        <h2>
          数据与收录说明<button aria-label="关闭说明" @click="rules?.close()"><X :size="20" /></button>
        </h2>
        <h3>推荐标记</h3>
        <p>
          每个场景优先标记公开安装量最高的技能。没有可核实安装量时由编辑选取。站内浏览至少 10
          次、点赞至少 3 个的技能，也可按浏览数加三倍点赞数选出该场景人气推荐。
        </p>
        <h3>仓库 Star 和技能热度</h3>
        <div class="star-key">
          <span class="stars gold"><Star :size="13" fill="currentColor" />10 万及以上</span>
          <span class="stars jade"><Star :size="13" fill="currentColor" />1 万至不足 10 万</span>
          <span class="stars slate"><Star :size="13" fill="currentColor" />不足 1 万</span>
        </div>
        <p>
          HOT 标记同一使用场景中累计安装量前两名且达到 1
          万次安装的技能。颜色表示仓库关注度，同一仓库的技能共享星数。判断是否好用还要看教程、运行条件和站内反馈。
        </p>
        <p>
          安装量是 skills.sh 的累计安装估计，星标属于整个 GitHub
          仓库。详情页给出来源和采集日期。两者都不计入站内点赞和浏览。
        </p>
        <p>
          每个浏览器对同一技能可以点一个赞，随时可取消。打开详情按北京时间每日计一次浏览。统计服务按技能保存随机浏览器标识的散列和计数，不要求登录。清除浏览器数据会重置标识和收藏。
        </p>
        <h3>收录与下载</h3>
        <p>
          我们核对原始仓库、授权、版本与
          SHA-256。教程展示使用方法，示例不代表实测效果。启用前请审阅文件、依赖和权限。
        </p>
      </article>
    </dialog>
  </div>
</template>
