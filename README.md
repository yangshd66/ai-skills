# AI Skills

一个用中文讲解 AI Agent Skills 的开源下载站。你可以从具体任务出发，先看技能如何工作，再检查文件、下载和试用。

**[浏览技能库](https://yangshd66.github.io/ai-skills/)** · [安装指南](https://yangshd66.github.io/ai-skills/#/guide) · [推荐技能](https://github.com/yangshd66/ai-skills/issues/new?template=skill.yml) · [参与维护](CONTRIBUTING.md)

[![AI Skills 首页，精选技能、分类与下载入口](.github/preview.webp)](https://yangshd66.github.io/ai-skills/)

## 从一个具体任务开始

| 你想做什么 | 推荐先看 | 上游项目 |
| --- | --- | --- |
| 把反复解释的工作流程写成一个 Skill | [Skill Creator](https://yangshd66.github.io/ai-skills/#/skill/skill-creator) | [anthropics/skills](https://github.com/anthropics/skills) |
| 查出 React 页面首屏慢在哪里 | [React Best Practices](https://yangshd66.github.io/ai-skills/#/skill/vercel-react-best-practices) | [vercel-labs/agent-skills](https://github.com/vercel-labs/agent-skills) |
| 把模糊想法梳理成能交接的设计方案 | [Brainstorming](https://yangshd66.github.io/ai-skills/#/skill/brainstorming) | [obra/superpowers](https://github.com/obra/superpowers) |
| 把会议记录连到已有的 Obsidian 笔记 | [Obsidian Markdown](https://yangshd66.github.io/ai-skills/#/skill/obsidian-markdown) | [obsidianmd/obsidian-skills](https://github.com/obsidianmd/obsidian-skills) |
| 给产品首页写一组可验证的标题和按钮文案 | [Copywriting](https://yangshd66.github.io/ai-skills/#/skill/copywriting) | [coreyhaines31/marketingskills](https://github.com/coreyhaines31/marketingskills) |

按 `/` 搜索名称、仓库、标签或任务。收藏保存在当前浏览器。每个详情页都能独立分享，包含使用示例、设计思路、运行条件、维护建议、上游提交与许可。

## 下载与安装

1. 在详情页选择「查看文件」，先阅读 `SKILL.md` 和脚本。预览会在浏览器内校验 ZIP 并以纯文本展示，需通过 HTTPS 或 localhost 访问。
2. 下载对应 ZIP 并解压。保留所有子目录和许可文件。按 [Codex](https://developers.openai.com/codex/skills/) 或 [Claude Code](https://code.claude.com/docs/en/skills) 的说明，把技能目录放进项目的 `.agents/skills/` 或 `.claude/skills/`。
3. 打开新会话，复制详情页的提示词，在测试项目中验证输出。部分技能需要额外依赖或配套技能，使用前检查文件读写、外部服务和凭据需求。

下载包保留所选版本的技能目录，`upstream/SOURCE.txt` 记录来源。[校验清单](src/downloads.json) 记录文件数、大小和 SHA-256。校验能判断文件是否与收录版本一致，无法保证技能行为安全或适用于每个环境。

## 本地开发

使用 Node.js 22.12+ 和 npm。前端由 Vue 3、TypeScript 和 Vite 构建，无需数据库或 GitHub 令牌即可运行。

```sh
npm ci
npm run dev
```

| 命令 | 用途 |
| --- | --- |
| `npm run check:updates` | 查询上游是否有目录或许可变化，供人工复核 |
| `npm run pack:skills` | 按审核后的固定提交重建独立 ZIP 和校验清单，需要 curl |
| `npm run check:skills` | 离线核对目录资料与下载包 |
| `npm run build` | 检查内容、执行类型检查并构建到 dist |
| `npm test` | 用本机 Google Chrome 测试已构建的网站 |
| `npm run preview` | 在本机预览构建结果 |
| `npm run deploy` | 重新构建和测试，成功后把静态站点发布到 origin 的 gh-pages 分支 |

在 [catalog](catalog/) 中为每个技能维护一份 JSON。新增、升级或下架的操作见[维护指南](CONTRIBUTING.md)。源码保存在 main 分支。本站使用 GitHub Pages 从 gh-pages 分支根目录发布，推送 main 后需要另行运行发布命令。

## 许可与致谢

本站原创代码和中文讲解采用 [MIT 许可](LICENSE)。每个第三方技能及其附属文件沿用上游许可，具体声明随 ZIP 提供。Vercel 的仓库在 README 中声明 MIT，补充说明见[第三方声明](licenses/vercel-labs/NOTICE.md)。文案类技能所引用的 [Profound 授权](https://github.com/retieedra-profound/skills-marketing-library/blob/0c52eaafdf001ff5f82f3194615d056c12260e49/LICENSE) 随对应包保留。

[前端依赖许可](public/third-party.txt)列出 Vue、Lucide、Inter 和 fflate 的授权。首页插图与技能图标为本站生成的像素画。GitHub 标志与各项目名称仅用于识别来源。
