<script setup lang="ts">
import { computed, ref } from 'vue'
import {
  ArrowDownWideNarrow,
  ChevronDown,
  Download,
  LayoutGrid,
  List,
  SearchX,
  Bookmark,
} from '@lucide/vue'
import { categories, skills, type Category } from '../catalog'
import GitMark from './GitMark.vue'
import SaveButton from './SaveButton.vue'
import SkillIcon from './SkillIcon.vue'
import Spotlight from './Spotlight.vue'

const props = defineProps<{ saved: string[]; favorites: boolean; query: string }>()
const emit = defineEmits<{ toggle: [id: string]; clear: [] }>()
const category = ref<Category>('全部技能')
const sort = ref('推荐排序')
const list = ref(false)
const terms = computed(() => props.query.toLowerCase().trim().split(/\s+/).filter(Boolean))
const results = computed(() => {
  const rows = skills.filter(
    (s) =>
      (!props.favorites || props.saved.includes(s.id)) &&
      (category.value === '全部技能' || category.value === s.category) &&
      terms.value.every((word) => s.search.includes(word)),
  )
  if (sort.value === '最近更新') rows.sort((a, b) => b.updated.localeCompare(a.updated))
  if (sort.value === '名称排序') rows.sort((a, b) => a.title.localeCompare(b.title, 'en'))
  return rows
})
function reset() {
  category.value = '全部技能'
  emit('clear')
}
defineExpose({ reset })
</script>

<template>
  <Spotlight v-if="!favorites && !terms.length" />
  <div v-else class="page-heading">
    <h1>
      {{ favorites ? '我的收藏' : '搜索结果' }} <span>{{ results.length }}</span>
    </h1>
    <p v-if="favorites">收藏保存在当前浏览器中。</p>
  </div>
  <div class="toolbar">
    <div class="categories" aria-label="技能分类" role="group">
      <button
        v-for="(item, name) in categories"
        :key="name"
        class="chip"
        :aria-pressed="category === name"
        @click="category = name"
      >
        <component :is="item.icon" :size="16" />{{ name }}
      </button>
    </div>
    <div class="tools">
      <label class="order">
        <ArrowDownWideNarrow :size="17" />
        {{ sort }}<ChevronDown :size="14" />
        <select v-model="sort" aria-label="排序方式">
          <option>推荐排序</option>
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
  <section v-if="results.length" class="results" :class="{ rows: list }" aria-label="技能列表">
    <article v-for="s in results" :key="s.id" class="card" :style="{ '--accent': s.color }">
      <div class="identity">
        <SkillIcon :skill="s" />
        <div>
          <h2>
            <a :href="s.url">{{ s.title }}</a>
          </h2>
          <span class="source"><GitMark />{{ s.repo }}</span>
        </div>
      </div>
      <SaveButton :saved="saved.includes(s.id)" :title="s.title" @toggle="emit('toggle', s.id)" />
      <p class="summary">{{ s.summary }}</p>
      <div class="card-bottom">
        <span class="tag">{{ s.category }}</span>
        <span class="extra" v-if="sort === '最近更新'">{{ s.updated }}</span>
        <span class="extra" v-else>{{ s.tags[0] }}</span>
        <a
          class="download"
          :href="s.zip"
          :download="s.id + '.zip'"
          :aria-label="'下载 ' + s.title"
          :title="'下载 ZIP · ' + s.prettySize"
          ><Download :size="16" />下载</a
        >
      </div>
    </article>
  </section>
  <section class="empty" v-else-if="favorites && !saved.length">
    <Bookmark :size="34" />
    <h2>还没有收藏技能</h2>
    <p>点击技能卡片右上角的书签，就能在这里找到它。</p>
    <a href="#/" class="btn primary">发现技能</a>
  </section>
  <section v-else class="empty">
    <SearchX :size="34" />
    <h2>没有找到匹配的技能</h2>
    <p>试试其他关键词，或查看全部分类。</p>
    <button class="btn secondary" @click="reset">清除筛选</button>
  </section>
</template>
