<script setup lang="ts">
import { computed } from 'vue'
import { ArrowLeft, ArrowUpRight, Copy, CircleCheck, Info } from '@lucide/vue'
import { developerTools, type DeveloperTool } from '../developerTools'
import { skillInstallation } from '../installation'
import InstallButton from './InstallButton.vue'
const props = defineProps<{ tool: DeveloperTool; back: string }>()
defineEmits<{ copy: [text: string] }>()
const install = computed(() =>
  props.tool.skill ? skillInstallation(props.tool.skill) : props.tool.setup!,
)
</script>
<template>
  <div class="dev-tools">
    <a class="back" :href="back"
      ><ArrowLeft :size="16" />返回{{ back.startsWith('#/roles') ? '角色指南' : '技能库' }}</a
    >
    <header>
      <h1>研发工具怎么选</h1>
      <p>按任务选一项，已有的工具可以直接复用。</p>
    </header>
    <div class="tool-options" aria-label="研发任务">
      <a
        v-for="item of developerTools"
        :key="item.id"
        :href="item.url"
        :aria-current="tool.id === item.id ? 'page' : undefined"
      >
        <component :is="item.icon" :size="21" />
        <span
          ><b>{{ item.task }}</b
          >{{ item.name }}</span
        >
      </a>
    </div>
    <article :key="tool.id">
      <section>
        <div class="type">{{ tool.kind }}</div>
        <h2>{{ tool.name }}</h2>
        <h3>{{ tool.headline }}</h3>
        <p>{{ tool.why }}</p>
        <h4><CircleCheck :size="17" />{{ tool.evidence }}</h4>
        <p>{{ tool.result }}</p>
        <h4><Info :size="17" />使用边界</h4>
        <p>{{ tool.caution }}</p>
        <div class="sources">
          <a v-if="tool.skill" :href="tool.skill.url">实操教程与源文件</a>
          <a :href="tool.source" target="_blank" rel="noopener">官方说明 <ArrowUpRight :size="15" /></a>
        </div>
      </section>
      <aside>
        <h3>在项目里使用</h3>
        <p>粘贴到项目的 AI 对话。先查已有配置，再按需{{ tool.skill ? '补齐技能' : '接入工具' }}。</p>
        <InstallButton
          :prompt="install"
          :label="tool.skill ? '复制 AI 安装提示词' : '复制 AI 接入提示词'"
        />
        <details>
          <summary>查看提示词</summary>
          <pre class="install-preview">{{ install }}</pre>
        </details>
        <div class="sample">
          <h3>已经在用？试试这句</h3>
          <p>{{ tool.example }}</p>
          <button class="text-link" @click="$emit('copy', tool.example)">
            <Copy :size="15" />复制试用示例
          </button>
        </div>
      </aside>
    </article>
    <div class="cross">
      <h3>从读代码到交付评审</h3>
      <p>
        用 <a href="#/tools/context7">Context7</a> 核对接口，再用
        <a href="#/tools/deepwiki">DeepWiki</a> 找公开仓库入口。需要跨仓追踪时加
        <a href="#/tools/graphify">Graphify</a>。确认源码证据后，交给
        <a href="#/tools/archify">Archify</a> 画图。评审具体改动时再加
        <a href="#/tools/archify-pr">Archify PR</a>。
      </p>
      <a class="text-link" href="#/roles/developer">查看研发工程师指南 <ArrowUpRight :size="15" /></a>
    </div>
  </div>
</template>
<style scoped>
.dev-tools {
  max-width: 1200px;
  margin: auto;
  color: #172b47;
  line-height: 1.7;
  overflow-wrap: anywhere;
}
header {
  display: flex;
  align-items: baseline;
  gap: 6px 16px;
  flex-wrap: wrap;
}
h1 {
  font-size: 25px;
}
h2 {
  font-size: 29px;
  margin: 6px 0 15px;
}
h3 {
  font-size: 17px;
}
h4,
.sources,
.tool-options a,
.sources a {
  display: flex;
  align-items: center;
  gap: 7px;
}
h4 {
  margin: 20px 0 0;
  font-size: 15px;
  color: #285478;
}
p {
  color: var(--muted);
  font-size: 15px;
  margin-top: 6px;
}
a:not(.back),
summary {
  color: var(--blue);
}
summary {
  cursor: pointer;
  font-size: 14px;
  margin-top: 11px;
}
.tool-options {
  display: grid;
  grid-template-columns: repeat(5, minmax(0, 1fr));
  gap: 12px;
  margin: 22px 0 16px;
}
.tool-options a,
article,
.cross {
  border-radius: 11px;
  border: 1px solid var(--border);
  background: white;
}
.tool-options a {
  gap: 12px;
  padding: 13px 17px;
  color: #536987;
  font-size: 13px;
}
.tool-options a:hover {
  border-color: #87aedf;
}
.tool-options b {
  display: block;
  font-size: 15px;
  color: #223756;
}
.tool-options a[aria-current] {
  background: #ebf3ff;
  border-color: #6497de;
  color: #1c5cb5;
}
.tool-options a[aria-current] b {
  color: inherit;
}
article {
  display: grid;
  grid-template-columns: minmax(0, 1.45fr) minmax(320px, 1fr);
}
section,
aside,
.cross {
  padding: 26px 30px;
}
.type {
  display: inline-flex;
  color: #236659;
  background: #e6f5f0;
  border-radius: 5px;
  padding: 2px 9px;
  font-size: 13px;
  font-weight: 560;
}
.sources {
  gap: 15px;
  margin-top: 20px;
  flex-wrap: wrap;
  font-size: 14px;
}
.sources a:hover,
.cross a:hover {
  text-decoration: underline;
}
aside {
  border-left: 1px solid var(--border);
}
aside .ai-install {
  margin-top: 16px;
  width: 100%;
}
.sample {
  border-top: 1px solid var(--border);
  margin-top: 21px;
  padding-top: 20px;
}
.sample p {
  background: #f5f8fd;
  border-radius: 7px;
  padding: 14px 16px;
  margin: 12px 0 0;
  font-size: 14px;
}
.text-link {
  margin-top: 13px;
  font-size: 14px;
}
.cross {
  margin: 16px 0;
}
@media (max-width: 960px) {
  .tool-options a {
    padding: 12px 7px;
    justify-content: center;
    gap: 6px;
  }
  section,
  aside,
  .cross {
    padding: 20px;
  }
}
@media (max-width: 760px) {
  h1 {
    font-size: 22px;
  }
  h2 {
    font-size: 24px;
    margin: 6px 0;
  }
  h3 {
    font-size: 16px;
  }
  .tool-options {
    grid-template-columns: repeat(6, minmax(0, 1fr));
    gap: 7px;
    margin: 16px 0;
  }
  .tool-options a {
    grid-column: span 2;
    font-size: 12px;
    line-height: 1.55;
    text-align: center;
    padding: 9px 0;
  }
  .tool-options a:nth-child(n + 4) {
    grid-column: span 3;
  }
  .tool-options b {
    font-size: 14px;
  }
  .tool-options svg {
    display: none;
  }
  article {
    display: block;
  }
  aside {
    border-left: 0;
    border-top: 1px solid var(--border);
  }
  p {
    font-size: 14px;
  }
  section,
  aside,
  .cross {
    padding: 16px;
  }
}
</style>
