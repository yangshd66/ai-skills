# AI Skills

AI Skills 是一个面向中文用户的开源技能库。按任务挑选技能，复制安装提示词交给 AI，也可以先查看源文件再下载 ZIP。目前收录了 25 个上游仓库的 69 个技能，覆盖 6 个使用场景和 35 个细分任务。

**[浏览技能库](https://yangshd66.github.io/ai-skills/)** · [角色指南](https://yangshd66.github.io/ai-skills/#/roles) · [研发工具](https://yangshd66.github.io/ai-skills/#/tools) · [抖音选品](https://yangshd66.github.io/ai-skills/#/douyin) · [本期上新](https://yangshd66.github.io/ai-skills/#/new) · [人气排行](https://yangshd66.github.io/ai-skills/#/ranking) · [安装指南](https://yangshd66.github.io/ai-skills/#/guide) · [推荐技能](https://github.com/yangshd66/ai-skills/issues/new?template=skill.yml) · [参与维护](CONTRIBUTING.md)

[![AI Skills 首页，按使用场景选择技能并直接下载](.github/preview.webp)](https://yangshd66.github.io/ai-skills/)

## 复制给 AI 安装

点卡片上的「AI 安装」或详情里的「复制 AI 安装提示词」，粘贴到有联网和文件操作权限的项目对话中。详情页可以展开查看完整提示词。网站只复制文本，实际检查和安装由接收提示词的助手完成。

- **已有技能**　先核对来源、版本和触发条件。相同或兼容的直接复用，有重叠时明确分工。遇到同名异源或本地定制版，保留原文件，暂停冲突项和依赖步骤，等你确认。
- **新技能**　提示词包含每个包的公开地址、大小、SHA-256 和上游版本。要求助手先校验再审阅，只补缺项，不自动运行脚本或改全局配置。请检查它返回的路径、冲突项与试用指令。
- **多项组合**　角色页可以直接复制主线。需要换技能、增减可选项或指定客户端时，到[流程推荐](https://yangshd66.github.io/ai-skills/#/flows)调整后复制。组合中的步骤与交接说明随选择变化。
- **离线或权限受限**　保留手动 ZIP 下载，按[安装指南](https://yangshd66.github.io/ai-skills/#/guide)核对包内容和目标目录。

## 研发工具怎么选

[完整对照和可复制的接入示例](https://yangshd66.github.io/ai-skills/#/tools)按任务区分本地技能、命令行工具与远程 MCP。每项都提供一条已有工具可直接试用的示例。

| 当前问题 | 优先选用 | 适用边界 |
| --- | --- | --- |
| 依赖版本的接口怎么用 | [Context7](https://context7.com/docs/resources/all-clients) | 查公开文档，核实检索结果是否匹配项目实际版本 |
| 陌生的开源仓库从哪里读 | [DeepWiki](https://docs.devin.ai/work-with-devin/deepwiki-mcp) | 查公开仓库结构，回到具体提交核对源码 |
| 经常要跨仓追踪调用 | [Graphify](https://github.com/Graphify-Labs/graphify) | 先选本地纯代码模式，按需考虑文档语义分析 |
| 向团队讲清系统和改动 | [Archify](guides/archify.md) 与 [Archify PR](guides/archify-pr.md) | 普通制图用核心，评审变更再加配套技能，远程发布需单独确认 |

## 按角色学习

从 [产品经理](https://yangshd66.github.io/ai-skills/#/roles/product)、[研发工程师](https://yangshd66.github.io/ai-skills/#/roles/developer)、[小说作者](https://yangshd66.github.io/ai-skills/#/roles/novel)、[短剧导演](https://yangshd66.github.io/ai-skills/#/roles/drama) 或 [机械学生](https://yangshd66.github.io/ai-skills/#/roles/mechanical) 进入。每个角色先给出三个可以单独解决的问题。遇到跨步骤的任务，点开流程里的任一步，查看何时用、要交给下一步什么、哪些技能可以互换。

例如，有人反馈「组合包下载失败」。只想弄清经过，可以单用 [Grill Me](guides/grilling.md)。如果团队在争论要不要自动重试，就先用 [Project Goals](guides/project-goals.md) 写清成功条件和不能退化的底线，再请 [Empirical Research](guides/empirical-research.md) 读已确认的目标，找出能推翻方案的最小试验。[查看这次离线对照与两项技能的适用边界](docs/goal-study.md)。

模型分工是可选的。可以让 GPT 起草目标，人确认后，另开会话让 Claude 只看脱敏材料和目标，独立找反例。也可以用同一模型分两次完成。组合包附有分工说明，模型和账号需自备，网站不会替你向模型发送材料。

## 按流程组装技能

打开[流程推荐](https://yangshd66.github.io/ai-skills/#/flows)，在同一步里选一个合适的工具。有些工作自己已经完成，可以跳过。每套流程分别记住当前浏览器中的选择，随时可以恢复默认组合。

| 目标 | 可以怎样搭配 | 随包模板 |
| --- | --- | --- |
| [产品需求与验收](https://yangshd66.github.io/ai-skills/#/flows/product) | 追问需求或讨论方案 → 定目标与底线 → 找反例 → 可选评审稿、页面验收 | [产品需求验收单](src/flows/product-template.md) |
| [功能开发与排错](https://yangshd66.github.io/ai-skills/#/flows/developer) | 确认范围 → 测试与实现 → 遇到异常时排错 → 页面验收 → 可选交接 | [研发验证记录](src/flows/developer-template.md) |
| [小说写作与发布](https://yangshd66.github.io/ai-skills/#/flows/novel) | 长篇连载或短篇写作 → 审稿 → 可选精修、封面 → 手动投稿 | [小说投稿资料单](src/flows/novel-template.md) |
| [短剧拍摄与制作](https://yangshd66.github.io/ai-skills/#/flows/drama) | 分集大纲 → 试拍剧本 → 服装道具 → 文字或配音分镜 → 剪辑 → 审片 | [短剧试拍场记表](src/flows/drama-template.md) |
| [机械专业课程设计](https://yangshd66.github.io/ai-skills/#/flows/mechanical) | 工程图 PDF 或笔记 → 实测数据核算 → Word 报告 → 可选答辩演示 | [机械课程记录模板](src/flows/mechanical-template.md) |

选择 Codex 或 Claude Code 后点「复制 AI 安装提示词」。如果想保留离线副本，点「下载组合 ZIP」。浏览器逐个校验所选技能，再将它们整理到项目的 `.agents/skills/` 或 `.claude/skills/`。解压到空目录，先阅读 `流程指南.md` 和脚本，再用所选客户端打开包含指南的项目文件夹。每步都有示例指令、交接说明和原始许可。组合包不安装运行依赖，拍摄或生成画面另需设备或服务。机械课程示例用于读图记录和实验汇报，CAD 建模与工程校核需单独完成。

## 抖音选品

从 2026 年 10 至 12 月的 33 条公开视频页面中，整理出 9 个开源项目的 16 个下载项。可以直接浏览[抖音选品](https://yangshd66.github.io/ai-skills/#/douyin)或查阅[视频来源、收录理由和去重记录](docs/douyin-2026-12.md)。套件介绍与单项说明分开标注。

- **写小说**　[扫榜选题](guides/story-long-scan.md) → [长篇拆书](guides/story-long-analyze.md) → [角色与音色](guides/novel-characters.md)。
- **拍漫剧**　[分集大纲](guides/novel-outline.md) → [台词与节拍](guides/novel-script.md) → [可拖动站位](guides/novel-staging.md) → [分镜与配音](guides/novel-storyboard.md)。也可选用[漫剧老李整套工具](guides/short-drama-director.md)。
- **做后期**　[镜头卡文字规划](guides/video-shotcraft.md) · [代码动画](guides/motion-showreel.md) · [网页动效合成](guides/hyperframes.md) · [本地视频剪辑](guides/ffmpeg-skill.md)。

## GitHub 选品

2026 年 12 月 31 日新增 20 个技能，来自 14 个最近三个月有技能更新的仓库。可按功能查看[本期目录](https://yangshd66.github.io/ai-skills/#/new)，也可查看[收录理由、安装量和目录提交记录](docs/2026-12-31.md)。

- [Find Skills](https://yangshd66.github.io/ai-skills/#/skill/find-skills) 帮你从任务出发找到可安装的技能，先检查来源和运行要求。
- [UI UX Pro Max](https://yangshd66.github.io/ai-skills/#/skill/ui-ux-pro-max) 从产品目标选定视觉规则和布局，支持导出 CSS 变量。
- [人物站位与视线预演](https://yangshd66.github.io/ai-skills/#/skill/scene-blocking) 用同一个漫剧场景检查遮挡、物体位置和人物视线。

## 从一个具体任务开始

| 场景 | 你想做什么 | 从这些教程开始 |
| --- | --- | --- |
| 写小说 | 安排一卷的伏笔，确认没有提前泄露线索 | [长篇大纲与连载](https://yangshd66.github.io/ai-skills/#/skill/story-long-write) · [情节与伏笔审稿](guides/story-review.md) |
| 拍漫剧 | 把小说拆成一场戏，再做可拍的镜头表 | [剧本改编](guides/short-drama-novel-analyze.md) · [漫剧分镜设计](https://yangshd66.github.io/ai-skills/#/skill/short-drama-storyboard) |
| 代码研发 | 从最小复现入手，逐步查明故障原因 | [系统化调试](https://yangshd66.github.io/ai-skills/#/skill/systematic-debugging) |
| 画图设计 | 用交互图说明重复支付通知为何只会发货一次 | [Archify 架构制图](https://yangshd66.github.io/ai-skills/#/skill/archify) |
| 办公效率 | 制作能随输入变化重新计算的工作簿 | [Excel 表格处理](https://yangshd66.github.io/ai-skills/#/skill/xlsx) |
| 文案营销 | 把产品卖点写成用户能读懂的首页 | [产品文案写作](https://yangshd66.github.io/ai-skills/#/skill/copywriting) |

按 `/` 可以搜索名称、仓库、标签或任务。每个详情页都可以分享，包含可复制的提示词、[中文实操教程](guides/)、设计思路、运行条件、维护建议、上游提交与许可。点击「下载教程 MD」可将讲解单独保存。收藏只保存在当前浏览器。

## 如何看推荐和排行

- 卡片上的星标可直接打开 GitHub 上游仓库。金色表示至少 10 万 Star，青绿色表示 1 万至不足 10 万，灰蓝色表示不足 1 万。同一仓库下的技能共用星数。选择「Star 最多」时星数相同并列，组内按安装量排列。
- **HOT** 标记每个使用场景中 skills.sh 累计安装量前两名且至少安装 1 万次的技能。安装量和仓库关注度可帮助初筛，具体适用性请结合详情、示例与使用条件判断。
- 每个场景优先推荐已收录技能中 [skills.sh](https://skills.sh/) 公开安装量最高的一项。缺少安装数据时由编辑选取。安装量为采集时的约数，GitHub Star 属于上游仓库，详情提供链接与日期。
- 站内按点赞、浏览或公开安装量分别排序。没有相应数据时显示横线。一个场景中，累计浏览至少 10 次、点赞至少 3 个的技能里，浏览数加三倍点赞数最高的一项也会获得推荐。公开的视频介绍只作为了解用法的线索。
- 访客无需登录即可点赞或取消。打开详情后，同一浏览器对同一技能每天按北京时间计一次浏览。浏览器向[站内统计服务](https://ai-skills-feedback-ysd.amusingemery64.chatgpt.site/v1/stats)发送随机标识、技能 ID 和动作。统计表按技能保存标识散列、最近浏览日及计数，公开接口只返回汇总。更换设备或清除站点数据会重置身份，统计无法代表独立人数。
- 顶部的 GitHub Star 链接打开本站的项目仓库。访客可以自行决定是否点亮 Star。

## 手动下载与安装

1. 在详情页选择「查看文件」，先阅读 `SKILL.md` 和脚本。预览会在浏览器内校验 ZIP 并以纯文本展示，需通过 HTTPS 或 localhost 访问。
2. 下载对应 ZIP 并解压。保留所有子目录和许可文件。按 [Codex](https://developers.openai.com/codex/skills/) 或 [Claude Code](https://code.claude.com/docs/en/skills) 的说明，把技能目录放进项目的 `.agents/skills/` 或 `.claude/skills/`。
3. 打开新会话，复制详情页的提示词，在测试项目中验证输出。部分技能需要额外依赖或配套技能，使用前检查文件读写、外部服务和凭据需求。

常规下载包保留所选版本的技能目录。Project Goals 按上游安装方式附带完整的 Python 检查器。漫剧老李保留总控、十个引擎及配套脚本，请按详情页的多目录安装说明操作。Video Shotcraft 是镜头卡文字规划版，不含音视频和完整渲染工程。`upstream/SOURCE.txt` 记录来源。[校验清单](src/downloads.json) 记录文件数、大小和 SHA-256。校验能判断文件是否与收录版本一致，无法保证技能行为安全或适用于每个环境。

## 本地开发

使用 Node.js 22.13+ 和 npm。前端由 Vue 3、TypeScript 和 Vite 构建。本地预览使用浏览器存储模拟点赞与浏览，无需数据库或 GitHub 令牌，也不会计入线上排行。

```sh
npm ci
npm run dev
```

| 命令 | 用途 |
| --- | --- |
| `npm run check:updates` | 查询上游是否有目录或许可变化，供人工复核 |
| `npm run sync:stats` | 用 gh 和 curl 刷新仓库 Star 与单技能安装量，失败的项目保留上次记录 |
| `npm run pack:skills` | 按审核后的固定提交重建独立 ZIP 和校验清单，需要 curl 与 GitHub 访问权限 |
| `npm run check:skills` | 离线核对目录资料、教程与下载包 |
| `npm run build` | 检查内容、执行类型检查并构建到 dist |
| `npm test` | 用 SQLite 测试统计服务，用本机 Google Chrome 测试已构建的网站 |
| `npm run preview` | 在本机预览构建结果 |
| `npm run deploy` | 构建和测试通过后，把静态站点发布到 origin 的 gh-pages 分支 |

每个技能在 [catalog](catalog/) 和 [guides](guides/) 下分别维护元数据与教程。新增、升级、下架和统计服务部署说明见[维护指南](CONTRIBUTING.md)。源码在 main 分支，GitHub Pages 从 gh-pages 分支根目录发布。[匿名统计服务](feedback/) 单独部署。

## 许可与致谢

本站原创代码和中文讲解采用 [MIT 许可](LICENSE)。每个第三方技能及其附属文件沿用上游许可，具体声明随 ZIP 提供。Vercel 的仓库在 README 中声明 MIT，补充说明见[第三方声明](licenses/vercel-labs/NOTICE.md)。文案类技能所引用的 [Profound 授权](https://github.com/retieedra-profound/skills-marketing-library/blob/0c52eaafdf001ff5f82f3194615d056c12260e49/LICENSE) 随对应包保留。

[前端依赖许可](public/third-party.txt)列出 Vue、Lucide、Inter、fflate、markdown-it 等依赖的授权。精选案例封面为 AI 生成插图。GitHub 标志与各项目名称仅用于识别来源。
