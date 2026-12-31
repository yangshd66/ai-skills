<script setup lang="ts">
import { computed } from 'vue'
import { Copy } from '@lucide/vue'
const props = withDefaults(defineProps<{ id?: string }>(), { id: 'frontend-design' })
defineEmits<{ copy: [text: string] }>()
const path = computed(() => props.id + '/SKILL.md')
</script>

<template>
  <div class="installer">
    <p v-if="id === 'archify-pr'">
      请先检查当前工具能否找到兼容的
      <a class="text-link" href="#/skill/archify">Archify 核心</a>。上方提示词包含缺少核心时的补装步骤。
    </p>
    <p v-if="id === 'short-drama-director'">
      这是多目录套装。在空目录解压并检查脚本。找到 WIKI_INDEX.md 所在的目录，将里面的总控、10
      个引擎、说明和脚本按原有同级结构导入。若有文件重名，先保留原件，暂停整套导入。
    </p>
    <p v-else>
      手动安装时先检查文件和权限，按当前工具的项目规则导入完整的
      <code>{{ id }}</code> 文件夹。保留已有版本，核对技能目录内的相对路径。
    </p>
    <button class="snippet" title="复制入口路径" @click="$emit('copy', path)">
      <code>{{ path }}</code><Copy :size="15" />
    </button>
    <p>
      在对话中说明要使用的技能和任务。如果当前工具只支持聊天，可直接复制使用示例。需要本地文件、脚本或外部服务的步骤仍需相应权限。
    </p>
  </div>
</template>
