# 推荐与维护技能

只想推荐一个好用的技能？先在站内搜名称或作者，再填写[推荐技能表单](https://github.com/yangshd66/ai-skills/issues/new?template=skill.yml)。请附上原始目录链接和一个具体任务，示例中不要放密钥或私人数据。

## 新增收录

在项目根目录使用 Node.js 22.13 及以上版本，首次运行 `npm ci`。打包需要 `curl`，浏览器测试需要本机安装 Google Chrome。

1. **检查来源。** 在上游 GitHub 仓库选定一个提交，逐项阅读该版本的 `SKILL.md`、脚本和引用文件。核对是否依赖目录外的资源、远程下载、命令行工具、凭据或付费服务，标出会读取、写入或发送哪些数据。不要直接运行未审查的脚本。
2. **核实许可。** 当前打包器支持 MIT 和 Apache-2.0。确认许可覆盖所选目录，保留原始许可、版权声明、NOTICE 和字体等素材的独立授权。若声明分散在目录外，在 [打包脚本](scripts/packages.mjs) 中补齐对应文件。授权范围不明时先留在 Issue 中讨论。
3. **写中文讲解。** 参照 [Frontend Design](catalog/frontend-design.json) 新建 `catalog/<id>.json`，再写一份同名的 `guides/<id>.md`，参考 [Archify 实操教程](guides/archify.md)。在 [src/outcomes.json](src/outcomes.json) 为同一个 ID 填写四项内容，依次为输入材料、关键动作、交付成果和一句成品示例。前三项用短语，第四项取自同一任务的具体情境。官方截图需保留来源、版本、授权与署名，原创示例要与实测记录区分。教程以二级标题开篇，用具体案例说明输入、产出、核验方法与常见失败条件。文档使用普通 Markdown，站内禁用内嵌 HTML 与图片。站点自动收录，首页精选、图标和推荐顺序可在 [src/catalog.ts](src/catalog.ts) 配置。

| 字段 | 填写方法 |
| --- | --- |
| `id`、`title` | 用上游 `SKILL.md` 的 `name` 作为唯一 ID 和 JSON 文件名（不含扩展名）。ID 最长 64 个字符，由小写字母和数字组成，可用单个连字符分隔。标题用易读的技能名称。 |
| `repo`、`ref`、`path`、`updated` | 填 `作者/仓库`、完整 40 位小写提交 SHA、相对仓库根目录的技能目录，以及该版本下技能目录最后一次变更日期（YYYY-MM-DD）。 |
| `license`、`licensePath` | 许可标识和该提交中相对仓库根目录的许可文件路径。 |
| `displayName`、`category`、`subcategory`、`tags` | 中文名称要点明任务。从写小说、拍漫剧、代码研发、画图设计、办公效率、文案营销中选一类，再从[细分任务表](src/stages.json)中选一个已有细分任务，补充检索标签。 |
| `summary`、`intro`、`example` | 一句话说清用途，展开说明适用场景、输入和产出，再提供一条能直接试用的提示词。 |
| `steps`、`requirements`、`maintenance` | 用若干组 `title` 和 `body` 解释关键步骤为何这样设计、有什么取舍。另列运行条件、风险和下次更新时可复查的具体案例。 |

## 本期上新

本期目录由 [latest.json](src/latest.json) 维护。将收录日期写到 `published`，本次检索的起始日期写到 `from`，将已审核的技能 ID 列入 `ids`。按技能目录在固定版本中的最后一次提交核实更新时间。用 `docs/<published>.md` 保留选品依据与上游提交链接，参考[本期选录](docs/2026-12-31.md)。更新超出时间窗口或撤下时，同步调整清单，过往选录保留历史记录。

## 抖音选品

1. 将视频证据放在 [douyin.json](src/douyin.json) 的 videos 下，用完整的视频编号字符串作为唯一键，记录日期、可核实的作者与话题。查不到作者时留空。时间范围指视频发布日期。
2. 在 groups 下按仓库维护收录 ID 和视频编号，可让不同项目引用同一条视频。分清作者正文、评论区安装说明和工具套件的关系。新技能先按 ID、上游目录、旧别名与实际能力去重。收录时同步更新[来源清单](docs/douyin-2026-12.md)和服务端白名单。
3. 常规包从上游归档提取。对含大体积媒体、仅需文字的项目或使用 export-ignore 的仓库，在 [selective.mjs](scripts/selective.mjs) 按文件清单读取固定提交，用 Git blob ID 和长度逐文件核对，仅将匹配的文件写入包。变更清单时一起检查更新脚本和随附许可。已有缓存位于 `.cache/selected/`。
4. 烁皓模块保留 Apache-2.0 的 NOTICE。漫剧老李保留十个配套引擎和根目录脚本，解压后要保持同级。Video Shotcraft 使用根目录入口与限定的文字资料，详情应始终标明分发范围。

## 维护角色指南与流程组合

1. 在 [src/flows](src/flows/) 按目标维护 JSON 和同名的 `-template.md`，在 [flows.ts](src/flows.ts) 登记场景、图标和检索词。流程图的起点和终点分别取自 `material` 与 `result`。每步的 `output` 写清交付物，`choices` 首项为默认项。逐项说明适用条件、交接文件和可复制指令，明确标出选配步骤。
2. 实际核对前后步骤的输入、输出及版本要求。只让可交接的技能互相替换。跳过选配时，说明需要自己备好什么材料。套装里若有总控和并列子目录，请单独分发。
3. 在 [roles.ts](src/roles.ts) 用相同的流程 ID 关联角色。为每个单项写出一个具体问题和可以停止的条件。组合说明要解释配合的收益，任务分工要标明交接材料和人工复核项。角色页、技能详情、组合包的《流程指南.md》会共用这些数据。
4. README 的推荐组合表每行要同时保留一条「预览与安装」链接和对应的 ZIP 链接。调整推荐时先在流程页选好步骤并复制链接，替换该行的预览地址。构建脚本从链接读取选择，校验后复用网站的打包器生成 `dist/downloads/sets/` 下的文件和校验清单。新增角色或调整交付物时也要更新 [角色示例](src/components/RoleResult.vue)、[流程总图](.github/workflows-preview.svg) 与[分享图](public/share-card.png)。修改默认项前确认旧分享链接能正确还原或提示失效。
5. 下架技能时同步调整角色和流程。构建会检查模板、引用和重复项。通用组合包使用 `ai-skills-<流程 ID>/skills/<技能 ID>/SKILL.md`。测试覆盖组合选择、旧偏好迁移、文件与许可、校验失败及重试。调整目录结构时核对 [bundle.ts](src/bundle.ts) 和 [流程测试](tests/flows.test.mjs)。

## 维护 AI 安装提示词

[安装提示词](src/installation.ts)使用受审的目录项和下载清单。新增依赖时，核对它是否必须同级安装，是否支持已有版本，以及没有运行环境时如何提示。Archify PR 和 Archify 使用同一版，随增强包保留根目录 NOTICE 与历史许可。组合只发所选步骤及必要依赖，各自使用公开 ZIP 地址。浏览器生成的组合包只在当前设备可用。

接入第三方工具前查阅官方安装说明和数据流向。在[研发工具页的数据](src/developerTools.ts)中区分本地技能、本地程序和远程 MCP，分别维护安装提示词、已有用户的试用示例及官方来源。不要在提示词中放密钥、私有地址或用户目录。撤下时同步移除依赖映射、工具入口和引用。

使用 [安装测试](tests/install.test.mjs) 检查剪贴板拒绝时的多行文本、手机端操作、替换项和按需依赖。提示词按工具实际能力分流，不预设模型、命令前缀或安装目录。只支持对话时提供用法，保留上游真实路径与必要的工具依赖说明。集成试验只在隔离项目中进行。准备一个已有的原版技能、一个缺失技能和一个同名定制技能，确认首次只补齐缺项，再次执行没有改动原有文件。

## 更新或撤下

- **检查上游** 运行 `npm run check:updates` 检查全部条目，或用 `npm run check:updates -- frontend-design` 检查单项。命令联网比对固定版本和默认分支的技能目录、许可等变动，只报告差异。另行核对外部依赖和独立授权。
- **升级版本** 阅读差异，复核许可与权限，修改 `ref` 和有变化的字段，同步更新讲解与示例。仅修正文案时可直接验证，无需改动上游日期或重新打包。
- **撤下条目** 同时移除对应的 `catalog/<id>.json`、`guides/<id>.md` 和 `public/downloads/<id>.zip`，清理 [src/outcomes.json](src/outcomes.json) 的对应条目、精选、图标、排序、上新清单、抖音选品和指南里的相关引用，替换依赖该条目的测试样例，再重新打包。撤下会移除后续发布的站内下载入口，用户已下载的文件仍会保留。

Project Goals 的源目录内只有检查器入口。打包时按上游安装逻辑取同一提交的 `tools/elemental.py` 写入包内的 `scripts/elemental.py`。升级时同时复核上游安装脚本和检查器，确认独立解压后可用。两个上游仓库均提供 `empirical-research`，本站保留 Dan McAteer 的实现，避免同名目录互相覆盖。修改产品经理页的离线示例前，用 `node scripts/retry-study.mjs` 复查[试验记录](docs/goal-study.md)。

## 推荐依据与站内统计

- **外部数据** 用已登录的 GitHub CLI 配合 curl 运行 `npm run sync:stats`。核对 [公开数据快照](src/popularity.json) 中的来源、数值和采集日期。无法取得的数据保留原日期和数值。只需补齐缺少安装量的条目时可用 `npm run sync:stats -- --missing`。抖音推广应核对视频编号、作者、原仓库和实际用途，不把评论、宣传或全仓 Star 记为单个技能的点击量。
- **新增和下架** 同步调整 [worker.js](feedback/worker.js) 中的技能 ID 白名单。新增先部署服务，再发布前端。下架先移除下载入口，随后关闭对应 ID 的写入。历史汇总不会因下架自动删除。
- **部署服务** 当前使用 ChatGPT Sites 独立托管统计接口。自行部署时将 [建表脚本](feedback/0000_feedback.sql) 应用到新的 D1 数据库，以 `DB` 绑定到模块 Worker，入口使用 `feedback/worker.js`。若域名不同，同时修改 Worker 的 `origin` 及 [前端统计模块](src/feedback.ts) 的 `endpoint`、`preview`。检查 `GET /v1/stats` 汇总与页面跨域请求。站点发布命令只更新 GitHub Pages。
- **验证** 运行 `npm test` 在内存数据库检查重复投票、撤赞、浏览去重和参数验证。浏览器交互测试使用本地预览，避免污染真实数据。

## 打包与验证

新增、升级或撤下后执行 `npm run pack:skills`。命令按固定提交获取上游归档，缓存到 `.cache/`，重建所有独立 ZIP 和 `src/downloads.json`。检查变更范围，随条目提交相关 ZIP、清单与必要的许可文件。

提交前运行 `npm run build` 和 `npm test`。构建包含 `npm run check:skills`，可单独离线核对元数据、压缩包入口、来源、许可标识和 SHA-256。再用 `npm run preview` 检查搜索、详情、来源和下载，核实压缩包包含实际依赖的文件和完整许可。请在 PR 中说明验证范围及未实测的环境。
