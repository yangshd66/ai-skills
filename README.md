# AI Skills · 按任务选技能

**[打开技能库](https://yangshd66.github.io/ai-skills/)　·　[按角色看流程](https://yangshd66.github.io/ai-skills/#/roles)　·　[自选组合](https://yangshd66.github.io/ai-skills/#/flows)　·　[人气排行](https://yangshd66.github.io/ai-skills/#/ranking)　·　[推荐新技能](https://github.com/yangshd66/ai-skills/issues/new?template=skill.yml)**

从 25 个开源仓库选出 69 个技能。先看输入和成品，再决定单独用哪一个、下一步交给谁。点技能名看流程图，**复制 AI 安装提示词**，粘贴给常用的 AI 即可开始。已有的技能会优先复用。

## 推荐单项

| 手头的任务 | 技能与使用演示 | 能拿到什么 | 下载 |
| --- | --- | --- | --- |
| 讲清支付回调为什么只发一次货 | [Archify](https://yangshd66.github.io/ai-skills/#/skill/archify) | 可切换异常路径的交互图 | [ZIP](https://yangshd66.github.io/ai-skills/downloads/archify.zip) |
| 从一句用户反馈里找需求 | [Grill Me](https://yangshd66.github.io/ai-skills/#/skill/grilling) | 首版范围、待确认项和验收例子 | [ZIP](https://yangshd66.github.io/ai-skills/downloads/grilling.zip) |
| 把故事悬念写进连载首章 | [长篇大纲与连载](https://yangshd66.github.io/ai-skills/#/skill/story-long-write) | 卷纲、章节细纲和伏笔安排 | [ZIP](https://yangshd66.github.io/ai-skills/downloads/story-long-write.zip) |
| 把一场戏变成可拍的镜头 | [漫剧分镜设计](https://yangshd66.github.io/ai-skills/#/skill/short-drama-storyboard) | 镜头表和首帧绘图提示词 | [ZIP](https://yangshd66.github.io/ai-skills/downloads/short-drama-storyboard.zip) |
| 搜索偶尔显示上一个词的结果 | [系统化排错](https://yangshd66.github.io/ai-skills/#/skill/systematic-debugging) | 可复现的错误、根因证据和回归用例 | [ZIP](https://yangshd66.github.io/ai-skills/downloads/systematic-debugging.zip) |
| 合并报名表并核对名额 | [Excel 表格处理](https://yangshd66.github.io/ai-skills/#/skill/xlsx) | 保留原始数据、可重算的工作簿 | [ZIP](https://yangshd66.github.io/ai-skills/downloads/xlsx.zip) |

## 推荐组合

[![五套搭配的输入、技能协作顺序和交付成果。点图进入角色指南。](.github/workflows-preview.svg)](https://yangshd66.github.io/ai-skills/#/roles)

点角色看每一步的示例和替换方案。点「预览与安装」打开下表的推荐组合，可以再改选。**ZIP** 列直接下载对应组合，包含技能、中文教程、流程指南、空白模板及许可。

| 角色流程图 | 推荐技能顺序 | 调整与安装 | 整套下载 |
| --- | --- | --- | --- |
| [产品经理](https://yangshd66.github.io/ai-skills/#/roles/product) | Grill Me → Project Goals → Empirical Research | [预览与安装](https://yangshd66.github.io/ai-skills/#/flows/product?steps=grilling,project-goals,empirical-research,-,-) | [ZIP](https://yangshd66.github.io/ai-skills/downloads/sets/ai-skills-product.zip) |
| [研发工程师](https://yangshd66.github.io/ai-skills/#/roles/developer) | 需求追问 → 测试驱动开发 → 网页自动化测试 | [预览与安装](https://yangshd66.github.io/ai-skills/#/flows/developer?steps=grilling,test-driven-development,-,webapp-testing,-) | [ZIP](https://yangshd66.github.io/ai-skills/downloads/sets/ai-skills-developer.zip) |
| [小说作者](https://yangshd66.github.io/ai-skills/#/roles/novel) | 长篇连载 → 伏笔审稿 → 语言精修 | [预览与安装](https://yangshd66.github.io/ai-skills/#/flows/novel?steps=story-long-write,story-review,story-deslop,-) | [ZIP](https://yangshd66.github.io/ai-skills/downloads/sets/ai-skills-novel.zip) |
| [短剧导演](https://yangshd66.github.io/ai-skills/#/roles/drama) | 分集大纲 → 台词本 → 分镜试拍 → 剪辑 → 审片 | [预览与安装](https://yangshd66.github.io/ai-skills/#/flows/drama?steps=novel-outline,novel-script,-,short-drama-storyboard,ffmpeg-skill,short-drama-review) | [ZIP](https://yangshd66.github.io/ai-skills/downloads/sets/ai-skills-drama.zip) |
| [机械学生](https://yangshd66.github.io/ai-skills/#/roles/mechanical) | PDF 读图 → Excel 核算 → Word 排版 | [预览与安装](https://yangshd66.github.io/ai-skills/#/flows/mechanical?steps=pdf,xlsx,docx,-) | [ZIP](https://yangshd66.github.io/ai-skills/downloads/sets/ai-skills-mechanical.zip) |

[组合包 SHA-256](https://yangshd66.github.io/ai-skills/downloads/sets/SHA256SUMS.txt) · [单项校验清单](src/downloads.json) · [安装指南](https://yangshd66.github.io/ai-skills/#/guide) · [研发工具对照](https://yangshd66.github.io/ai-skills/#/tools)

## 先试一次

假如用户反馈「组合下载失败」，你会直接加自动重试吗？把下面这段复制给常用的 AI，体验产品经理组合的第一轮。只有对话权限也能试。

```text
有人说「组合下载失败了，我不知道怎么办」。我猜是没看到重试入口。
先像 Grill Me 一样逐轮追问，每次问一个能改变判断的问题，给出建议并等我回答。
等我确认后，帮我写一条可复测的目标，底线是校验失败的文件不能进入 ZIP。
最后设计一个能推翻“所有失败都重试”这个方案的小实验。区分预期和实测，不编造结果。
```

[看离线试验与结论](docs/goal-study.md) · [查看验收单模板](src/flows/product-template.md) · [查看 Archify 官方交互演示](https://archify.si/cases/explainer/p99-tail-latency.html)

<details>
<summary><strong>看看成品 · Archify 怎样把慢请求排查做成一张图</strong></summary>

[![Archify 的官方中文示例，用图表解释 P99 延迟变化，再展示排查路径。点击查看交互演示。](public/examples/archify/explainer-p99-zh.png)](https://archify.si/cases/explainer/p99-tail-latency.html)

[原图和来源](https://github.com/tt-a1i/archify/blob/4e9bcf344738873b4ae4601aee8be5a47262ddfa/docs/assets/explainer-p99-zh.png) · [在详情页切换支付回调的三条路径](https://yangshd66.github.io/ai-skills/#/skill/archify) · [中文实操教程](guides/archify.md)

</details>

## 安装与分享

1. **给 AI 安装**　打开单项详情或组合页，点「复制 AI 安装提示词」。提示词会要求助手先核对版本与权限，只补缺项，遇到同名冲突保留本地文件。网站只复制文本，能否安装取决于助手的文件和工具权限。
2. **手动导入**　下载对应的 ZIP，解压到空目录，先读技能说明、许可和脚本。组合包从 `流程指南.md` 开始，按项目规则导入需要的 `skills/<技能名>/`。外部依赖需另装，拍摄需自备素材或设备，投稿与工程校核由本人完成。
3. **发给朋友或团队**　技能、角色和组合页都能「复制链接」。展开旁边的箭头，可复制推荐文案或 GitHub Markdown。分享自选组合会保留替换和跳过的步骤。接收者点「存为我的组合」才会改动本机选择。
4. **推荐整个仓库**　分享 [GitHub 首页](https://github.com/yangshd66/ai-skills) 或 [五套组合分享图](public/share-card.png)。欢迎点 Star、[推荐技能](https://github.com/yangshd66/ai-skills/issues/new?template=skill.yml) 或 [参与维护](CONTRIBUTING.md)。

可直接贴进 README、Issue 或讨论区的 Markdown

```markdown
[AI Skills 中文技能库](https://github.com/yangshd66/ai-skills) · 看技能流程图、复制安装提示词、下载角色组合
[小说连载三件套](https://yangshd66.github.io/ai-skills/#/flows/novel?steps=story-long-write,story-review,story-deslop,-) · 起稿 → 核对伏笔 → 精修对白
```

## 更多资料

[GitHub 近期选品](https://yangshd66.github.io/ai-skills/#/new) · [抖音选品与开源来源](https://yangshd66.github.io/ai-skills/#/douyin) · [全部中文教程](guides/) · [贡献指南](CONTRIBUTING.md)

<details>
<summary>已有技能怎么复用、怎么挑研发工具、如何核验 ZIP</summary>

## 复制给 AI 安装

点卡片上的「AI 安装」或详情里的「复制 AI 安装提示词」，粘贴到常用的 AI 对话中。无需指定模型。详情页可以展开查看完整提示词。网站只复制文本，实际检查和安装由接收提示词的助手完成。

- **已有技能**　先核对来源、版本和触发条件。相同或兼容的直接复用，有重叠时明确分工。遇到同名异源或本地定制版，保留原文件，暂停冲突项和依赖步骤，等你确认。
- **新技能**　提示词包含每个包的公开地址、大小、SHA-256 和上游版本。要求助手先校验再审阅，只补缺项，不自动运行脚本或改全局配置。请检查它返回的路径、冲突项与试用指令。
- **多项组合**　角色页可以直接复制主线。需要换技能、增减可选项时，到[流程推荐](https://yangshd66.github.io/ai-skills/#/flows)调整后复制。组合中的步骤与交接说明随选择变化。
- **只能聊天时**　同一份提示词会请 AI 依据任务整理分步用法，标出哪些操作仍需文件或工具。支持技能导入时也可下载 ZIP，按[安装指南](https://yangshd66.github.io/ai-skills/#/guide)核对包内容和目标目录。

## 研发工具怎么选

[完整对照和可复制的接入示例](https://yangshd66.github.io/ai-skills/#/tools)按任务区分本地技能、命令行工具与远程 MCP。每项都提供一条已有工具可直接试用的示例。

| 当前问题 | 优先选用 | 适用边界 |
| --- | --- | --- |
| 依赖版本的接口怎么用 | [Context7](https://context7.com/docs/resources/all-clients) | 查公开文档，核实检索结果是否匹配项目实际版本 |
| 陌生的开源仓库从哪里读 | [DeepWiki](https://docs.devin.ai/work-with-devin/deepwiki-mcp) | 查公开仓库结构，回到具体提交核对源码 |
| 经常要跨仓追踪调用 | [Graphify](https://github.com/Graphify-Labs/graphify) | 先选本地纯代码模式，按需考虑文档语义分析 |
| 向团队讲清系统和改动 | [Archify](guides/archify.md) 与 [Archify PR](guides/archify-pr.md) | 普通制图用核心，评审变更再加配套技能，远程发布需单独确认 |

## 手动下载与安装

1. 在详情页选择「查看文件」，先阅读 `SKILL.md` 和脚本。预览会在浏览器内校验 ZIP 并以纯文本展示，需通过 HTTPS 或 localhost 访问。
2. 下载对应 ZIP 并解压。保留所有子目录和许可文件。根据当前工具支持的项目级导入方式添加完整技能文件夹，确认入口是 `<技能名>/SKILL.md`，已有的兼容版本直接复用。
3. 打开新会话，复制详情页的提示词，在测试项目中验证输出。部分技能需要额外依赖或配套技能，使用前检查文件读写、外部服务和凭据需求。

常规下载包保留所选版本的技能目录。Project Goals 按上游安装方式附带完整的 Python 检查器。漫剧老李保留总控、十个引擎及配套脚本，请按详情页的多目录安装说明操作。Video Shotcraft 是镜头卡文字规划版，不含音视频和完整渲染工程。`upstream/SOURCE.txt` 记录来源。[校验清单](src/downloads.json) 记录文件数、大小和 SHA-256。校验能判断文件是否与收录版本一致，无法保证技能行为安全或适用于每个环境。

</details>

<details>
<summary>选品记录、推荐规则和匿名统计说明</summary>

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

## 如何看推荐和排行

- 卡片上的星标可直接打开 GitHub 上游仓库。金色表示至少 10 万 Star，青绿色表示 1 万至不足 10 万，灰蓝色表示不足 1 万。同一仓库下的技能共用星数。选择「Star 最多」时星数相同并列，组内按安装量排列。
- **HOT** 标记每个使用场景中 skills.sh 累计安装量前两名且至少安装 1 万次的技能。安装量和仓库关注度可帮助初筛，具体适用性请结合详情、示例与使用条件判断。
- 每个场景优先推荐已收录技能中 [skills.sh](https://skills.sh/) 公开安装量最高的一项。缺少安装数据时由编辑选取。安装量为采集时的约数，GitHub Star 属于上游仓库，详情提供链接与日期。
- 站内按点赞、浏览或公开安装量分别排序。没有相应数据时显示横线。一个场景中，累计浏览至少 10 次、点赞至少 3 个的技能里，浏览数加三倍点赞数最高的一项也会获得推荐。公开的视频介绍只作为了解用法的线索。
- 访客无需登录即可点赞或取消。打开详情后，同一浏览器对同一技能每天按北京时间计一次浏览。浏览器向[站内统计服务](https://ai-skills-feedback-ysd.amusingemery64.chatgpt.site/v1/stats)发送随机标识、技能 ID 和动作。统计表按技能保存标识散列、最近浏览日及计数，公开接口只返回汇总。更换设备或清除站点数据会重置身份，统计无法代表独立人数。
- 顶部的 GitHub Star 链接打开本站的项目仓库。访客可以自行决定是否点亮 Star。

</details>

<details>
<summary>本地开发、校验与部署</summary>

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
| `npm run build` | 检查内容、执行类型检查并构建网站及五套推荐包到 dist |
| `npm test` | 用 SQLite 测试统计服务，用本机 Google Chrome 测试已构建的网站 |
| `npm run preview` | 在本机预览构建结果 |
| `npm run deploy` | 构建和测试通过后，把静态站点发布到 origin 的 gh-pages 分支 |

每个技能在 [catalog](catalog/) 和 [guides](guides/) 下分别维护元数据与教程，在 [outcomes.json](src/outcomes.json) 维护流程图和成品示例。新增、升级、下架和统计服务部署说明见[维护指南](CONTRIBUTING.md)。源码在 main 分支，GitHub Pages 从 gh-pages 分支根目录发布。[匿名统计服务](feedback/) 单独部署。

</details>

## 许可与致谢

本站原创代码和中文讲解采用 [MIT 许可](LICENSE)。每个第三方技能及其附属文件沿用上游许可，具体声明随 ZIP 提供。Vercel 的仓库在 README 中声明 MIT，补充说明见[第三方声明](licenses/vercel-labs/NOTICE.md)。文案类技能所引用的 [Profound 授权](https://github.com/retieedra-profound/skills-marketing-library/blob/0c52eaafdf001ff5f82f3194615d056c12260e49/LICENSE) 随对应包保留。

[前端依赖许可](public/third-party.txt)列出 Vue、Lucide、Inter、fflate、markdown-it 等依赖的授权。精选案例封面为 AI 生成插图。GitHub 标志与各项目名称仅用于识别来源。

Archify 的两张官方示例图沿用[上游声明及许可](public/examples/archify/NOTICE)，[图片出处](public/examples/archify/SOURCE.txt)随站点发布。本站的流程及成品示例用于说明用法，实测另附复现记录。展示方式参考 [Archify 的交互实例](https://github.com/tt-a1i/archify)、[Superpowers 的分步工作流](https://github.com/obra/superpowers#how-it-works) 和 [Matt Pocock 的按需安装方式](https://github.com/mattpocock/skills)。
