# AI Skills

AI Skills 是一个面向中文用户的开源技能下载站。按你想完成的任务挑选技能，阅读使用示例，检查源文件，再下载独立的 ZIP。目前收录了 16 个上游仓库的 50 个技能，覆盖 6 个使用场景和 34 个细分任务。

**[浏览技能库](https://yangshd66.github.io/ai-skills/)** · [本期上新](https://yangshd66.github.io/ai-skills/#/new) · [人气排行](https://yangshd66.github.io/ai-skills/#/ranking) · [安装指南](https://yangshd66.github.io/ai-skills/#/guide) · [推荐技能](https://github.com/yangshd66/ai-skills/issues/new?template=skill.yml) · [参与维护](CONTRIBUTING.md)

[![AI Skills 首页，按使用场景选择技能并直接下载](.github/preview.webp)](https://yangshd66.github.io/ai-skills/)

## 本期上新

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

- 每个场景优先推荐已收录技能中 [skills.sh](https://skills.sh/) 公开安装量最高的一项。缺少安装数据时由编辑选取。安装量为采集时的约数，GitHub Star 属于上游仓库，详情提供链接与日期。
- 站内按点赞、浏览或公开安装量分别排序。没有相应数据时显示横线。一个场景中，累计浏览至少 10 次、点赞至少 3 个的技能里，浏览数加三倍点赞数最高的一项也会获得推荐。公开的视频介绍只作为了解用法的线索。
- 访客无需登录即可点赞或取消。打开详情后，同一浏览器对同一技能每天按北京时间计一次浏览。浏览器向[站内统计服务](https://ai-skills-feedback-ysd.amusingemery64.chatgpt.site/v1/stats)发送随机标识、技能 ID 和动作。统计表按技能保存标识散列、最近浏览日及计数，公开接口只返回汇总。更换设备或清除站点数据会重置身份，统计无法代表独立人数。
- 顶部的 GitHub Star 链接打开本站的项目仓库。访客可以自行决定是否点亮 Star。

## 下载与安装

1. 在详情页选择「查看文件」，先阅读 `SKILL.md` 和脚本。预览会在浏览器内校验 ZIP 并以纯文本展示，需通过 HTTPS 或 localhost 访问。
2. 下载对应 ZIP 并解压。保留所有子目录和许可文件。按 [Codex](https://developers.openai.com/codex/skills/) 或 [Claude Code](https://code.claude.com/docs/en/skills) 的说明，把技能目录放进项目的 `.agents/skills/` 或 `.claude/skills/`。
3. 打开新会话，复制详情页的提示词，在测试项目中验证输出。部分技能需要额外依赖或配套技能，使用前检查文件读写、外部服务和凭据需求。

下载包保留所选版本的技能目录，`upstream/SOURCE.txt` 记录来源。[校验清单](src/downloads.json) 记录文件数、大小和 SHA-256。校验能判断文件是否与收录版本一致，无法保证技能行为安全或适用于每个环境。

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
| `npm run pack:skills` | 按审核后的固定提交重建独立 ZIP 和校验清单，需要 curl |
| `npm run check:skills` | 离线核对目录资料、教程与下载包 |
| `npm run build` | 检查内容、执行类型检查并构建到 dist |
| `npm test` | 用 SQLite 测试统计服务，用本机 Google Chrome 测试已构建的网站 |
| `npm run preview` | 在本机预览构建结果 |
| `npm run deploy` | 构建和测试通过后，把静态站点发布到 origin 的 gh-pages 分支 |

每个技能在 [catalog](catalog/) 和 [guides](guides/) 下分别维护元数据与教程。新增、升级、下架和统计服务部署说明见[维护指南](CONTRIBUTING.md)。源码在 main 分支，GitHub Pages 从 gh-pages 分支根目录发布。[匿名统计服务](feedback/) 单独部署。

## 许可与致谢

本站原创代码和中文讲解采用 [MIT 许可](LICENSE)。每个第三方技能及其附属文件沿用上游许可，具体声明随 ZIP 提供。Vercel 的仓库在 README 中声明 MIT，补充说明见[第三方声明](licenses/vercel-labs/NOTICE.md)。文案类技能所引用的 [Profound 授权](https://github.com/retieedra-profound/skills-marketing-library/blob/0c52eaafdf001ff5f82f3194615d056c12260e49/LICENSE) 随对应包保留。

[前端依赖许可](public/third-party.txt)列出 Vue、Lucide、Inter、fflate、markdown-it 等依赖的授权。精选案例封面为 AI 生成插图。GitHub 标志与各项目名称仅用于识别来源。
