<script setup lang="ts">
import {
  ArrowLeft,
  ArrowUpRight,
  BookOpen,
  CircleAlert,
  Copy,
  Download,
  Lightbulb,
  Link2,
  MessageSquareText,
  Wrench,
} from '@lucide/vue'
import { repository, type Skill } from '../catalog'
import SkillIcon from './SkillIcon.vue'
import GitMark from './GitMark.vue'
import SaveButton from './SaveButton.vue'
import InstallGuide from './InstallGuide.vue'
import PackagePreview from './PackagePreview.vue'
defineProps<{ skill: Skill; saved: boolean; back: string }>()
defineEmits<{ copy: [text: string]; toggle: [] }>()
const link = () => window.location.href
</script>

<template>
  <div class="reading" :style="{ '--accent': skill.color }">
    <a class="back" :href="back"
      ><ArrowLeft :size="17" />返回{{ back === '#/favorites' ? '我的收藏' : '技能库' }}</a
    >
    <div class="detail-layout">
      <article class="story">
        <div class="identity">
          <SkillIcon :skill="skill" />
          <div>
            <h1>{{ skill.title }}</h1>
            <a class="source" :href="skill.src" target="_blank" rel="noopener"
              ><GitMark />{{ skill.repo }}<ArrowUpRight :size="14"
            /></a>
          </div>
        </div>
        <div class="labels">
          <span class="tag">{{ skill.category }}</span
          ><span class="extra" v-for="tag in skill.tags" :key="tag">{{ tag }}</span>
        </div>
        <p class="lead">{{ skill.intro }}</p>
        <div class="actions">
          <a class="btn primary" :href="skill.zip" :download="skill.id + '.zip'"
            ><Download :size="17" />下载 ZIP <span>{{ skill.prettySize }}</span></a
          >
          <PackagePreview :skill="skill" />
          <SaveButton full :saved="saved" :title="skill.title" @toggle="$emit('toggle')" />
          <button
            class="btn secondary share"
            title="复制详情链接"
            aria-label="复制详情链接"
            @click="$emit('copy', link())"
          >
            <Link2 :size="17" />
          </button>
        </div>
        <section>
          <h2>
            <MessageSquareText />使用示例<button
              class="copy text-link"
              @click="$emit('copy', skill.example)"
            >
              <Copy :size="15" />复制提示词
            </button>
          </h2>
          <blockquote>{{ skill.example }}</blockquote>
        </section>
        <section>
          <h2><Lightbulb />设计思路</h2>
          <div class="step" v-for="(step, idx) in skill.steps" :key="step.title">
            <h3>
              <span>0{{ idx + 1 }}</span
              >{{ step.title }}
            </h3>
            <p>{{ step.body }}</p>
          </div>
        </section>
        <section>
          <h2><Wrench />维护与改进</h2>
          <ul>
            <li v-for="tip in skill.maintenance" :key="tip">{{ tip }}</li>
          </ul>
          <a
            class="text-link"
            :href="repository + '/issues/new?title=' + encodeURIComponent('[' + skill.id + '] ')"
            target="_blank"
            rel="noopener"
            >反馈问题或建议 <ArrowUpRight :size="15"
          /></a>
        </section>
      </article>
      <aside>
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
        <section>
          <h2><GitMark />来源与版本</h2>
          <dl>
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
          </dl>
          <button class="snippet" @click="$emit('copy', skill.sha256)" :title="skill.sha256">
            <code>SHA-256 · {{ skill.sha256.slice(0, 14) }}…</code><Copy :size="15" />
          </button>
        </section>
      </aside>
    </div>
  </div>
</template>
