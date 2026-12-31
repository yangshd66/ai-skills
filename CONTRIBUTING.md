# 推荐与维护技能

只想推荐一个好用的技能？先在站内搜名称或作者，再填写[推荐技能表单](https://github.com/yangshd66/ai-skills/issues/new?template=skill.yml)。请附上原始目录链接和一个具体任务，示例中不要放密钥或私人数据。

## 新增收录

在项目根目录使用 Node.js 22.12 及以上版本，首次运行 `npm ci`。打包需要 `curl`，浏览器测试需要本机安装 Google Chrome。

1. **检查来源。** 在上游 GitHub 仓库选定一个提交，逐项阅读该版本的 `SKILL.md`、脚本和引用文件。核对是否依赖目录外的资源、远程下载、命令行工具、凭据或付费服务，标出会读取、写入或发送哪些数据。不要直接运行未审查的脚本。
2. **核实许可。** 当前打包器支持 MIT 和 Apache-2.0。确认许可覆盖所选目录，保留原始许可、版权声明、NOTICE 和字体等素材的独立授权。若声明分散在目录外，在 [打包脚本](scripts/packages.mjs) 中补齐对应文件。授权范围不明时先留在 Issue 中讨论。
3. **写中文讲解。** 参照 [Frontend Design](catalog/frontend-design.json) 新建 `catalog/<id>.json`，每个技能一份。站点自动收录，首页精选、图标和推荐顺序可在 [src/catalog.ts](src/catalog.ts) 配置。

| 字段 | 填写方法 |
| --- | --- |
| `id`、`title` | 用上游 `SKILL.md` 的 `name` 作为唯一 ID 和 JSON 文件名（不含扩展名）。ID 最长 64 个字符，由小写字母和数字组成，可用单个连字符分隔。标题用易读的技能名称。 |
| `repo`、`ref`、`path`、`updated` | 填 `作者/仓库`、完整 40 位小写提交 SHA、相对仓库根目录的技能目录，以及该版本下技能目录最后一次变更日期（YYYY-MM-DD）。 |
| `license`、`licensePath` | 许可标识和该提交中相对仓库根目录的许可文件路径。 |
| `category`、`tags` | 从开发工具、设计创意、内容写作、办公效率、数据分析、测试质量中选一类，并写一组可检索的标签。 |
| `summary`、`intro`、`example` | 一句话说清用途，展开说明适用场景、输入和产出，再提供一条能直接试用的提示词。 |
| `steps`、`requirements`、`maintenance` | 用若干组 `title` 和 `body` 解释关键步骤为何这样设计、有什么取舍。另列运行条件、风险和下次更新时可复查的具体案例。 |

## 更新或撤下

- **检查上游** 运行 `npm run check:updates` 检查全部条目，或用 `npm run check:updates -- frontend-design` 检查单项。命令联网比对固定版本和默认分支的技能目录、许可等变动，只报告差异。另行核对外部依赖和独立授权。
- **升级版本** 阅读差异，复核许可与权限，修改 `ref` 和有变化的字段，同步更新讲解与示例。仅修正文案时可直接验证，无需改动上游日期或重新打包。
- **撤下条目** 同时移除对应的 `catalog/<id>.json` 和 `public/downloads/<id>.zip`，清理精选、图标、排序和指南里的相关引用，替换依赖该条目的测试样例，再重新打包。撤下会移除后续发布的站内下载入口，用户已下载的文件仍会保留。

## 打包与验证

新增、升级或撤下后执行 `npm run pack:skills`。命令按固定提交获取上游归档，缓存到 `.cache/`，重建所有独立 ZIP 和 `src/downloads.json`。检查变更范围，随条目提交相关 ZIP、清单与必要的许可文件。

提交前运行 `npm run build` 和 `npm test`。构建包含 `npm run check:skills`，可单独离线核对元数据、压缩包入口、来源、许可标识和 SHA-256。再用 `npm run preview` 检查搜索、详情、来源和下载，核实压缩包包含实际依赖的文件和完整许可。请在 PR 中说明验证范围及未实测的环境。
