<script setup lang="ts">
import { computed, defineAsyncComponent, onUnmounted, ref } from 'vue'
import { ArrowLeft, ArrowUpRight, BookOpen, CircleAlert, Copy, Download, Link2, Eye } from '@lucide/vue'
import { repository, skills, compact, evidenceFor, videoLinks, type Skill } from '../catalog'
import { recommendations, state, stats } from '../feedback'
import SkillIcon from './SkillIcon.vue'
import GitMark from './GitMark.vue'
import SaveButton from './SaveButton.vue'
import InstallGuide from './InstallGuide.vue'
import InstallButton from './InstallButton.vue'
import { skillInstallation } from '../installation'
import { flows } from '../flows'
import OutcomeMap from './OutcomeMap.vue'
import CombinationMap from './CombinationMap.vue'
import ArchifyGallery from './ArchifyGallery.vue'
import ShareMenu from './ShareMenu.vue'
import PackagePreview from './PackagePreview.vue'
import Vote from './Vote.vue'
const GuideText = defineAsyncComponent(() => import('./GuideText.vue'))
const props = defineProps<{ skill: Skill; saved: boolean; back: string }>()
defineEmits<{ copy: [text: string]; toggle: []; like: [id: string] }>()
const prompt = computed(() => skillInstallation(props.skill))
const companion: Record<string, string> = {
  archify: 'archify-pr',
  'archify-pr': 'archify',
  'project-goals': 'empirical-research',
  'empirical-research': 'project-goals',
  'story-long-scan': 'story-long-analyze',
  'story-long-analyze': 'story-long-scan',
  'novel-outline': 'novel-characters',
  'novel-characters': 'character-refs',
  'character-refs': 'novel-characters',
  'novel-script': 'novel-outline',
  'novel-art': 'novel-outline',
  'novel-staging': 'novel-script',
  'novel-storyboard': 'novel-script',
  'short-drama-director': 'novel-outline',
  humanizer: 'story-deslop',
  'ffmpeg-skill': 'hyperframes',
  hyperframes: 'ffmpeg-skill',
  'video-shotcraft': 'motion-showreel',
  'motion-showreel': 'video-shotcraft',
  'blender-camera-framing': 'blender-core',
  'blender-core': 'blender-camera-framing',
  'scene-blocking': 'short-drama-video-prompts',
  worldbuilding: 'story-cover',
  'story-cover': 'worldbuilding',
  'baoyu-xhs-images': 'baoyu-infographic',
  'baoyu-infographic': 'baoyu-xhs-images',
}
const related = computed(() => {
  const s = props.skill
  const partner = companion[s.id]
  const relevance = (other: Skill) =>
    other.id === partner ? 3 : other.subcategory === s.subcategory ? 2 : 1
  return skills
    .filter((other) => other.id !== s.id && (other.category === s.category || other.id === partner))
    .sort((a, b) => relevance(b) - relevance(a))
    .slice(0, 4)
})
const source = computed(() => evidenceFor(props.skill.id))
const includedIn = computed(() =>
  flows.filter((f) => f.steps.some((step) => step.choices.some((c) => c.id === props.skill.id))),
)
// Keep visual examples above the long-form tutorial on single-column screens.
const narrow = window.matchMedia('(max-width: 940px)')
const inlinePreview = ref(narrow.matches)
const movePreview = () => (inlinePreview.value = narrow.matches)
narrow.addEventListener('change', movePreview)
onUnmounted(() => narrow.removeEventListener('change', movePreview))
const examples = computed(() => videoLinks(props.skill.id))
const video: Record<string, string> = {
  archify: '7717668068687613203',
  'frontend-design': '7685933146033982747',
  'story-long-write': '7723209427272109327',
  'canvas-design': '7714285632462589257',
  'skill-creator': '7613815070137695985',
  brainstorming: '7633032163209879012',
  'obsidian-markdown': '7712990219359882522',
  'obsidian-bases': '7685395117322095924',
  'json-canvas': '7685395117322095924',
}
</script>

<template>
  <div class="reading">
    <a class="back" :href="back"
      ><ArrowLeft :size="17" />返回{{
        back.startsWith('#/roles')
          ? '角色指南'
          : back.startsWith('#/flows')
            ? '流程推荐'
            : back === '#/douyin'
              ? '抖音选品'
              : back === '#/new'
                ? '本期上新'
                : back === '#/favorites'
                  ? '我的收藏'
                  : back === '#/ranking'
                    ? '人气排行'
                    : '技能库'
      }}</a
    >
    <div class="detail-layout">
      <article class="story">
        <div class="identity">
          <SkillIcon :skill="skill" />
          <div>
            <h1>
              {{ skill.displayName }}
              <span
                v-if="recommendations.has(skill.id)"
                :title="recommendations.get(skill.id)"
                class="pick"
                >推荐</span
              >
            </h1>
            <div class="subhead">
              <template v-if="skill.title !== skill.displayName"
                >{{ skill.title }}<span>·</span></template
              >{{ skill.category }} / {{ skill.subcategory
              }}<span class="metric"
                ><Eye />{{ state === 'ready' ? compact(stats[skill.id].views) : '–' }}</span
              >
            </div>
          </div>
        </div>
        <p class="lead">{{ skill.summary }}</p>
        <OutcomeMap
          :key="skill.id"
          :skill="skill"
          :flows="includedIn"
          :partner="related.find((item) => item.id === companion[skill.id])"
        />
        <div class="quick-install">
          <InstallButton :prompt="prompt" />
          <div>
            <strong>粘贴到你常用的 AI 对话中</strong>
            <p>先查重，只补缺项。无法安装时提供对话用法。</p>
          </div>
          <details>
            <summary>查看提示词</summary>
            <pre>{{ prompt }}</pre>
          </details>
        </div>
        <div class="actions">
          <a class="btn primary" :href="skill.zip" :download="skill.id + '.zip'"
            ><Download :size="17" />下载 ZIP <span>{{ skill.prettySize }}</span></a
          >
          <PackagePreview :skill="skill" />
          <Vote :skill="skill" full @like="$emit('like', skill.id)" />
          <SaveButton full :saved="saved" :title="skill.displayName" @toggle="$emit('toggle')" />
          <ShareMenu
            :url="skill.url"
            :title="
              skill.title === skill.displayName ? skill.title : skill.displayName + ' · ' + skill.title
            "
            :summary="skill.summary"
          />
        </div>
        <div id="inline-preview"></div>
        <section>
          <h2>
            使用示例<button class="copy text-link" @click="$emit('copy', skill.example)">
              <Copy :size="15" />复制提示词
            </button>
          </h2>
          <blockquote>{{ skill.example }}</blockquote>
          <p class="lead">{{ skill.intro }}</p>
        </section>
        <GuideText :id="skill.id" />
        <section>
          <h2>设计思路</h2>
          <div class="step" v-for="(step, idx) in skill.steps" :key="step.title">
            <h3>
              <span>0{{ idx + 1 }}</span
              >{{ step.title }}
            </h3>
            <p>{{ step.body }}</p>
          </div>
        </section>
        <section>
          <h2>维护与改进</h2>
          <ul>
            <li v-for="tip in skill.maintenance" :key="tip">{{ tip }}</li>
          </ul>
          <a
            class="text-link"
            :href="repository + '/issues/new?title=' + encodeURIComponent('[' + skill.id + '] ')"
            target="_blank"
            rel="noopener"
            >反馈问题或建议<ArrowUpRight :size="15"
          /></a>
        </section>
      </article>
      <aside>
        <Teleport defer to="#inline-preview" :disabled="!inlinePreview">
          <ArchifyGallery v-if="skill.id === 'archify'" />
          <CombinationMap v-else-if="includedIn.length" :flows="includedIn" :id="skill.id" />
        </Teleport>
        <section>
          <h2><GitMark />来源与数据</h2>
          <a class="source-link" :href="skill.src" target="_blank" rel="noopener"
            >{{ skill.repo }}<ArrowUpRight :size="15"
          /></a>
          <dl>
            <dt v-if="skill.metrics.installs">skills.sh 安装量</dt>
            <dd v-if="skill.metrics.installs">
              <a :href="skill.metrics.page" target="_blank" rel="noopener"
                >约 {{ compact(skill.metrics.installs) }}<ArrowUpRight :size="14"
              /></a>
            </dd>
            <dt v-if="skill.metrics.stars">仓库 Star</dt>
            <dd v-if="skill.metrics.stars">
              <a :href="'https://github.com/' + skill.repo" target="_blank" rel="noopener"
                >{{ skill.metrics.stars.toLocaleString() }}<ArrowUpRight :size="14"
              /></a>
            </dd>
            <template
              v-if="
                skill.metrics.installsDate &&
                skill.metrics.starsDate &&
                skill.metrics.installsDate !== skill.metrics.starsDate
              "
            >
              <dt>安装量采集</dt>
              <dd>{{ skill.metrics.installsDate }}</dd>
              <dt>Star 采集</dt>
              <dd>{{ skill.metrics.starsDate }}</dd>
            </template>
            <template v-else-if="skill.metrics.starsDate || skill.metrics.installsDate"
              ><dt>统计日期</dt>
              <dd>{{ skill.metrics.starsDate || skill.metrics.installsDate }}</dd></template
            >
            <dt>上游更新</dt>
            <dd>{{ skill.updated }}</dd>
            <dt>收录版本</dt>
            <dd>
              <a :href="skill.src" target="_blank" rel="noopener"
                >{{ skill.ref.slice(0, 8) }}<ArrowUpRight :size="14"
              /></a>
            </dd>
            <dt>开源许可</dt>
            <dd>
              <a :href="skill.licenseUrl" target="_blank" rel="noopener"
                >{{ skill.license }}<ArrowUpRight :size="14"
              /></a>
            </dd>
            <dt>文件数量</dt>
            <dd>{{ skill.files }}</dd>
            <dt v-if="video[skill.id]">相关介绍</dt>
            <dd v-if="video[skill.id]">
              <a
                :href="'https://www.douyin.com/video/' + video[skill.id]"
                target="_blank"
                rel="noopener"
                >抖音视频<ArrowUpRight :size="14"
              /></a>
            </dd>
          </dl>
          <button class="snippet" @click="$emit('copy', skill.sha256)" :title="skill.sha256">
            <code>SHA-256 · {{ skill.sha256.slice(0, 14) }}…</code><Copy :size="15" />
          </button>
        </section>
        <section>
          <h2><CircleAlert />使用前须知</h2>
          <ul>
            <li v-for="item in skill.requirements" :key="item">{{ item }}</li>
          </ul>
        </section>
        <section>
          <h2><BookOpen />安装到项目</h2>
          <InstallGuide :id="skill.id" @copy="$emit('copy', $event)" />
        </section>
        <section v-if="source" class="evidence">
          <h2><Link2 />抖音选品依据</h2>
          <p>{{ source.note }}</p>
          <ul>
            <li v-for="entry in examples" :key="entry.id">
              <a :href="'https://www.douyin.com/video/' + entry.id" target="_blank" rel="noopener">
                <span>{{ entry.date.slice(5) }} · {{ entry.author || '公开视频' }}</span>
                {{ entry.topic }} <ArrowUpRight :size="13" />
              </a>
            </li>
          </ul>
        </section>
        <section v-if="related.length">
          <h2>相关技能</h2>
          <a class="related" v-for="s in related" :key="s.id" :href="s.url"
            ><SkillIcon :skill="s" />{{ s.displayName }}</a
          >
        </section>
      </aside>
    </div>
  </div>
</template>
