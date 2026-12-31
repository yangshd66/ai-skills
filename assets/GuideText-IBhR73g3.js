import{c as jn,d as Jn,o as Mn,a as Pn,b as oe,e as Ln,u as $n,f as On,g as Fe}from"./index-DSkCRXYw.js";const Nn={name:"file-down",size:24,node:[["path",{d:"M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z",key:"1oefj6"}],["path",{d:"M14 2v5a1 1 0 0 0 1 1h5",key:"wfsgrz"}],["path",{d:"M12 18v-6",key:"17g6i2"}],["path",{d:"m9 15 3 3 3-3",key:"1npd3o"}]]},qn=jn(Nn),Un=`## 少一个输入框，真的会多一些报名吗

假设报名表需要填写昵称、邮箱和职业。团队准备把职业改成选填，希望更多人完成报名。先请助手写一页实验约定，把访客何时入组、什么时候算成功、重复提交怎样处理说清楚。这样即使表单换了页面，也能沿用相同口径。

## 实验约定示例

- 首次打开报名表时按访客等比分组，回访沿用原分组。
- A 组保留职业必填，B 组改为选填，其他字段和顺序不动。
- 主指标为入组后 24 小时内成功提交的访客占比，每人只计一次。
- 同时观察每组访客中最终留下有效职业信息的比例，衡量后续服务的影响。

## 先用一小组假数据试算

| 组别 | 入组人数 | 报名人数 | 报名率 |
| --- | --- | --- | --- |
| A | 200 | 40 | 20% |
| B | 200 | 44 | 22% |

示例中相差 2 个百分点，相对提升 10%。这组数字只用于核对算法，无法据此宣布胜出。

正式启动前，再给出历史报名率、每日入组人数和最小值得采用的提升幅度，请助手估算所需样本与周期。最后一批访客同样要留足 24 小时观察时间。
`,Wn=`## 用一张图解释「为什么没有重复发货」

假设你在复盘一次支付故障。支付平台连续发来了三条成功通知，客服担心用户收到了三件商品。此时，能让大家沿着一次请求看清**哪个判断拦下了第二条通知**，比列出所有微服务更有帮助。

### 先交代边界，再交给助手画

给助手一段脱敏后的回调日志和处理入口文件。如果只有需求文档，要求它把目标行为标为「设计预期」。下方是评审时可采用的一组示例检查项。

| 回调场景 | 图上需要看到的判断 | 需要追到的结果 |
| --- | --- | --- |
| 首次成功 | 订单能否从待支付变更为已支付 | 产生一次发货任务 |
| 重复到达 | 已支付状态能否阻止再次写入 | 返回成功，不再发货 |
| 签名无效 | 在哪一步拒绝请求 | 订单不变，不写入队列 |

如果订单变更与发货任务分两次写入，再追问一次「第一步成功、第二步失败，谁来补偿」。图上找不到这条路，就把它列为待查问题。这样交给研发的还有一份可以逐条验证的故障清单。

## 从评审稿到交付物

1. **内部评审**。先打开独立 HTML，沿着一条路径讲解。点开对应节点，检查证据是否真的来自这次提供的文件。
2. **调整图稿**。按 \`Shift+E\` 进入直接编辑。时序图主要支持改标签。换成架构图时还可以拖动节点，保存编辑补丁，保留原始结构化图稿。
3. **分享给不同读者**。技术评审保留能展开细节的 HTML。只需要放进文档时导出 SVG，先确认图中是否带有敏感路径。

想预先看看真实交互方式，可以访问 [官方交互示例](https://archify.si/zh/gallery)，也可以用 [Mermaid 编辑器](https://archify.si/zh/mermaid-editor) 试一小段已有图稿。
`,Zn=`## 把「加个导出」问到可以开工

小说工作台收到一条需求，「能不能把作品导出去？」如果你直接让助手列格式，可能会得到一长串选项。试着让它先看现有章节列表和一份脱敏稿件，再扮演接手稿件的编辑，每次只追问一个会影响交付的问题。

> 作者要把前三章交给编辑试读。请先确认收件人要拿文件做什么。讨论期间只输出文字，等我选定方案再写设计稿。

## 一轮对话会改变什么

假设编辑的回答是「我要逐段批注，作者还在改第四章」，可以得到这样一份方案比较。

| 候选方案 | 编辑能做什么 | 作者需要注意什么 |
| --- | --- | --- |
| 导出所选章节的文档 | 离线批注并回传 | 需要标明稿件版本 |
| 生成在线阅读链接 | 始终看到最新稿件 | 需要限制可见章节和访问权限 |

选择文档方案后，让助手复述章节顺序、缺章处理和文件命名。再拿一部只有两章的作品试问「选前三章时会导出什么」。把回答补进设计稿，开发者就有了第一条边界用例。

如果读者只是想存档，下轮改掉收件人和用途，重新比较方案。技术选型可以等使用方式明确后再定。
`,Xn=`## 给连载小说做一套能认出来的封面

以三卷悬疑故事《夜航日志》为例。第一卷出现一枚锈蚀罗盘，第二卷出现一段断绳，第三卷才找到航海钟。把这三个物件连同封面尺寸、书名和署名交给助手，请它先用 Markdown 说明整个系列如何表现「航向逐渐偏离」。

## 从设计说明挑出可复用的规则

下面是一份设计说明的局部示例。先判断这些规则能否同时容纳三个物件，再制作第一张。

| 画面元素 | 系列中保持一致 | 每卷可以改变 |
| --- | --- | --- |
| 底图 | 墨蓝纸面、细密刻度 | 刻度偏移的角度 |
| 主体 | 单个物件占画面中部 | 罗盘、断绳、航海钟 |
| 文字 | 书名左上对齐 | 卷名和序号 |

先导出一张竖版 PNG，把它缩到书架里的实际显示宽度。若刻度和罗盘糊成一片，优先疏开刻度，让罗盘轮廓更清楚。过细的文字可以通过增加字重处理。

把确定的说明、字体名和第一张成品放在一起。下一次只换物件和卷名，并要求沿用已确认的规则。中文书名有缺字时，替换为覆盖相应字符且授权可用的字体后再出图。
`,Yn=`## 一个被误会的配角，会怎么回答？

《末班邮袋》里，沈遥从旧邮袋夹层找到一封信。修过袋子的老周成了她第一个怀疑的人。如果提前把真相和盘托出，老周很容易在登场时就替读者排除所有错误答案。

### 先给他一张只写亲历的纸条

新开一段对话，指定用中文推演角色。交给助手的材料只写到本场开始。

- 老周是退休邮递员，带过沈遥三年，习惯叫她“小沈”。
- 五年前他补过十八号邮袋，只记得当时领的是蓝线。
- 他今天第一次见到这封信，担心徒弟认定他扣过邮件。

### 用同一件事追问两次

> 沈遥把信推到他面前。“师傅，您当年为什么不给我？”

一种可能的答法是“小沈，你先把袋子翻过来。哪道口子里掏出来的？”等她指到蓝线，再问“这针脚总归是您的吧？”

第二句可以答“线是我领的。你指的这针，我得戴上眼镜看看。”他承认了自己能确认的部分，又留下一个可以马上去做的动作。

### 检查他有没有知道得太早

把草稿里“那封信是你姐姐后来塞的”交给助手复核。请它找出老周凭什么知道寄信人和时间。缺乏证据时，可把断言改成疑问，或者在更早一场安排他亲眼看见投信的人。
`,Hn=`## 改准一封容易引起误会的通知

假设你经营一家陶艺工作室，课程公告里写着「报名后可随时调整上课时间」。实际规则是开课前两天可以免费改期一次，之后需联系前台。你想修正承诺，又想保留老师原先写给学员的口吻。

把完整公告和改期规则一起交给助手，圈定这一句，要求返回改稿与理由。局部编辑可以跳过整篇逐轮检查，尤其适合已经排好版、只剩一处事实待确认的稿件。

## 对照示例

> 开课前两天可以免费改期一次。过了这个时间，给前台发条消息，我们帮你看看还有哪些场次。

这里仍有一个值得追问的词。「前两天」究竟按日历日计算，还是精确到开课前 48 小时？把这条疑问交给负责人确认后再定稿。若采用小时制，可以请助手举一个周六下午三点开课的具体例子，核对截止时间。

最后把改过的句子放回公告，连同标题和报名按钮一起朗读。若标题还写着「随时改期」，另开一轮只改标题，保留已经确认的正文。
`,Kn=`## 让首屏替访客回答「点进去能看到什么」

为线下手作课写报名页时，先告诉助手访客从哪里来。看完制作视频的观众知道成品长什么样，往往更关心零基础能否完成、什么时候能上课。准备课程时长、可选场次、材料清单，以及按钮点击后实际打开的页面。

> 周末有两场两小时的装订课，新手可参加，材料包含在学费里。点击后先选日期，再填写报名信息。请分别从成品和时间安排切入，写两套首屏文案。

## 两种写法的局部示例

**从成品切入**

> 亲手装订一本随身手账
>
> 两小时，从折页到穿线。第一次做也可以，纸张和工具都已备好。

**从时间切入**

> 这个周末，留两小时做一本手账
>
> 两场装订课任选一场，选好日期后再报名。

两版都可以配「查看周末场次」按钮。让一位没看过课程介绍的人读完首屏，复述需要自带什么、下一步会发生什么。若对方误以为点击就要付款，优先修改按钮附近的说明。

后续可把访客原话补进简报，再生成一版只回应这个疑问的文案，便于比较。
`,Gn=`## 让读者一眼找到上次读到的章节

给连载小说做详情页时，准备一张封面、一条很长的章名、最近更新日期，以及两个用户状态。第一次打开的访客想知道故事讲什么，读到第十二章的人通常只想接着读。把这组差异直接写进设计任务，助手就能围绕阅读动作安排版面。

> 用同一份章节数据画两版简图。第一版突出书封和简介，第二版把最近阅读放在开头。说明各自适合谁，先保留当前站点的字体和导航。

## 选稿时检查哪些细节

下面是一份示例，展示同一个位置该如何随数据变化。

| 读者状态 | 首屏主操作 | 紧邻的辅助信息 |
| --- | --- | --- |
| 没有历史记录 | 从第一章开始 | 全书 24 章，连载中 |
| 已读完第十二章 | 继续读第十三章 | 上次阅读时间 |
| 已追到最新章 | 回看第二十四章 | 最近更新日期 |

确认方案后再让助手实现。把窗口收窄到 360 像素，换上最长的章名，检查按钮是否被挤出画面。接着清空阅读记录，核对主操作和跳转目标是否一起恢复。这样能提前发现只换了按钮文字、链接仍指向旧章节的问题。
`,Vn=`## 给推理小说画一张能修订的线索图

准备三份简短笔记，分别记下失物、目击者和车站广播。让助手将笔记作为文件卡片放入画布，用一张文字卡片写出尚未证实的猜想。以后补写证词时，只需改来源笔记，画布仍然指向同一份材料。

## 先核对一条连接

假设证词卡片写着「九点还听见了钟声」，广播记录却显示钟楼当天停用。请助手从证词连向记录，在连线上标出矛盾。下面仅展示一条边的示例，两个节点编号要换成你画布中已有的编号。

\`\`\`json
{
  "id": "93aff0013a032c44",
  "fromNode": "0b561043e2aa174a",
  "toNode": "43cc41ce631a004d",
  "label": "钟楼停用，声音从哪来？"
}
\`\`\`

拖动证词卡片，确认连线跟着移动。若箭头指错对象，请助手按编号核对起点和终点，避免凭相似标题重新匹配。

## 下一章出现新证据时

给助手当前的 \`.canvas\` 文件，要求只在空白区域添加录音卡片并保留原有位置。交稿前检查每个引用文件都能打开，再把已证实和待查的线索分组。这样回看前几章时，能分清读者已经知道什么。
`,Qn=`## 让助手回答「还有哪几条配音没交」

假设制作团队已有两个内部接口，一个按集数列出配音任务，一个按任务编号读取交付记录。把接口说明和一页脱敏样本交给助手，指定只做查询，先用模拟数据把完整问题走通。你可以直接用自然语言验收工具设计。

## 用同一条问题检查两个工具

> 找出第三集已经截止、还没有交付记录的对白。按角色分组，保留任务编号。遇到接口读取失败时，单列为待核实。

工具调用示意如下。名称可以根据项目约定调整。

| 调用 | 示例返回 |
| --- | --- |
| \`voice_list_tasks(episode=3)\` | T17、T18，均已截止 |
| \`voice_get_delivery(id="T17")\` | 查询成功，记录为空 |
| \`voice_get_delivery(id="T18")\` | 读取超时 |

合理的回答只把 T17 放进未交清单。T18 需标记为待核实。若助手把两者混在一起，就让它修改工具返回格式，用明确字段区分「没有记录」和「查询失败」。

再把每页数量限制到一条，看看助手能否继续读取下一页。把这道题和标准答案留在评估集中，后续调整接口或工具描述时可反复检查。
`,et=`## 从分镜笔记里筛出待剪的镜头

一集漫剧有几十个镜头，制作人只想看哪些已经配音、还没进入剪辑。若每个镜头已有独立笔记，可以让助手直接读出状态和负责人，每次打开视图都能看到当前进度，省去维护另一份清单的工夫。

## 先用三个镜头试排

在笔记库的「镜头」文件夹下准备三篇笔记。给其中两篇填上 \`status: 待剪\`，另一篇填 \`status: 完成\`。用 \`owner\` 记录剪辑人。请助手按这些实际属性生成一份 \`待剪镜头.base\`，配置示例如下。

\`\`\`yaml
filters:
  and:
    - 'file.inFolder("镜头")'
    - 'file.ext == "md"'
views:
  - type: table
    name: 待剪镜头
    filters: 'status == "待剪"'
    order:
      - file.name
      - owner
      - status
\`\`\`

在只放了这三篇笔记的测试库里，打开表格应该只有两行。将其中一篇待剪笔记改为「完成」，核对视图是否只剩一行。如果负责人一列为空，点开原笔记看看有没有填写 \`owner\`。

接下来复制这份视图，将第二个视图的条件改为「完成」。把状态筛选留在各自的视图内，两个视图就可以共享文件夹范围。若漏了镜头，优先检查属性里存的是单个文字值还是列表。
`,nt=`## 一条访谈原话，在三篇文章里保持一致

如果你正在整理系列访谈，同一句话可能出现在人物小传、选题大纲和后续采访提纲里。给助手一篇已校对的速记，要求保留逐字内容，为选中的段落补一个稳定的标识。三篇文章都可以嵌入这段话，之后只在原稿里校正错别字。

## 两份笔记的写法示例

在唯一名为「老街访谈」的来源笔记中，标识放在段落末尾，前面保留一个空格。

\`\`\`markdown
以前收摊时，总有人把最后一张凳子留在门口。 ^last-stool
\`\`\`

在选题大纲中，用嵌入显示原话，用普通链接回到采访现场。

\`\`\`markdown
## 黄昏的街口

![[老街访谈#^last-stool]]

> [!question] 下次追问
> 那张凳子是留给谁的？

[[老街访谈|查看完整记录]]
\`\`\`

## 怎样知道引用仍然有效

在 Obsidian 阅读视图里打开大纲，核对原话是否完整、链接是否指向正确文件。有同名速记时补全库内路径。如果准备把文章交给外部编辑，再请助手输出一份展开引用的普通 Markdown，逐句确认引文和署名。
`,tt=`## 把试播反馈做成一份能现场讨论的汇报

假设你要在制作会上决定是否重剪漫剧开场。手头有一份试播记录、两张分镜图和上期例会的演示文稿。把这三份材料交给助手，先让它提取原稿中的文字和备注，给缩略图标上页码，再选出适合新内容的版式。

## 给每一页安排一个问题

这份示例只用三页。数字是为了演示讲述方式，制作时换成实际试播记录。

| 页标题 | 页面上展示 | 放进讲者备注 |
| --- | --- | --- |
| 观众在哪里停下 | 20 人中有 8 人在片头结束前退出 | 播放环境、统计区间 |
| 开场先交代什么 | 原版和候选版的第一帧并排 | 剪掉哪些对白，保留哪些线索 |
| 下次试播看什么 | 两版开场的对照计划 | 分组方法与反馈问题 |

让助手把首张图做成能在 PowerPoint 里改数值的图表。第二页沿用模板的左右对照版式，两张图用相同裁切比例。退出时间只能说明现象，别把「片头太长」提前写成确定原因。

交付前把演示文稿逐页渲染，重点看长标题有没有压住图片、旧的页脚日期有没有残留。再切到讲者视图，确认统计口径能在演讲时看到。
`,rt=`## 用两封相似的信做一次连戏登记

《明日邮戳》的关键在于观众先把两封红信当成同一封，随后发现它们同时存在。如果美术把两封信画成不同大小，谜面会提前消失。两张图都画上邮戳，又会抹掉唯一的区别。

准备三场简短剧本，依次写阿棠锁信、收到来信、开抽屉核对。让助手按出场顺序盘点道具，先写两封信共有的外观，再给每一封起一个能在分镜里复用的名字。

> 纸张、颜色和尺寸相同。原信从头到尾没有邮戳，来信正面右上角盖了次日邮戳。请列出每场结束时各自在哪里，不要给来信补写寄件人。

## 设定摘录示意

| 道具 | 固定识别点 | 场次变化 |
| --- | --- | --- |
| 抽屉里的原信 | 暗红横式信封，无戳 | 第一场锁入抽屉，第三场抽屉打开后仍留在原处 |
| 收件槽里的来信 | 同款信封，正面有圆戳 | 第二场落入槽内，第三场被带到抽屉旁 |

定稿时把两条记录分别交给画师。需要改变来信的邮戳位置时，只调整来信条目，再复查它出现的场次。拿信的左右手和翻转动作留到分镜表登记，避免美术设定限制每一镜的表演。
`,it=`## 先画好一封信，再做第二封

《明日邮戳》里两只信封要看起来出自同一批纸。第二只只比第一只多一枚邮戳。分别写两份完整描述去画，纸张纹理、折痕和光照都可能变化。可以把任务拆成基础图和一次局部修改。

选择轻量模式，让助手先为道具正面写一条短提示词。把文字复制到你使用的绘图工具，挑出一张轮廓、光线都符合预期的图，保存为原信。

## 提示词示意

**基础图**

> 暖灰色平面上，一只暗红色横式纸信封，正面朝上，垂直俯拍。哑光纸张，左下角有一道浅折痕。柔和均匀的光线，四边完整入画，表面空白。

**来信的局部编辑**

> 沿用参考图，仅在信封右上角增加一圈略有断墨的深蓝圆形邮戳。戳内留白，保留纸纹、折痕、边缘、光线与原构图。

## 检查一处变化

把两张图叠放，交替显示上层。如果信封边缘跳动，回到基础图，使用支持选区编辑的工具只重绘右上角。日期是剧情关键信息，留到后期统一排字。最终将两张图分别标成原信和来信，避免分镜引用错图。
`,ot=`## 同一个故事，第一集停在哪里

以原创微小说《明日邮戳》为例。12 月 4 日夜，阿棠把自己写好的红信封锁进抽屉。几分钟后，她从邮局收件槽捡起一封同款信，邮戳却写着 12 月 5 日。她拉开抽屉，原来的信还在。

把这三段按章节顺序交给助手，选择短篇直读。先要求列出每次发现改变了什么，再给它一个实际限制，比如只能用邮局这一个场景拍两集。

> 请给我两个断集方案。每个方案写出最后一幅画面、观众还不知道什么，以及下一集开头要补拍的动作。不要猜是谁寄出的信。

## 比较两种切法

| 断集位置 | 留给观众的问题 | 下一集需要准备 |
| --- | --- | --- |
| 第二章看清日期 | 这是阿棠锁好的那封信吗？ | 开锁、拉开抽屉、两封信同框 |
| 第三章两封信同框 | 谁能提前一天寄信？ | 新的调查线索，需要作者补充 |

如果只拿到了这三章，第一种更容易继续制作。第二种的结尾更有冲击力，但原文还没给出下一步调查的依据。把这处缺口先写进改编备注，就能看清下一次该找作者补什么，避免提前把助手猜出的答案写进剧本。
`,st=`## 用两条镜头记录找出一次穿帮

《明日邮戳》规定观众到第 10 秒才看清信封日期。第二镜结束时，阿棠右手捏着信封，背面朝外。第三镜从第 7 秒开始，第一帧就出现了清晰的正面邮戳。

新开一次会话，贴上剧本要求和两镜的起止记录。要求助手只检查信封朝向与日期首次出现的时间。没有上传影片时，审查范围限定为文字分镜。

## 问题单摘录示意

**REV-001 · 邮戳提前出现**

- 位置在第二镜末帧与第三镜首帧之间。
- 前一镜能看到信封背面，后一镜已经能读清正面日期，缺少翻面动作。
- 观众会提前三秒拿到线索，第四镜的揭晓失去作用。
- 保留前两镜和第四镜。第三镜从背面开始，补上翻面动作，让手指盖住日期，直到第四镜才移开。

## 用原问题单复查

拿到修订稿后，沿用同一编号复查这三秒。若已拿到视频，暂停在剪切点两侧，各截一帧看手指和信封的相对位置，再按正常速度播放一遍。确认日期确实能读清，才可以把画面问题标为解决。只有文字稿时，保留成片待核对的备注。
`,ut=`## 把谜底留到最后两秒

《明日邮戳》有一场 12 秒的无对白戏。今天是 12 月 4 日，阿棠从邮局收件槽拿到一封盖着明天邮戳的信。观众必须先明白她在做什么，再看清日期。

用轻量模式提供人物站位、信封朝向和揭晓时间。要求助手先写镜头表，等你确认节奏后再补首帧提示词。

| 时间 | 画面示意 | 切镜依据 |
| --- | --- | --- |
| 0–3 秒 | 中景，阿棠在左，右侧收件槽落下一封红信 | 金属轻响，阿棠转头 |
| 3–7 秒 | 近景，右手拾起信封，背面朝向观众 | 信封升到胸前 |
| 7–10 秒 | 肩后看信封翻面，拇指暂时盖住日期 | 指尖开始移开 |
| 10–12 秒 | 特写，右上角露出 12 月 5 日 | 留给观众读完日期 |

## 只看首帧，检查有没有泄底

单独读第三镜的首帧提示词。合理的起点可以是「阿棠的右手捏着暗红信封，背面朝外，柜台在画面下方」。如果里面已经出现清晰的日期，请助手把翻面过程移回动作栏，把可读的日期留到第四镜。最后把四张草图按时长排一遍，看看观众是否有时间读清线索。
`,lt=`## 把一次满意的审稿变成可以反复试用的技能

假设编辑每次都要核对小说人物的称呼。给助手一张人物表和一段你改过的稿件，保留修改理由。例如角色在公开场合叫「顾老师」，私下才叫「阿遥」。请它先写出哪些情况需要提醒、哪些情况留给作者判断，再起草 \`SKILL.md\`。

## 第一轮只测三个场景

让助手把下面三种输入整理进 \`evals/evals.json\`，同时保留各自的期望结果。这份示例故意放进了一条容易误报的对白。

| 输入片段 | 理想反应 |
| --- | --- |
| 全校集会上直呼「阿遥」 | 标出原句，提示核对场合 |
| 两人独处时叫「阿遥」 | 保留原文 |
| 只写「她叫了一声阿遥」 | 询问场合，暂缓判断 |

请助手分别在启用和未启用技能时审读同一段稿件，把结果分开保存。对照时先看是否漏掉错误、是否改坏了本来合理的对白，再看解释是否方便作者判断。

如果两组都能轻松通过，可以加一段「台上回忆私下谈话」的嵌套对白。拿这样的新例子检验规则，比让助手把原先的答案背得更熟更有用。
`,ct=`## 让读者自己听出犹豫

在《末班邮袋》里，沈遥想知道一块补丁是不是师傅缝的。老周看了半天也没正面回答。这里要保住的，是读者一时拿不准他在回忆还是在躲。

### 先听一遍原稿

> “这针，我得戴上眼镜看看。”老周迟疑了。他显然有些犹豫，一时还拿不定主意。沈遥把袋子往他面前又推了一寸。

第一次只让助手诊断，点名检查对白后的两句解释。要求它说出每句话分别增加了什么信息，同时保护“这针”后面的停顿。那是老周说话的习惯。

### 第二次只改这一处

局部精修示意如下。

> “这针，我得戴上眼镜看看。”
>
> 沈遥把袋子往他面前又推了一寸。

留着沈遥推袋子的动作，读者能感到她还在等一个答复。如果下一段需要写老周看清针脚，还得确认他何时戴上了眼镜。这个动作可以留到他真正开始辨认的时候再写。

### 怎么决定要不要接受改稿

把原稿和精修稿分别读出声。两个人的语气是否还能分辨？师傅有没有突然承认自己缝过补丁？如果助手擅自加上“他心虚地避开目光”，就会把一段尚无定论的证词写成暗示有罪。把这层判断删掉，再核对相邻段落。
`,at=`## 从一封迟到的信搭出第一卷

《末班邮袋》的开场已经有了。撤站前夜，沈遥在点过两遍的空邮袋里摸到一封信，信封上是失踪五年的姐姐的笔迹。要把这个开场撑成一卷，先想清楚**卷末读者会得到哪个答案**。

### 先比较两条故事线

第一次只让助手讨论结构，暂时不建文件。把两个限制写进请求里。

> 本卷必须解释信为什么今天才出现。姐姐是否活着，留到下一卷。每个方案都要给一条能在开头看见的证据。

如果选“信一直藏在邮袋里”，早期就得让读者见过袋子的破损。若选“有人趁清点调包”，则要提前交代谁能进库房。两种方案会改变前几章需要出场的人。

### 把选定方案拆到章

假设采用旧信路线，下面是一段细纲示意。

- **第一章**。沈遥从裂开的内衬里抽出信，读者看见两层不同颜色的缝线。
- **第三章**。退休师傅认出蓝线，沈遥以为他藏了信。
- **第六章**。旧照片显示封袋前就有蓝线。师傅的嫌疑减轻，另一层缝线还没有解释。

### 续写前做一次倒查

只要求补第三章细纲，停在沈遥决定查照片的地方。若她已经用照片质问师傅，就让助手标出她第一次见到照片的章节，修正顺序再动笔。这样改动只涉及一段计划。
`,ht=`## 检查一张照片是怎么提前出现的

《末班邮袋》写到第四章，沈遥终于能拿出照片证明老周没说谎。试读者却问“他不是明天才来吗？”这时最有价值的审稿意见，是指出哪一句让读者形成了错误的时间预期。

### 把前后两处证据一起交过去

> 第三章，撤站前夜八点。老周说“照片在老屋，明早我带来。”第四章，当晚九点。沈遥把老周带来的旧照片压在台灯下。请用 solo 模式只读审稿，保留两章的时间和老周的承诺。

如果只有第四章，助手很难知道照片有什么问题。有前因和后果，才有机会区分作者漏写的步骤与人物故意撒的谎。

### 一条可执行的意见应该有多具体

以下是报告片段示意。

- **位置**。第四章“老周带来的旧照片”。
- **影响**。读者会以为已经过了一夜，后面“十点装车”的期限也失去紧迫感。
- **最小改动**。当晚只能拿到照片的翻拍件。若前文确认老屋有人，可以补一通请家人代拍的电话。

### 再查改法有没有带来新矛盾

假如老屋已经空置，代拍的建议也站不住脚。此时把第四章改为沈遥先核对维修登记，照片仍留到次日。复查接下来的对话，删掉她尚未见到照片就作出的确定判断。
`,ft=`## 一万字写完一个悬念

如果《末班邮袋》只写一篇，可以把范围收窄到撤站前的一个晚上。读者想知道信为什么会迟到五年，沈遥则必须在旧物运走前查明缘由。两个问题能用同一场行动推进。

### 在开写前锁定三个条件

> 采用沈遥的第一人称。只写八节，目标一万字。谜底必须能从前半篇出现过的东西里推出来，结尾不靠陌生人上门解释。

先看助手写出的 \`设定.md\` 和 \`小节大纲.md\`。检查每节结束时，有没有一件事情变得和开头不同。如果连续三节都是“我觉得师傅有事瞒着我”，把其中一节改成一次会留下结果的求证。

### 导语和第一节怎么接

下面两句示意场景如何往前走。

> 封条贴到一半，信从袋底掉了出来。五年前的邮戳底下，是姐姐写的“小遥亲启”。
>
> “十八号，报废。”师傅在电话那头说。我把准备打钩的笔搁下了。

第二段给沈遥安排了一个必须马上回答的问题。试写时先看这两段能否接上，再决定是否需要补一段姐妹往事。

### 给结尾留一次回看

读完初稿，把解释谜底的最后一节遮住。让助手只列前七节里能支持答案的证据和所在位置。假如关键的补袋记录到结尾才露面，就提前安排沈遥签收整本维修簿。
`,dt=`## 找出「编号开头的零去哪了」

仓库管理员导入一批货号后，发现原本不同的 \`007\` 和 \`7\` 变成了同一个商品。把两行脱敏样本交给助手，再提供一次正常的手工录入作为对照。要求先跟踪这两个值经过的每个位置，只记录货号和类型，暂缓修改代码。

## 在第一次变化的地方停下来

下表是假设的调查记录。把数据类型也记下来，就能看出问题是在导入时发生，还是在展示时发生。

| 检查点 | 第一行 | 第二行 |
| --- | --- | --- |
| 原始 CSV | \`007\` | \`7\` |
| 解析后的字段 | 字符串 \`"007"\` | 字符串 \`"7"\` |
| 请求发送前 | 数字 \`7\` | 数字 \`7\` |

如果得到这样的结果，让助手检查组装请求时是否把所有列都转成了数值。只在测试环境调整货号一列的转换规则，再用同一份文件重跑。两条货号要能区分，数量列还要可以正常求和。

如果解析后的第一列就已经丢了零，调查应提前到文件读取环节。保留这份最小样本，补一条导入后再导出的回归测试。以后换解析库，也能用相同输入检查是否丢失信息。
`,pt=`## 给「保留手工排序」写一条能抓住错误的测试

假设歌单支持把某一首歌移到最前。当前实现每次都顺便按名称重排其余歌曲，破坏了用户手动排好的顺序。把这条复现路径交给助手，要求先在现有测试框架里写一条行为测试，给你看实际失败原因后再动实现。

## 三个元素就够复现

下面以已存在的 \`moveFirst\` 函数和 Vitest 为例。剩余两首歌刻意按字母逆序摆放，重排后很容易看出差别。

\`\`\`ts
it('置顶后保留其他歌曲的相对顺序', () => {
  const songs = ['C', 'A', 'B']
  expect(moveFirst(songs, 'B')).toEqual(['B', 'C', 'A'])
})
\`\`\`

如果收到 \`['B', 'A', 'C']\`，这条用例抓到了目标错误。如果报的是导入失败，先修正测试路径。把样本换成已经排好的 \`['A', 'B', 'C']\` 再置顶 C，两种实现就可能同时通过。

## 接着保护第二条规则

第一条用例通过后，再提出「歌曲已经在第一位时，顺序保持不变」。请助手单独验证它，最后一起跑完相关测试。这样后续整理数组处理逻辑时，仍能明确知道哪一种用户操作受到影响。
`,_t=`## 把两次等待合成一次，再量一遍

一张作者主页同时展示个人简介和最新作品。假设两个接口都只需要路由中的作者编号，代码却先等简介返回才去取作品。把该路由和两个查询函数交给助手，让它依据 \`async-parallel\` 规则核对参数来源，标出可以同时开始的操作。

## 一个可以对照的改动示例

若访问权限已经确认，两个查询独立，页面也需要等两份数据齐备后才展示，可以这样组织。

\`\`\`ts
const [profile, books] = await Promise.all([
  loadProfile(authorId),
  listBooks(authorId),
])
\`\`\`

如果作品查询需要先读简介中的专区编号，这段写法就不适用。请助手指出依赖的具体字段，并单列可以提前开始的请求。若作品列表允许单独失败，还需要为它安排独立的错误处理。

## 复查时把缓存条件写在旁边

用同一构建、相同作者编号和相同缓存状态各跑几次。服务端取数看服务端的起止日志，浏览器取数看网络面板。先核对两次请求的时间段是否重叠，再比较正文出现的时间。若请求已经并行但页面仍慢，下一轮可以检查首屏是否连同仅在编辑时使用的组件一起加载。
`,gt=`## 给播放页做一轮键盘检查

漫剧播放页通常会把静音、选集和全屏做成一排图标。鼠标能点开这些按钮，键盘用户却可能在看完一集后找不到下一集。把播放控件、选集弹层和相关样式一起交给助手，要求按包内规范逐处标注问题，先保留原代码。

## 一份便于复查的报告

下面的文件名和行号只用于示范。拿到自己的报告后，可以沿着位置直接打开相应组件。

\`\`\`text
PlayerBar.tsx:24  静音按钮只有图标，缺少可读名称
EpisodeList.tsx:38  集数使用仅响应点击的普通容器
player.css:71  焦点轮廓被移除，未提供替代样式
\`\`\`

先处理选集。把点击动作放到原生按钮上，开启弹层后仅用键盘选择第二集，再关闭弹层。核对焦点是否落到可继续操作的位置。接着切换静音，检查可读名称能否说明下一次按下会发生什么。

## 哪些地方还得打开页面看

固定在底部的播放条可能盖住最后一个按钮。把窗口高度缩短，按 Tab 一路走到末尾。若焦点框消失，把视口尺寸和当前集数写回报告，方便开发者按原条件复查。
`,mt=`## 验证刷新之后草稿还在不在

给助手一个本地编辑器地址，使用全新的测试会话。指定一段容易识别的文字，例如「第七场，雨停了」。请它先观察实际页面，找出编辑区、保存按钮和成功提示的可读名称，再编写复现脚本。测试时只操作临时稿件。

## 把保存提示和重新读取分开检查

下面是 Python Playwright 的示例片段。假设 \`page\` 已打开测试稿件，编辑器使用带标签的文本框，保存后有可见状态提示。

\`\`\`python
from playwright.sync_api import expect

draft = page.get_by_role("textbox", name="正文")
draft.fill("第七场，雨停了")
page.get_by_role("button", name="保存").click()
expect(page.get_by_role("status")).to_have_text("已保存")
page.reload()
expect(draft).to_have_value("第七场，雨停了")
\`\`\`

若第一条断言通过、第二条失败，就能把调查范围缩到保存结果和重新加载之间。请助手分别保留刷新前后的截图，核对两次打开的稿件编号和请求结果。若编号变了，还要检查刷新后是否跳到了新建页面。

对于自动保存的编辑器，可以去掉点击步骤，改为等待本轮编辑对应的保存状态变化。再用一段新文字重跑，避免上一轮留下的内容让测试误通过。
`,kt=`## 把「支持批量改名」交给另一位开发者

假设素材库已经能单独修改文件名，现在要一次给几十张分镜加上集数前缀。先交给助手现有单文件改名入口和确认过的需求，说明冲突时整批停止、预览期间不写文件。让它先读项目结构，再写一份可交接的 Markdown 计划。

## 截取第一项交付物检查

下面是一段任务示例。实际文件路径和测试命令需要从项目里核实。

**生成改名前后的对照表**

1. 在 \`tests/rename.test.ts\` 准备两张图片，其中一张的目标名已被占用。
2. 定义预期结果。对照表列出原名、目标名和冲突原因，两张图片都保留原名。
3. 在 \`src/rename.ts\` 实现只生成预览的函数，核对输入列表没有变化。
4. 用项目已有的测试命令运行这组用例，记录如何判断通过。

后续任务可以分别接入预览界面和确认执行。让助手指出执行前如何再次核对目标名，防止预览后又有人添加同名文件。

## 交接前的最后一问

请一位没参加讨论的人找出「用户取消后，哪个用例证明文件没有变化」。如果计划里找不到对应位置，就让助手补到具体任务中，再开始开发。
`,bt=`## 哪一集还差多少镜头

制作进度表里，每集都填了计划镜头数和已完成数。制片人每周都要算一次剩余工作量，还想知道整部作品做完了几成。把一份脱敏明细交给助手，要求生成可编辑的 Excel 副本，保留原始数字，把计算过程放进公式栏。

## 先拿两集检查口径

以下是示例数据。假设第一行为表头，B 列是计划数，C 列是完成数。

| 集数 | 计划镜头 | 已完成 | 剩余镜头 | 完成率 |
| --- | --- | --- | --- | --- |
| 第一集 | 40 | 30 | 10 | 75% |
| 第二集 | 60 | 30 | 30 | 50% |
| 合计 | 100 | 60 | 40 | 60% |

请助手将剩余镜头写成 \`=B2-C2\`，完成率写成 \`=IF(B2=0,"",C2/B2)\`，再把公式向下填充。合计行要先分别求和，再用总完成数除以总计划数。直接平均两集的百分比会得到 62.5%，镜头较少的第一集权重就偏高了。

## 交给同事前改一个数

把第二集已完成数从 30 改为 36，重算后总剩余应为 34，总完成率应为 66%。若这两个数字没有变化，检查公式引用和缓存更新。遇到完成数超过计划数的行，先标记异常，交给负责人核对。最后恢复样本值，另存一份供团队填写的版本。
`,ye={};function Rt(e){let n=ye[e];if(n)return n;n=ye[e]=[];for(let t=0;t<128;t++){const r=String.fromCharCode(t);n.push(r)}for(let t=0;t<e.length;t++){const r=e.charCodeAt(t);n[r]="%"+("0"+r.toString(16).toUpperCase()).slice(-2)}return n}function Y(e,n){typeof n!="string"&&(n=Y.defaultChars);const t=Rt(n);return e.replace(/(%[a-f0-9]{2})+/gi,function(r){let i="";for(let o=0,u=r.length;o<u;o+=3){const s=parseInt(r.slice(o+1,o+3),16);if(s<128){i+=t[s];continue}if((s&224)===192&&o+3<u){const l=parseInt(r.slice(o+4,o+6),16);if((l&192)===128){const c=s<<6&1984|l&63;c<128?i+="��":i+=String.fromCharCode(c),o+=3;continue}}if((s&240)===224&&o+6<u){const l=parseInt(r.slice(o+4,o+6),16),c=parseInt(r.slice(o+7,o+9),16);if((l&192)===128&&(c&192)===128){const f=s<<12&61440|l<<6&4032|c&63;f<2048||f>=55296&&f<=57343?i+="���":i+=String.fromCharCode(f),o+=6;continue}}if((s&248)===240&&o+9<u){const l=parseInt(r.slice(o+4,o+6),16),c=parseInt(r.slice(o+7,o+9),16),f=parseInt(r.slice(o+10,o+12),16);if((l&192)===128&&(c&192)===128&&(f&192)===128){let h=s<<18&1835008|l<<12&258048|c<<6&4032|f&63;h<65536||h>1114111?i+="����":(h-=65536,i+=String.fromCharCode(55296+(h>>10),56320+(h&1023))),o+=9;continue}}i+="�"}return i})}Y.defaultChars=";/?:@&=+$,#";Y.componentChars="";const Be={};function vt(e){let n=Be[e];if(n)return n;n=Be[e]=[];for(let t=0;t<128;t++){const r=String.fromCharCode(t);/^[0-9a-z]$/i.test(r)?n.push(r):n.push("%"+("0"+t.toString(16).toUpperCase()).slice(-2))}for(let t=0;t<e.length;t++)n[e.charCodeAt(t)]=e[t];return n}function O(e,n,t){typeof n!="string"&&(t=n,n=O.defaultChars),typeof t>"u"&&(t=!0);const r=vt(n);let i="";for(let o=0,u=e.length;o<u;o++){const s=e.charCodeAt(o);if(t&&s===37&&o+2<u&&/^[0-9a-f]{2}$/i.test(e.slice(o+1,o+3))){i+=e.slice(o,o+3),o+=2;continue}if(s<128){i+=r[s];continue}if(s>=55296&&s<=57343){if(s>=55296&&s<=56319&&o+1<u){const l=e.charCodeAt(o+1);if(l>=56320&&l<=57343){i+=encodeURIComponent(e[o]+e[o+1]),o++;continue}}i+="%EF%BF%BD";continue}i+=encodeURIComponent(e[o])}return i}O.defaultChars=";/?:@&=+$,-_.!~*'()#";O.componentChars="-_.!~*'()";function ve(e){let n="";return n+=e.protocol||"",n+=e.slashes?"//":"",n+=e.auth?e.auth+"@":"",e.hostname&&e.hostname.indexOf(":")!==-1?n+="["+e.hostname+"]":n+=e.hostname||"",n+=e.port?":"+e.port:"",n+=e.pathname||"",n+=e.search||"",n+=e.hash||"",n}function ce(){this.protocol=null,this.slashes=null,this.auth=null,this.port=null,this.hostname=null,this.hash=null,this.search=null,this.pathname=null}const xt=/^([a-z0-9.+-]+:)/i,Ct=/:[0-9]*$/,wt=/^(\/\/?(?!\/)[^\?\s]*)(\?[^\s]*)?$/,Dt=["<",">",'"',"`"," ","\r",`
`,"	"],At=["{","}","|","\\","^","`"].concat(Dt),Et=["'"].concat(At),ze=["%","/","?",";","#"].concat(Et),Te=["/","?","#"],Ft=255,Ie=/^[+a-z0-9A-Z_-]{0,63}$/,yt=/^([+a-z0-9A-Z_-]{0,63})(.*)$/,Se={javascript:!0,"javascript:":!0},je={http:!0,https:!0,ftp:!0,gopher:!0,file:!0,"http:":!0,"https:":!0,"ftp:":!0,"gopher:":!0,"file:":!0};function xe(e,n){if(e&&e instanceof ce)return e;const t=new ce;return t.parse(e,n),t}ce.prototype.parse=function(e,n){let t,r,i,o=e;if(o=o.trim(),!n&&e.split("#").length===1){const c=wt.exec(o);if(c)return this.pathname=c[1],c[2]&&(this.search=c[2]),this}let u=xt.exec(o);if(u&&(u=u[0],t=u.toLowerCase(),this.protocol=u,o=o.substr(u.length)),(n||u||o.match(/^\/\/[^@\/]+@[^@\/]+/))&&(i=o.substr(0,2)==="//",i&&!(u&&Se[u])&&(o=o.substr(2),this.slashes=!0)),!Se[u]&&(i||u&&!je[u])){let c=-1;for(let a=0;a<Te.length;a++)r=o.indexOf(Te[a]),r!==-1&&(c===-1||r<c)&&(c=r);let f,h;c===-1?h=o.lastIndexOf("@"):h=o.lastIndexOf("@",c),h!==-1&&(f=o.slice(0,h),o=o.slice(h+1),this.auth=f),c=-1;for(let a=0;a<ze.length;a++)r=o.indexOf(ze[a]),r!==-1&&(c===-1||r<c)&&(c=r);c===-1&&(c=o.length),o[c-1]===":"&&c--;const p=o.slice(0,c);o=o.slice(c),this.parseHost(p),this.hostname=this.hostname||"";const d=this.hostname[0]==="["&&this.hostname[this.hostname.length-1]==="]";if(!d){const a=this.hostname.split(/\./);for(let R=0,g=a.length;R<g;R++){const m=a[R];if(m&&!m.match(Ie)){let w="";for(let _=0,x=m.length;_<x;_++)m.charCodeAt(_)>127?w+="x":w+=m[_];if(!w.match(Ie)){const _=a.slice(0,R),x=a.slice(R+1),k=m.match(yt);k&&(_.push(k[1]),x.unshift(k[2])),x.length&&(o=x.join(".")+o),this.hostname=_.join(".");break}}}}this.hostname.length>Ft&&(this.hostname=""),d&&(this.hostname=this.hostname.substr(1,this.hostname.length-2))}const s=o.indexOf("#");s!==-1&&(this.hash=o.substr(s),o=o.slice(0,s));const l=o.indexOf("?");return l!==-1&&(this.search=o.substr(l),o=o.slice(0,l)),o&&(this.pathname=o),je[t]&&this.hostname&&!this.pathname&&(this.pathname=""),this};ce.prototype.parseHost=function(e){let n=Ct.exec(e);n&&(n=n[0],n!==":"&&(this.port=n.substr(1)),e=e.substr(0,e.length-n.length)),e&&(this.hostname=e)};const Bt=Object.freeze(Object.defineProperty({__proto__:null,decode:Y,encode:O,format:ve,parse:xe},Symbol.toStringTag,{value:"Module"})),nn=/[\0-\uD7FF\uE000-\uFFFF]|[\uD800-\uDBFF][\uDC00-\uDFFF]|[\uD800-\uDBFF](?![\uDC00-\uDFFF])|(?:[^\uD800-\uDBFF]|^)[\uDC00-\uDFFF]/,tn=/[\0-\x1F\x7F-\x9F]/,zt=/[\xAD\u0600-\u0605\u061C\u06DD\u070F\u0890\u0891\u08E2\u180E\u200B-\u200F\u202A-\u202E\u2060-\u2064\u2066-\u206F\uFEFF\uFFF9-\uFFFB]|\uD804[\uDCBD\uDCCD]|\uD80D[\uDC30-\uDC3F]|\uD82F[\uDCA0-\uDCA3]|\uD834[\uDD73-\uDD7A]|\uDB40[\uDC01\uDC20-\uDC7F]/,we=/[!-#%-\*,-\/:;\?@\[-\]_\{\}\xA1\xA7\xAB\xB6\xB7\xBB\xBF\u037E\u0387\u055A-\u055F\u0589\u058A\u05BE\u05C0\u05C3\u05C6\u05F3\u05F4\u0609\u060A\u060C\u060D\u061B\u061D-\u061F\u066A-\u066D\u06D4\u0700-\u070D\u07F7-\u07F9\u0830-\u083E\u085E\u0964\u0965\u0970\u09FD\u0A76\u0AF0\u0C77\u0C84\u0DF4\u0E4F\u0E5A\u0E5B\u0F04-\u0F12\u0F14\u0F3A-\u0F3D\u0F85\u0FD0-\u0FD4\u0FD9\u0FDA\u104A-\u104F\u10FB\u1360-\u1368\u1400\u166E\u169B\u169C\u16EB-\u16ED\u1735\u1736\u17D4-\u17D6\u17D8-\u17DA\u1800-\u180A\u1944\u1945\u1A1E\u1A1F\u1AA0-\u1AA6\u1AA8-\u1AAD\u1B4E\u1B4F\u1B5A-\u1B60\u1B7D-\u1B7F\u1BFC-\u1BFF\u1C3B-\u1C3F\u1C7E\u1C7F\u1CC0-\u1CC7\u1CD3\u2010-\u2027\u2030-\u2043\u2045-\u2051\u2053-\u205E\u207D\u207E\u208D\u208E\u2308-\u230B\u2329\u232A\u2768-\u2775\u27C5\u27C6\u27E6-\u27EF\u2983-\u2998\u29D8-\u29DB\u29FC\u29FD\u2CF9-\u2CFC\u2CFE\u2CFF\u2D70\u2E00-\u2E2E\u2E30-\u2E4F\u2E52-\u2E5D\u3001-\u3003\u3008-\u3011\u3014-\u301F\u3030\u303D\u30A0\u30FB\uA4FE\uA4FF\uA60D-\uA60F\uA673\uA67E\uA6F2-\uA6F7\uA874-\uA877\uA8CE\uA8CF\uA8F8-\uA8FA\uA8FC\uA92E\uA92F\uA95F\uA9C1-\uA9CD\uA9DE\uA9DF\uAA5C-\uAA5F\uAADE\uAADF\uAAF0\uAAF1\uABEB\uFD3E\uFD3F\uFE10-\uFE19\uFE30-\uFE52\uFE54-\uFE61\uFE63\uFE68\uFE6A\uFE6B\uFF01-\uFF03\uFF05-\uFF0A\uFF0C-\uFF0F\uFF1A\uFF1B\uFF1F\uFF20\uFF3B-\uFF3D\uFF3F\uFF5B\uFF5D\uFF5F-\uFF65]|\uD800[\uDD00-\uDD02\uDF9F\uDFD0]|\uD801\uDD6F|\uD802[\uDC57\uDD1F\uDD3F\uDE50-\uDE58\uDE7F\uDEF0-\uDEF6\uDF39-\uDF3F\uDF99-\uDF9C]|\uD803[\uDD6E\uDEAD\uDED0\uDF55-\uDF59\uDF86-\uDF89]|\uD804[\uDC47-\uDC4D\uDCBB\uDCBC\uDCBE-\uDCC1\uDD40-\uDD43\uDD74\uDD75\uDDC5-\uDDC8\uDDCD\uDDDB\uDDDD-\uDDDF\uDE38-\uDE3D\uDEA9\uDFD4\uDFD5\uDFD7\uDFD8]|\uD805[\uDC4B-\uDC4F\uDC5A\uDC5B\uDC5D\uDCC6\uDDC1-\uDDD7\uDE41-\uDE43\uDE60-\uDE6C\uDEB9\uDF3C-\uDF3E]|\uD806[\uDC3B\uDD44-\uDD46\uDDE2\uDE3F-\uDE46\uDE9A-\uDE9C\uDE9E-\uDEA2\uDF00-\uDF09\uDFE1]|\uD807[\uDC41-\uDC45\uDC70\uDC71\uDEF7\uDEF8\uDF43-\uDF4F\uDFFF]|\uD809[\uDC70-\uDC74]|\uD80B[\uDFF1\uDFF2]|\uD81A[\uDE6E\uDE6F\uDEF5\uDF37-\uDF3B\uDF44]|\uD81B[\uDD6D-\uDD6F\uDE97-\uDE9A\uDFE2]|\uD82F\uDC9F|\uD836[\uDE87-\uDE8B]|\uD839\uDDFF|\uD83A[\uDD5E\uDD5F]/,rn=/[\$\+<->\^`\|~\xA2-\xA6\xA8\xA9\xAC\xAE-\xB1\xB4\xB8\xD7\xF7\u02C2-\u02C5\u02D2-\u02DF\u02E5-\u02EB\u02ED\u02EF-\u02FF\u0375\u0384\u0385\u03F6\u0482\u058D-\u058F\u0606-\u0608\u060B\u060E\u060F\u06DE\u06E9\u06FD\u06FE\u07F6\u07FE\u07FF\u0888\u09F2\u09F3\u09FA\u09FB\u0AF1\u0B70\u0BF3-\u0BFA\u0C7F\u0D4F\u0D79\u0E3F\u0F01-\u0F03\u0F13\u0F15-\u0F17\u0F1A-\u0F1F\u0F34\u0F36\u0F38\u0FBE-\u0FC5\u0FC7-\u0FCC\u0FCE\u0FCF\u0FD5-\u0FD8\u109E\u109F\u1390-\u1399\u166D\u17DB\u1940\u19DE-\u19FF\u1B61-\u1B6A\u1B74-\u1B7C\u1FBD\u1FBF-\u1FC1\u1FCD-\u1FCF\u1FDD-\u1FDF\u1FED-\u1FEF\u1FFD\u1FFE\u2044\u2052\u207A-\u207C\u208A-\u208C\u20A0-\u20C1\u2100\u2101\u2103-\u2106\u2108\u2109\u2114\u2116-\u2118\u211E-\u2123\u2125\u2127\u2129\u212E\u213A\u213B\u2140-\u2144\u214A-\u214D\u214F\u218A\u218B\u2190-\u2307\u230C-\u2328\u232B-\u2429\u2440-\u244A\u249C-\u24E9\u2500-\u2767\u2794-\u27C4\u27C7-\u27E5\u27F0-\u2982\u2999-\u29D7\u29DC-\u29FB\u29FE-\u2B73\u2B76-\u2BFF\u2CE5-\u2CEA\u2E50\u2E51\u2E80-\u2E99\u2E9B-\u2EF3\u2F00-\u2FD5\u2FF0-\u2FFF\u3004\u3012\u3013\u3020\u3036\u3037\u303E\u303F\u309B\u309C\u3190\u3191\u3196-\u319F\u31C0-\u31E5\u31EF\u3200-\u321E\u322A-\u3247\u3250\u3260-\u327F\u328A-\u32B0\u32C0-\u33FF\u4DC0-\u4DFF\uA490-\uA4C6\uA700-\uA716\uA720\uA721\uA789\uA78A\uA828-\uA82B\uA836-\uA839\uAA77-\uAA79\uAB5B\uAB6A\uAB6B\uFB29\uFBB2-\uFBD2\uFD40-\uFD4F\uFD90\uFD91\uFDC8-\uFDCF\uFDFC-\uFDFF\uFE62\uFE64-\uFE66\uFE69\uFF04\uFF0B\uFF1C-\uFF1E\uFF3E\uFF40\uFF5C\uFF5E\uFFE0-\uFFE6\uFFE8-\uFFEE\uFFFC\uFFFD]|\uD800[\uDD37-\uDD3F\uDD79-\uDD89\uDD8C-\uDD8E\uDD90-\uDD9C\uDDA0\uDDD0-\uDDFC]|\uD802[\uDC77\uDC78\uDEC8]|\uD803[\uDD8E\uDD8F\uDED1-\uDED8]|\uD805\uDF3F|\uD807[\uDFD5-\uDFF1]|\uD81A[\uDF3C-\uDF3F\uDF45]|\uD82F\uDC9C|\uD833[\uDC00-\uDCEF\uDCFA-\uDCFC\uDD00-\uDEB3\uDEBA-\uDED0\uDEE0-\uDEF0\uDF50-\uDFC3]|\uD834[\uDC00-\uDCF5\uDD00-\uDD26\uDD29-\uDD64\uDD6A-\uDD6C\uDD83\uDD84\uDD8C-\uDDA9\uDDAE-\uDDEA\uDE00-\uDE41\uDE45\uDF00-\uDF56]|\uD835[\uDEC1\uDEDB\uDEFB\uDF15\uDF35\uDF4F\uDF6F\uDF89\uDFA9\uDFC3]|\uD836[\uDC00-\uDDFF\uDE37-\uDE3A\uDE6D-\uDE74\uDE76-\uDE83\uDE85\uDE86]|\uD838[\uDD4F\uDEFF]|\uD83B[\uDCAC\uDCB0\uDD2E\uDEF0\uDEF1]|\uD83C[\uDC00-\uDC2B\uDC30-\uDC93\uDCA0-\uDCAE\uDCB1-\uDCBF\uDCC1-\uDCCF\uDCD1-\uDCF5\uDD0D-\uDDAD\uDDE6-\uDE02\uDE10-\uDE3B\uDE40-\uDE48\uDE50\uDE51\uDE60-\uDE65\uDF00-\uDFFF]|\uD83D[\uDC00-\uDED8\uDEDC-\uDEEC\uDEF0-\uDEFC\uDF00-\uDFD9\uDFE0-\uDFEB\uDFF0]|\uD83E[\uDC00-\uDC0B\uDC10-\uDC47\uDC50-\uDC59\uDC60-\uDC87\uDC90-\uDCAD\uDCB0-\uDCBB\uDCC0\uDCC1\uDCD0-\uDCD8\uDD00-\uDE57\uDE60-\uDE6D\uDE70-\uDE7C\uDE80-\uDE8A\uDE8E-\uDEC6\uDEC8\uDECD-\uDEDC\uDEDF-\uDEEA\uDEEF-\uDEF8\uDF00-\uDF92\uDF94-\uDFEF\uDFFA]/,on=/[ \xA0\u1680\u2000-\u200A\u2028\u2029\u202F\u205F\u3000]/,Tt=Object.freeze(Object.defineProperty({__proto__:null,Any:nn,Cc:tn,Cf:zt,P:we,S:rn,Z:on},Symbol.toStringTag,{value:"Module"})),It=[8364,0,8218,402,8222,8230,8224,8225,710,8240,352,8249,338,0,381,0,0,8216,8217,8220,8221,8226,8211,8212,732,8482,353,8250,339,0,382,376];function St(e){return e===0||e>=55296&&e<=57343||e>1114111}function jt(e){return St(e)?65533:e>=128&&e<=159&&It[e-128]||e}function Jt(e){return e-1>>>0<127||e-160>>>0<55136?String.fromCharCode(e):String.fromCodePoint(jt(e))}const j=(()=>{const e=new Uint8Array(127);let n=0;for(let t=33;t<=126;t++)t!==34&&t!==36&&t!==92&&(e[t]=n++);return e})();function Mt(e,n,t,r,i,o){const s=e.length,l=o*90;let c=0;const f=()=>{const D=j[e.charCodeAt(c++)];return D<o?D:D*91-l+j[e.charCodeAt(c++)]},h=t-r,p=t+i,d=new Int32Array(p);d.fill(-1,r,o),d.fill(-1,o+h,p);const a=new Int32Array(p),R=new Int32Array(p);function g(D,y){let A=0,z=y;const S=y+D;for(;z<S;){const I=j[e.charCodeAt(c++)];if(I<89)A+=I,d[z++]=A;else if(I===89){let J=j[e.charCodeAt(c++)]+2;for(;J--;)d[z++]=++A}else{const J=j[e.charCodeAt(c++)];A+=89+(J<90?J*91+j[e.charCodeAt(c++)]:j[e.charCodeAt(c++)]*8281+j[e.charCodeAt(c++)]*91+j[e.charCodeAt(c++)]),d[z++]=A}}}g(r,0),g(h,o);const m=new Int32Array(i*2);let w=0,_=0;function x(D,y){for(let A=0;A<D;A++){const z=y+A,S=f(),I=f();m[_*2]=S,m[_*2+1]=I,_+=1,a[z]=w;const J=(d[S]<0?R[S]:1)+(d[I]<0?R[I]:1);R[z]=J,w+=J}}x(i-o+r,o+h),x(o-r,r);const k=new Uint16Array(w);let b=0;for(let D=0;D<_;D++)for(let y=0;y<2;y++){const A=m[D*2+y],z=d[A];if(z<0){let S=a[A];const I=S+R[A];for(;S<I;)k[b++]=k[S++]}else k[b++]=z}const C=new Uint16Array(n);let E=0;for(;c<s;){let D=j[e.charCodeAt(c++)];D>=o&&(D=D*91-l+j[e.charCodeAt(c++)]);const y=d[D];if(y<0){let A=a[D];const z=A+R[D];for(;A<z;)C[E++]=k[A++]}else C[E++]=y}return C}const Pt=Mt("!}.&u%}'&}*'~!6*)%&,~!J~!J~%L~y<~!R,~~%Lu~~#GD~~#|)1#%}^%}2%+#.##%##%}&%##%'#%##&%#%#'%#&#%#&#'#%%#&#%##%#)%''%&%#%#'%#%%#%%}%%%#%#&(23#%%#&-%0%('1#(##%#'##+%'*.:1}#%#6-+(%'%%#%%%}#L'2351&('%}&/N'(0(/*-%(%%}#'+&T%7.2}#&%&#%#36/5##%&%%#&#%%#))2%%##%&&'0~!#*+&'%1~!%).'3q?&%'1~!.##%6(~!+%%%(Gw'rT~!E#<nA%#jZ~!H%(~!42##~!*31&~!G%U~#)5~#`3~!J~!Z~%]~%Y~%C~!q~!u~#kz~%#~!6'~!D~!U~!?~#T~!c%~!G#'~%7|~!G~!J~!G&~#pb~(Df}#%}*&}#%##%##%##&#-}&'#'&%#.++}%mI,#,@&(}*%}*'%&##&#%##%}&0}#.},U},%}+%}&%}#%##&}B%(}(%}+%)})%##%#&}&%##%&}<%}>%#%&}*%}(%}9%}/%})%}*%}*%}?&}&%}3%}&*#%})%#%#)}#&#-#+*%E%%'%'#%}#*V##&##I}#&&##%&%#&&Qf%%))w/0+&%#(#.%-''''++++7}>%4'',##1,#%#&%##&#'##&#*#9)%&%}#*}%,#+P(%A&%#'&##wSD',9E00#y#@}(+}&%&>~!#~!X}#*}(&&}(&}(,%}%&#+&}#&}I%#%}%)#(},'%#*}4%%#%}(''}#/##(##),%-##%%)#&}(.}&%#&}%%}*&#%},&&}&%}#%*'#%})%}D&}&%}-&}6&#&}-,%}#%})-(~+`~,=?~I9'9%~!,#%})%})%}@%}?%}(~!?~#<~#pP~#BG~#=1#%K+~#?#~%;)~#A~#mF1~#A'~'X%'~#lR~#N~'N~#r~#m#-~#i'?%#'%~#B%##%,%#~#_%#0%~#]732~,w~2+#:&#%&'0%&>%}#>##F+)#%&&#(+_}4&}-%}(&}@&}O7Fdf0@+/v4}&WU##&/0#&'('B#%}.%}'+#%}#%%&#&%#%##+#&#)#6#'#.},%}c%},%#%##%&#&%#&~#>'*-.%##%##%}#%%}%'~#)D1}#%*&~#_%%'(~#S2%'.}#~#=##*'*-%}&'%'##&&~'E%.#&~#M4}%%##&'%#~#O1##%&#'+~#<B%##%%'%+~#;#@%}#&%#&&%#(~#H1}'%'##&&~#?A}&'~#D#%32}'&&&&~#[}'(#%}'~#;C})&}%%#%~#=&%,3}%'(#%%~#^'#&&)#%'~#Y%-~#d-%'~#^%%&#&&&}#~#b~2t*&'~&(~&@~0%~e~3}%*''0})&}+~!9##-}#%-hD*)1fC#%/&/fB#40~!+#)*4~!+~!K'&:~!/*7~!.#~!H~!L':~%x&~!H#~!*~%1~!I#~!+A~#p'~!F~~#-#~,,(~.Z~!V~%;'B'mq-W~!N~%I%#&&#&}#%},%%}'%}+X#%}#&}(%}'%}<%}#%}%%'}'%}:~![)9@~%>~#UA%-%##&~!C%~!-.9:~!1~!-^2/:a~!y,D*J#-5)/4~%23,~#G~!L1~!0X3`~!2+~!!0-~&E~!W~!o,>Y&]~%cZx_&~#O*9#A#'#+I'%#)~!0B*-5A+-((F&*M#)(-7-5+'-3a5Vi~!Y~!?+[)%3),ERHm~!+:D,VG.+)?fB%%*(%)'(#&80%1'8`K8?`+'Z#&O&'H5#*9)A%%5&3))0%39+.*7#()&&*=4@**L)<'_&*+..;(#*+)./&0#3)%')-8(4ixD(&.}%,('aI:,)%,k2231T)I'#/-W7,/'Q#.'Y24+h')37</31&83##&0#),H(?'&?/1##%#&&#%''-%&&&#(&''&#.-'%#%%(,')*'&#&#'##%(%(#%('#&##%%%%('%#%#%%#%#&%##h>w+v<ayvyvcg.uuhKr}g/v|g>u9i[~>g5uI~=RvdwEg;v/g;uk!!TTSx]@RT!U!#!@VBRUU!'UTe-d0c`e&gSdicedFcrdTaqb.kYcAohdYd@a3e+d}dMdtd.aJ#bqcK`dle/e.e'dwdPdodddjbEb}ogd^ofdpduc6j?l%d{drdqc)d7bacOdQ%T#Y)X.sR[yH>6Vyv3[xwLu>vo'!*.[yBacahoj>6Rew3[xqdZa#!a&#^(X-[yG>6Vyu3[xvg3sEr|g.u/Ri9db0T#^(Xa)!-[y;>6Vylg4wKs{JwNZt3@3r=c4Z([xlg;wKt!cpq's@v7A'*a(a+!-a#[y<3Dt?3Dt'>6Vym3[xmg9rxsNJwLZt4~?r?db1T#`-!(Xa,!0[yS>6Vz%NuQs.g4wKtnJwNZtS@3r>c4Z([y%g;wKtrdga8!a(!#&T*Y-Xa#!a0<or[yc3Dtq>6Vz43[y3JwNZtf@3s!Ju}!%Dti:pm3c_%X#tjB5pkd6q!r]u?voC'*-a.a2!0a&a+[yI3DtI3Ds~3DtH>6Vyw3[xx;:s#~<5pKJwNZtE@3r~d`a)!a2T#a.(!+U.X1[yT3Dt`3Dtv>6Vz&3[y&g9rxwzcxstPu.<rAJwLZtT~?r@dZa%!a.&^*Za(/Reu[ya>6Vz23[y1g3sEr}wkg{NuQRg{ci(U#5@b`~,cg#U(2WnH5wugcRh7dX#T(Y,a'Ta!!a,[yZ<]mj>6Vz,3[y+Pv#5ReZKu+=,%!H}7ABwkaS?Rh:BcW(X#<]mrj:ubv/ARekdg%!(!a.*Ta(Y.X1!#sP>Rl*Dt6[y>>6Vyo3Wf*jOvuumvuRgRJuq*!:9<B@bX~3jVv&v@s@5Re[d/rQt{uAvo&a&a*)a2!,0Wf!3Dt0=Bs'>6Re}3[xy~<5s%JwJZt1~Gs)c;&!#2sJkNuXvzq7rxu,Re8dka4!a8(aEZ+a@Y.X1Xa)[yd=Bs(3DtP>6Vz53[y4cX#X&Re:avRe9~<5s&JwJZtQ~Gs*i^rzvdRg+Jv{%!2sbB@bX}kdga,!Za?&^*T1/!a'Dt+[y6>6Vyf3Wf%g/u;s4hGu6?Rh-JvZ,!c%#&RoX54Rivj7uyvf8RgTKvZB%*!2sGh<vu5Rgq<=C::9bb~#dZ#T&Ta6Y.X*Dt>[y93Wf)coZ(T,6VyifluvRgC@95@B@bX~/hFu34cC#T,k/unq8w8Q5RkUklwQuzunq8w8Q5Rk8d/rJu?v8w9)-&!a0a;a&aIWejg3sEr/h1s<DtDJvyZqY5aws3Jvy!&Wei~Hr1:au5@Bag>23E~5c:Z&bX};kKv?w&unuVu5Rjc;>bs)#~@:Rh.=ay<a]C;b`}Vd6s/t{uAvoaxa()!a,a7%-a#a2Dt,[yF2Wo[>6Vyt3[xuNuPRi&NuPwpi#RoWh?vf8Ri%Jv]!%Ri:KvxD!.'2WeAjZu`q9rxu,Re7woeAg-unLq(qA_/*2Wg_g3u5q^9:4E}/jTrxrzv=Wkkd~0UX#^^Xa-a1a5T&a=U1a'*aEa]!a*aPaA-adok[y54Rn>;:p3~Dp5g9rpsFNvZqjg3uJp4~<5p0Pw;5qlJwNZt*@3p1Pw:5p/Ou!5p2JvG'!6Vye=<qnJvh_[xhg3v,Rh3kOwOw-sDuev/Re^dha[a%!%!a+#Ta7)-5TaCaO!aka!a)sf[yb2>Rl!9ARiq5E}Qg=ucRkBE|oJrJ_@Wk~@Wk{JrJ_@Wk|@WkyJrJ_@Wk}@WkzJvO_[y2g-vMRmiKuYC!)&>Ri;>Ri<@3RkNc](X#@9Rk=g5vuRmhKvDB!+'=]meg3u4Rmgd)#Y'Vz3CARmfd`a+!%T'!+#Ta1Ta6TaM-sTDt9[yA9sYd'%Y#s[[xpj:ueunaXRgEjRq,v-vuqdd2'`#6Rev<32@5>:2<E}5xIo9a*X#Y(;5RePJvD_g>vyRgNj8w)v8<wggs:RgXiZt|vjx,hSq3ah!-(~@:Ro/Ou!5RhWj^v(pyw8unRhUdx-UY#^Ua.a3a70!)%UX1TaDa)'omRiRRhE[y:3Dsz=Br,>6Vyj3[xkg6ruwjcqsrPw;5r*Ku]D'Zt-@3r(~?r.i[vwv]dU1a--U#`a4(g/vsRhPOu!5RhLj:rmu9Wo!~@:wdh@g/vsRiTjXuvvNr}:RhBj^v(pyw8unRn]dz1UYa'a+^Y(!aETZalaRY.Ta?a4[yDJw1!#qLsW>6Vyrfzq-pLflpwRe|Js>%!Dt@3Dt&Jvy_[xs~HrnjMuwpsw'RecKu+D#'!t<~Grl~?rjg5u-x,gwp{ah!-(~@:Rg~Ou!5Rh'jXuvvNr}:Rh#cW#X/c;&!#2sLi[v7u7RgpJv)(!iLrxu,Re6j7v@s@5Se[e7d`aW!Za(a`T.a#!a3!&aDa-!9)Dt_=6s+3[x~~DR|h~DS6avhGun5RkZj3w)v-]mkKunB!&*]kb97R|i<ARk<c:Z(6Vy}Juh'!wziMRoS:F|vkLuauJv5vtvQRh1d='T+Y#VyO~DR|jcF#T'7R|g97R|kJv3'!ay<Rj,Jvh&!:ReXcsa6*a+#a#_aIRf9aLRf?c,Z&Rf5Rf7c.Z&Rf;Rf>cQ#%T'p-Rf8Rf=ct#%'(*!,p,Rf4p+Rf6Rf:Rf<d~'Ua%U*^UYa(!a,-!#a4YaTalaEX0a8a<Weo3Dt/3Dsx=Br93Wen~Dr;~<5p<JwNZt2@3p=Pw:5p;Ou!5r3c7&!#:p>3Ds}KvGB)_6Vyk2sM=<r7x'eovA(!hFu1ARf}cV#X&@r5j6rvwQa^Rf3c=Za'wkghJv__g;unRggA53B9=b^}%j6uduo5Jq;!(hIv%2Re`Ou4ARe_e%a#^^^Xa&!a*a2!&a6YaP!*ad!#a:aE/5Rn?[y@>6Vyp;:pE~DrY~<5pBJwNZt8@3pCh=rt3rWPw:5pAJup_[xoNuPpF9c!#'45pD5ARn)d8#X'X*3@rU72s]h>v<<sSjJpqvewOJq/(!hNw'5ReBk0s2u3w/w'5ReE5@Jq.!a+JQ!&WeU23d(#Y&RjG5]jBk!u7w&u0udARjEe#+^^^Ub#!a2/a`Z(agT1!a-a;|@TaG!aS[yV=Re~fow'RguNuPRe?bz#'>RoUWeL>:Cbb|?JwPZtVg6ruRmzJvD'!6Vz(g/vmRh~Jvy_[y(g9voRgyx*cy(#2>Ri2B9b]~9kIw9u7rluJu3Rg]dI#a%UY'@=p%CAx.gQZ&RhwwygtRm{x5g_Z'+ABqR9Woa=Bp&dV#^*Xa'!&@o{g4v]Rk;Jv{!%Rk[wkkiA5RkiwwfUB=x,fUuqC&*!>RfTg8v0RfV~ARfSd;rJsAuAv9wR'ae+/aO!a@aza/a#[yQ@Wg!2Wemg3sEr0JvB_g>uvReWg2v+Re=KupB_+[y!2AbY~-~Hr2AJwD!(h<~El>h<~El?Kun@+_:9b`}Kg-v/Ri3g;vtwyk_9]k_d=&T#*U.6qh@Ab`|K9:H|CJv[!&3Dtex'fDwC%!Rf[9WlMd[(^X,!a%Z06Vz!@WgBg=v~Rgvg,QRe@awd,#Y+jTv|Q~EfWj]uNr|~FRfXdy#Y&^Ua%!aO.!(a)Ua;=!a@aKap!a-,a!Ta]a[rSa]p?[y82sK=Bq~;:p:~<5p8Pw:5p7d'#Y'Wf(;RnRi[u4w&RgJJvG'!6Vyh=<r#ijuuv/sIKuYD'ZtG@3p9~Gr&d2#`(g<vtRgFj`u5w&rqpxRf2CJuY!+:wfnTOu!5Rg}jNs1ucv&RfwJvA!&3@q|BDcC#T,k/unq8w8Q5RkTklwQuzunq8w8Q5Rk9dga#!a'!a=#a0!:+Tb*b@aO.a4!aba8aFJv^}?!VyR~Dr<g;u%Rn.~<5p[x'e`wNZtR@3p]Pw:5pZhNvjBp.woe_g5u-r4JwF!%DtO3:ooc7&!#:p^3DtpLuGw(!+%)Dtk6Vz#2sd=<r8d'#Y([y#<x3gJt`w@!)%}MRiowzikRij=]ilxAf3,U(#B2Rf#g0v-Rm[ck{`U#]giKv3>)!&6Ri154s,KuGB_%@r68r:dJ|t`#X(9<E|u2@H|rx3gJu?w'!+'1Nu7Reg4=H~+9<wxgY95Rm]xLggZ-`(X}U2:Ri4h<uOawRmsJv__5@bb{jbV~3dka#a'a]!,#a+U=a>b6a3b%!/aKa/)!arwve^VyJ;:pR~DpTg3uJpS~<5pOPw;5qmPw:5pNOu!5pQJvG'!6Vyx=<qoJvA!{~Jup!%@qk7Rn/KvyD!}''[xz;>wkh'?Rh,x8gyt`w5D!&),(SgyccRgztJ@3pPB5p#d'(Y#<]mmifubw&RgoJvE&!82s^JvF&!8Rf,ADb]~;x=h'rNu]vK!,%'*0RnORh)4Rh*AqQg-vaRnNg;wHwkh'ba~4cE#Ta*x3gctyw@'!+%RnFRnD<4Rn@hFvK5RnCxWg[#`&a0Ua()`1Rm75Rg[c]%X#qi8Rg^NvdRj>BwzgZauwji7Rm6A4wgg]d1#&(*,.0a#Rm;Rm<Rm=Rm>Rm?Rm@RmARmBe%#^^^Xaea?aC/b+(,!a+a#!a/!>a&Ta<aKbD!2wphBRnk[yPw}hE|.=Br-3Dtm>6Vy~g6urRf.x,hPrNav!%'RnqRo%Ro#Nu;q[Pw;5r+JwNZtM@3r)d'#Y'Weh;xChL#`&RnmRnoKu}>%(!Rne~Bs-;2wjcussJv+'!aYSO}6@B<5?ba~8LrNvj!.%*ROwungw~ng~:9;Ri^>wtnig;wHRnixDh@|(UZ.x1h@|)!#:2<H|*xHn]#-UX'3Ro)z=iT}6ARns=Bwsn_wpnaRncw]aR(#UXa&Ua*a/=]iPd'#Y&Ro'WnXf{QRm2hNvj]nZd`'T~&1`{|`#9b]{}c:'!#Wl{>@=be}]?cl{{U#:5Abb}Jds#^YaF!a*b4a#a3aPa>&Tb!bH!*a_!Eau?/a&RjY<]gj>6Vz*;:pe~DrZg,QRj1JwNZtX@wihspcJvZ&!VyX9WmOJu|!|N2WmHJvh&!]ht~Bpbcn&T(!#RmQ<s7Nu;padH#X'`+WmJ@>RmKCARhnKup=!)&Wf+:RhqNuPpf9c!#'45pd5AwghpARn(Ls@w!%,)!RmP@Wfe<E|IJva!&WmNg8vsRmLd`*.`#Y'Xa!axRn*]hrA8Rhug5s@rXg8u!RmMd8#X'X*3@rV72smdI*#UY&RmICARho~GsgxVgd)Ta'U-Y&Xa!T#RnEWnA@Wffg1uDRi0hFvK5RnBxGnG&#`%owp)@wsf+bX}Ze-*1!a*^^^Ua|!#a.aq&Ya2!a>.a6!a:aO`aJDtL[y`@Wg#>6Vz12@wzoYRoZNuPRi!NuPRhzg=ucRi,@=b`{Yg=ucRi-ACJvB!&Sh[ebSh]ebi`wUuFRm4Jw2_[y0JvB!.<Ju(!&SoG}6Shd}6<Ju(!&SoH}6She}6Kur@._g5vHRieJvx!{L2G{Kx6gd'T#?Rh82Wi5cZ#X(g1w)Rm5dW-Y(Ta#!a)!#aYa=wnfE=su2>>bU{0j9udv:<svj8uQv-7RgHdE%#^'sq9sp=>Bb_{TJv`!&g/r|snj6v(us5d,#Y(56H}[978H}]Jw5!&g1rushJvB!+j;v{u5?zDhd}6}bj;v{u5?zDhe}6}ce*#`(^^^a[aea!=!a6a*aoXb1a.!aAbL!b>,b'aL!aV@Wf|2Wlg3[y/JwNZt^@3piPw:5pgJunZou3@rsJva&!Vy_g<v~Rm#JvG'!6Vz0=<r{Ju{%!:pj@WfsiXuJu3Rm:JvZ&!WfA~Bph@c4Z&Dtwax5rubx(#:awRk1@d,#Y&RfjRfid1#,Y(@Wfp2Wlrg5s@ryKu[@!,'=]ig9wlk?Rk>g5u-rqJvy'!@9RkQcH(T#=>Ri~@<wkj(Wj(KuZB*!&<7rw@9RkRcH(T#=>Ri}@<wkj)Wj)dg(Ta2Xa9X#`-!a*CARhg@@=I}d9x;c~#X%so=<sj>2@@=aybb}XjWv0Q~EfEj3vLv;<d,#Y(56H}`978H}_dgaPaFa'a/!#a3Y0a_a;a|!1(a7-[yE3[xt;:pJNvZrrg3uJrvJwNZt=@3pIh=rt3rxPw:5pGOu!5rpJvG'!6Vys=<rz@c4Z&Dt(ax5rtJvZ!&~BpH@wsfNg-vaRlNci*U#=<wei<F}a5@Jq.!a*JQ!%@qZ23d(#Y&RjH5]jCk!u7w&u0udARjFd/prq=tyvpaEa(a:.!a1aZ(@@=I}:9wpd%=<sX55w_h}@@=I{t=ay<aU@@=I}T=ay<2@@=I})?C9:9au@9Cb]}DP~=x-fAZ(2Wl1=ay<aU@@=I}>5@d##Y+jTv|vV~EfFj]uNpn~FRfGdgaK!Z2&!a8a-Tb({E!acTbM*!a(DtY[yYd'%Y#sl[y*hHvh>Re5x2c{Z}.j4uCvcawRiMd+#X+_x&d!},<5RkX;2Hzw@x,gavfB-!{CcF&T#Roe;RodwWbBg5urRgaKvHC*_6Vz+<4opieuew&Rmq@d]&Y)X,T#X0Rh}<BqP=4qS9:ReMg/ujReNJw0!/<Jui%!bd{kawwnemRelAxUa?a3#*.&UX(Ya+a/RhvRnQ<o}9Wmtd-#Y&RgSRmw9;Rmxay=Rmyg-vaRmuxEhSrNu,v-voC!%(aR.a(a7+1Ro1>Ro5CE{A9b]{@;5x#eO{:g;urRi+KrNA!%(Ro3>Ro79;Ri_Ku@>{;&!x%gX|{KunA_+g5QRj/g3u5Rj#g>uERj%wio/xRhS&!,!#^1U}wba{8>>@=be}qC@:D5ba{7Ku+A&!}x?ba}t>>@=be}se(aA^^^Uat!b0#{pa+awUazbGa#aLb9bgaWac'a5TbS=Br!d1#`%scp_Jvl!#rT>Re0JvX&!VyN=H{Fcm#U&:pY=ReaJv2&!]h0=]nUJvG'!6Vy|=<r%JrM_=]h2@Wlud'#)U'Wf'b]{i=]h/Jvh!&~BpWg=v]RnMx+ny#'Nu;pVwjnu=]nwxJnx,T#`&Reqwjnt=]nvieu9vrRjLLuYwP(#+!th@wih5pX~Gr'g5v/Rh4KunA'!-CARnP@wwiN:Rm_9x'cvw>!|l=<saKvAA!0&3@q}>w^e1bp#&Re2Re3BDx7gH#T|f5H|eKuZ>!%(:qNAH{]Jv6!+3B2B9=b^{X<5<B92:E{ZLvhwA(a;a%!igQuyRmad+#Y}m@3Rh5d8#X'X*:AqUAHzmaxwbh<aXRnVcF}RT#Nw&cj#U(BWnug/vsRntdka)(a3+.Zb7aYYan1!bVa@Xa}[y^@b[{G=H{+hFu73Rj&Pv#5ReQcK%T#sig1v{Rj'Ku+D#'!t]~Grm~?rkKuMB!01d5#`'Vy.ta3Dtu~Hroc8#'{^45s85AwZbP&!#Rn!wghxWn#KvEA!)&2RlA2RlBx:h|#(T,=]j09Wobz>x]z/@awRoTd+#Y(az]hFhCrm4d,#Y+jTv|Q~EfMj]uNr|~FRfOdCa!Xa9_X#@<plJvf!%b`{(9;Rgwc;.!#2x7cw#T|UDb]|T5Ju={(!=@E{&Jv)&!Ab`{'awJvf!~*>>@=be{#KuY>!+&4Ezyi[ugv&RjIdea+T)#UXa&T-T&a!Rh9auRmW=]kLg5vuRn+g3u4Rn-Ow6ARn,hHus5xNk?#UX(U~)/g8v0RkD~AwkkF?Ri.OuNBwkkA?Ri/d|a2`a*^UYa.!aBTZaTa'Xa;!(!2!-a#b2[yC>6Vyq3[xr2Wi?g1rusVh%s?DtF~<5rbJs;%!DtBfswKtCj[uvuSsEu3RgVx3o:u+wN'*Zt;@3rd~Grh~?rfg8w)Lq)qE&-a%!>bI|`jWv0vV~EfCjTv|vV~Ef@j]uNpn~FRfBcK#T']gWNu7x,k7q4ai(0!hHv8<RhmkMu9vrsBuev/RhlCJvB!,g<v{wchh~@:Rhji[vrv{wchi~@:RhkdS&a5UY#Ta!RgPwwiI5BwciI~@:Rh`x'iJvj'!5]iJPu8Bwch]~@:Rhach)U#h3rp]gLh@t|Ax,hTq3ah!-(~@:Ro0Ou!5RhXj^v(pyw8unRhVd|)`,^UYas!a?/a2Z'a^Ta{Tb7Ta(a#!a,Wf&9sZ3DtAadamov=Bqt3[xig8vsRm~>waiL2b`{QJv*_Ouv2qgj<v]v2BqfdR'X*X#Y-@3qr~Gqv~?p6hHv-]glPup5Lq+q?_%*b_{qF{n9b^{rOu4ARhpKvCD!+&~Bqp:5Dbb}nwoiKl&unuTuBv]v+ueunaXRf0=Jvh!0nKufu8v1w&w7q%w&uHrz:Rgnj5w,uxDJq/(!hNw'5ReCk0s2u3w/w'5ReFd>Za&!*UaA=<wkgsRnSJv^!%Refifw3vyRgOKu_B'!,<]gkiiu:w&Rh<=C@a^<B57@2F{[<B5@aW:=3away9A5aW=<B=C@a^<B57@2F{Ie-#`(^^^bCara.b8aza6!/bZ,!adTbnTbOb+aFaS!aAT9@Wf~2Wli3Dtl2@d,#Y&RfnRfmJwJZtN~GqyJva&!VyMg<v~Rm%iXuJu3Rm9Jv[_=]ih9wlkDRkCd1#`(@Wg>2Wls3cH#T(@<Rj*=>Ri|b~'#23s9h<~El.d'#Y&Dtxi^rzvdRl#d*#U%(o|B2s`hJwSaxRmDKv4B&!1:Rmdd5#`'Vx}to~Hq{x'f1v3(!BA5ba|bJv_&!Wfug1v]ReIdO+U/Y#&G}-8wze=Rh{g1v]ReHg/uQRf/by#)ibQwERl/cH#T(@<Rj+=>Ri{cNu+vlax-!(#a0qa9<Rii2;;bU{H;x<i=&X#Rk`<4wwi=C9H~8xAI(Y#<azRi@45wXI<B9;5bb~7dL(X#Xa(+!aL6Vy{g5QqOau:5au2@ay547EzbxOcU(UX-T#Ta#:Cbb|A?wjh/b_|SOw6ARgtihr}u7Rhy<d1#T)X1@@=I|~=ay<2@@=aybb}Sj3vLv;<d,#Y(56H}A978H}@dGpvs@uAu`vcw9*!aFa+ai%(b!aXa8.a?a[ozWey=sU2@G}Nch&U#Rf_WexKu+D#'!t:~Gr`~?r^j]uNr|~FRg*j^psurwJt|RmcKv)@&!)7Rkv~Br[@wxfO:Rl3co#U'6Rezj_q#vIuavjRltwzeyh@vr5JqD0!>aY?C9:9au@9Cb]}9cl#U*5;5<H||jbuus1ucv&Rfvg1v~d/pppzqFr^a--a~!aMat1(hFv;Wiz@@=Izoj5uuv-7Rix~Cw`fk2WlVcZ#X,k)u3vWs@u2]ktg;wEx'fBq(_2Wg/jTv|vV~EfoJv]!15x'hzqG!(P~EfU~CRl_j6v(us5x4i-#T(2WmZ?C2F|d>Kq<aj1!*jTqIsBv=Wl`~Cw`fi2WlWj`v0u*~>RlR=c>Z,k#u3vWs@u2]kr<c1Z+jTqIsBv=Wla~Cw`fm2WlXdmb3!a{(arZa`bkTa%TbQTa-a9+c'!aM!/[yL=Bqug.w'RifhFvyDRj.g>vgwyk^9]k^Jv3_@WfbAARkhJw2_[x|JvB_wkoIRoKwkoJRoLd'(Y#<]gm=<9<H|yd'%_X#skDtb3awwqkgNulRkgdB#^',9:p'hJwSaxRmEBwVb8@4=H|qLu+w50&!)@3qs~?pU>Awwn;;Rn=c:Z'ARn<=<qwKvC@!/&~BqqJv6!&]eVb^z^xRge'/a%+^`#Sge}6<4Rn3=]n0Pw2>Rn8Jw0!&>Rn:>Rn6cY#a7+!a&=<wkaNw~h3z_c5Z{=wjh#=]nLKv^D!&)Vyz=bW|swYb<WetcG#T(2wxa@qVx@gD#Y&b^|V5JwG&!5bb|pg/w&RgD@x=kHs=uAvn!a%%/'+RmSRh694Ro`g-vaRmRhHv-]mlxCcS#`&ba~.5cD#Ta)P~=d,#Y(56H{>978H{Dd_#{2^Y%_+qbbb{6g3sERhsbU{?dfa.,`a(Xa<!aiX#(55RiG54RiHcI#T'WiU3RiVNvdwtfcRlKNvdd,#Y&RlHRlExQgf.1*^T'X#Sgf}6Wn4=]hfPrk>Rn7Jw0!&>Rn5>Rn9Lunw?&a2!,5<oq@@wqfdRlJj5Q~=d,#Y(~ARfcOuN]fdDKw;ay(}i!547E}j?cI#T(@5bV}iCbV}hdv(^^Tb?a40,b##Tbo!a*bR!a<b|a/!aKai!aU[yK=]o^g:v>ReGJwPZtK<7Rh+h<~El,Pv#5ReR@awwxjCg,ulRjDJv6&!]j!z?aQeeg>w=Sh<eeJw;!&axEzOg,Qosc!#*:wkeJ]eJ>x'h-u(!%Ro.w~h.zPdNZ(X,Ya![x{;9ReY;wkgxRiF:x?ap#Y&RmUg<s2Rkod]+UY0TZ'!a&A9sw<=bczLNvuw{gqzNhJwSaxRmCKuLay!#&s_Rf-55b^{uJvZa!!c%#(55Ri654wmiu5RiuawLu,vp!+}^%b_}Y9;wkgxba}o>A9:=b^}zKuh=a''!3awRk3c*'!#aHRk6c+Z&Rk5Rk4Jv)&!awRjSawd9*`#0?C2@EzMj8u<uJ5RmbjQrquJu3x,k>uq@_+=ayb^|W~ARkEOuN]k@7dhzV^X/X&a-#zRzSb`zXcJzTT#2WkVKvDBzW!%FzY9;5bbzWjQrquJu3Jw3%!b`zU=ayb^zQd:#X(T-a!6Vyywxh}=b]{Jg=u1RiAdGp~qHtzv!w(wA+a+a;<!aJaYai'anasb(=azRmV:Cbb{MLq2vb!%')RjuRjrRjtRjqx3jnqCw3!%')Rk(Rk+Rk&Rk)Lq2vb!%')Rj{RjxRjzRjwLq2vb!%')RjsRjpRjfRjex3jcqCw3!%')Rk'Rk*RjkRjl9<CbbzfOu4ARhxLq2vb!%')RjyRjvRjhRjgx=joq*uKvb!%')+-Rk.Rk%Rj~Rk-Rk#Rj}x=jdq*uKvb!%')+-Rk,Rk!Rj|RjmRjjRjidAq&qKs@uAv8Aa.'*-a@a&0!aM@a5[y73Dsy3Ds|3Dt):wxgI2sHJwJZt.~Gqxwsf0ikrzt}Rl0Jvy_[xj~HqzKv_A|D!&WfP8axRoVcf,U#k(v]v+ueunaXRf1Ju}'!g8u#Ri=jQw!sCunLprq>!,')~<5qeGzq9F{W=c##%s5au:5aU3CBE|;d4#X(D!a&6Vygx(b;#(=]ed?C2F{N<capoq2r[a&!aPa9,'Pw;5s:@@=I|,55w_h|@@=IzcP~=x'fCqB_2Wl2>aU@@=I|1OuNBc1Z+jTqIsBv=Wlc~Cw`fl2WlZ~AcTa%!Z+jTqIsBv=Wlb~Cw`fh2WlYk+uNqJsBv=WlSg,u3dca3#UXaMYa)TaB-=cM|7T#<bI}l5@B932:aV2G{BOuNBJq:|M!5Ezt=<B=C@a^<B57@2F{v>cB{/T#=ay<bI{3Jv6!a.6BKq0ah&+!5E}HP~Ef{978BaU@@=Iza<7d#.Y#978BaU@@=IzH~AJq0!(@@=IzG978BaU@@=IzFe,aU*Y&^^^bvJb,b:bFad!a,c2Ta>aL.bo6!a#CbTa'T#Re{2Wlh2@G{yg6t~Ro_NvdRfticuRQRllJv3&!x&c|zs@Jw3!%RflwpfkRlpKuL;%(!Re<@G|C2GzdhIvuBwgjAg-u0RjAKQB%!(GzZ@G|5NuuRl7d='T+Y#Vy[g<v~Rm!==G|>JvA!)@wma=]m1ifuaw&RmnLs@vT'!|/+[y,g:v>ReTJw1!#qX=x!eC{bLu+wT&)ZtZauq_~Graci&U#F|89:r_Lupvq!.)&2RlG8RfaC=x!eF{_h?rpWlmd&'!#X|&]k::xJey#`'T|+<E|&2@H|%dE#(^,g;u.RiEg6vjRiC9xCkA{O|zY#g=ucRmXKs0@!&*@G|m@awRknJuh!,3d(}gY}eJvj!%Rm):Jw3!%Rm+Rm-Ls0w(&!a(a#@b[|6cZ#X'7RkxWgAOu4ARn'dH'U#Y*Vz-Wm'CARm}d]*#a%^a*T'aK!a<9bV{PC=p*Jw4!&SgxcbB5r]idw(wBRmF7xFkt#&`(Rm/Rm8E|!JuY_9:Rl5=wrgr2:bbxd@xXfB(a*#T+!.X0X1Ta/a'T&RlDRfL>RlyARl9b[z[>RfZ:RlL:RfRwlg/ARl;9;RlxKv,A/!%7s69<74=BA5ba{-8Bde#`a<XaKYa1,a'P~=wxfB2bZ}}?C972@@=I}r8@55B9;5bb}G978B2@@=aybb}3j3vLv;<Jw3&!>Rfk=ayb^}4~Ad1#`*@@=aybb{w2@>==<bbz]dx+UY#^UaF!a9!bB'Ya1.!ajXa#%olRhD[y=3Dt#Ov5BrHKuMB%!(Rf^Wep~HrJwkiQjKr|~FRg)Ku+D#'!t5~GrF~?rDdV)UY,Z/_7RkuG{<~BrBg,rlsO:235B@bX}|d?a1!#`(6Vyn5@d##Y+jTv|vV~EfIj]uNpn~FRfH7Lq2vb1!a9-978BaU@@=Iz9978BbU}#~AJq0!(@@=Iz8978BaU@@=Iz7~AJQ|}!978BbU}!JvkaK!AdUa21-U#`a+(g/vsRn~Ou!5RPj:rmu9WhOjXuvvNr}:RhAj^v(pyw8unRn[kPr}p|u7vwv]RiSBd;pppzq@qHQa?(b.!a.a`@.|xa(hFv;Wiyj5uuv-7Riw~Cw`fg2WlU978BbU|wOuNBJqG!(P~EfD~CRlQcZ#X,k)u3vWs@u2]ksg;wEx'f@q1_2Wg.j]uNpn~FRfqJv]!15x'h{qG!(@@=IzK~CRl^j6v(us5x4i,#T(2WmY?C2F{1>Kq<aj1!*jTqIsBv=Wld~Cw`fj2Wl[j`v0u*~>RlT=c>Z,k#u3vWs@u2]kq<c1Z+jTqIsBv=Wle~Cw`fn2Wl]dn1#c(a(b^a2!b/bAT(bj!aDa7bu,a_a{c0!2T0g:v>ReD2@G{42@G{5~DpM~<5rc=Bx6i>{RT#RnI@zCx]y]z:2Jv[!zr5Awyk]9]k]dD(Y+X#6Vz.g=wKtgwhaCwgmTWj2Lu,w%_+/[y-B;b^xeg3u3Rj-2@bX{*KrJ<!+'@Wg(g?QRlC@Jv`!%b[zIwsfII}8JQ_@w|kW|=Jv(%!AqcOuNBJvEzh!bYzjLs@wP#(0!oy@>RkdJwMZtc3Dtd@BcG#T'9bWxg2@2Fznd*#Y+;2x'c}w<zizixNgwa#Z'U+!/!a'!a+w~g~z6wcn{Rn}wcnzRn|5Rh%=]nJg5vuRmvNvdRlvcprJu}w*az*a#!%.a.'Bot9qT]kj@Wg'ay2Gzv@Jv`!%b[zEwsfHI}1;ck#Ux`<Cbbx_Lu+w!a&0*!wko*wwo,So,}6Juqxf!E}PigQuyRm`d3(`#8>Rn%:A5B;bZ~%KvhCa!a2!x>k7#Uxb@b{#xaRk7Jw0!)>wwhlShl}6>wwhmShm}6CJvB!.x'hhvj{!!5Bwkhhbaz}x'hivjz~!5Bwkhibaz|xEhTrNu,v-vpD!a%&/)a3a.,%Ro2t[CE{)@3re9b]{%wjo09:rgc:Z&Ro6=<riifuaw&RmoKrNA!%(Ro4>Ro89;Ri`dSaL'UYzxZb)7Rka3xRhT&!,!#^1U}vbaz{>>@=be}yC@:D5bazzKu+A&!}{?ba}y>>@=be}wxBh[t`u~vJvr!%a!a()a,a0a4RoC=]o;Ju(!%RoGRhdwjh`=]oAg>w#Ro?g5vuRo=NvdRl|Ku]C.!&;RoEJvB!%RoORoMBx'h[v+_?w~h`}~5?w~hd~!xKh]oiptu-utv.vp!#%&a30a@a'a+(a/aOp(o~p!RoDJu(!%RoHRhewjha=]oBNvdRl}g>w#Ro@g5vuRo>c[#X']o<CauRoRAd-#Y':RkpauRoQKu]C.!&;RoFJvB!%RoNRoPBx'h]v+_?w~ha}t5?w~he}ue!/UbhYacXaW^Tc&a;b:a-c/#b&aja1(!cL+!bKbt!bmcRc9aIc?8[yW3Dtt94Rg`Jv}!&SiRMzBhEebShEMNuPRe>x7gL#TzuwjirRipc<Z&>on;>z=h-MSh.Mwqczx'a7vj&!>Re4@=ResJt__NuPRi*NuPRi)j]uNr|~FRfzKrJ>_+@Wfy@Wf]2WocKrJ<!+'@Wg%g/QRl@@Jv`!&awRl<wsfFIzgLu(w*!.*&ShBMwvhIRhI9;RhNx1hK'!#Sn]Mx1hK~0!#:2<H~7cNu+w7D*'1ZtW>Rn1~?rOc:Z&Rn2=<rQ<7wjh&=BSnLMc]#X(6Vz)w[b=a!U#9wzgMc3#&(RgMRitRis<x,gKt`ax!&+SioM=BSilMc3#&(RgKRinRimKurB,!&SiQMzBhDebShDM6BJQ!(P~Efx978B2@@=I}WLrJw!!,a*&@G}O@9wkibRid@@x'fKwC!&SlDMSfLMjUv~Q~EfKKv3@a+!(hFv-]mpx/hYZ(C5RiWz<o/MwkhY?So/M@x,gbvfB*&!SgEM:SoeeehFu3:Rgbda(,^TZa)X/7Sg[eb:2RgI~BrMC@wgkc:wwkcRerx3h(uUvK!&*,SnOM4Sh*MArRg;wHRh(x=h;rJvPwI!a4',a'0@Wg&=BSh/Mg>w=Rh=g3w*wwgGRgGcW(X#;Sg}M2Gzk@Jv`!&awRl=wsfGIz`dKZ*T'Y-:RhR7RhQg5u-p`j6v(us5d,#Y+~Awkia?RicOuNBwkibba}Ld6p~tyu_vbAa'a+!a/'a3aEa8a!>Sh,ebJv{!&Sh@ebSaReb9;SgwebNuPRi(NvdRl)NuPRi'hHu^<Rm^Jvv_@Wl(g;u1Si/ebKu'B&!*Sh?eb@Wl'z@aPeb95Si.ebcpputyvjB)!,&a+0a%ShAMWeK@G}C@WfJ9;RhMwvhH9w{ia}ix,hJvRA1(!zAn[MRhHx1hJ~*!#hFv(BSn[MBJQ!(@@=I~'978B2@@=I}2db.Ua<'X}+T#a0XaG2G}E;wkg|wuh!Rh!x,hZu,@)!&So0MVy)C5RiXACJvB!&5RiY5RiZg8w)cG}*T#2@bU}=KsA>(!a.3wkhZba~(x,h^u(A!&(SoCMRhb5Bz=h[eb?w~hb~6x,h_u(A!&(SoDMRhc5Bz=h]eb?w~hc~6e)aA1T#T,^^^c-bMb&blcPaP(a/!0!bA=b5c@a(!bfbrc#2afwmhARnjwchORnp2Wlf3DtsNvdRl-2@wpa<]m0bx(#:awRk2@Jw3!%RfhwpfgRlnKQB%!(G{V@G|'NuuRl6d='T+Y#VyUg<v~Rl~==G|<Jv+'!aYShC}6@B<5?ba~8@Jw3'!g2QRljhLrpWlOd+#Y'g.w'rIg>w*wgj@g-u0Rj@Lu+wT&)ZtUauq]~GrGci&U#F|39:rELrNvj!.%*RhCwunfw~nf~:9;Ri]>wtnhg;wHRnhx3hDs@v~!/+'@Wfr@9RkSNu&Rlo=@<5GzoKs0@_+@Wl+@awRkmJuh!-3d(}pY#qWJvj!%Rm(:Jw3!%Rm,Rm*de&!1U-U#`)Re;@G|.@9Ri82@wjfvRlq=@<5GzpLvOvr!).&2RlF8Rf`C=x!eE{.Jw3_g2QRlkhLrpWlPde(!#U{s,UXa*Ta'[y'g:v>ReS;x0PZ&RnlRnn~HrKJw1}f!=x!eB|2w]aP(#Xa&a*Ta.Ua2a7=]iOd'#Y&Ro&WnWg;u.RiDg6vjRiBNvdRlzhNvj]nYJuW_2Wm3x)kFze{9d])!a.!,Y01!#&aC!a3RndC=ox~BrC@2b^{pg,rlse7x'ksuq!%Rm.E{xidw(wBRmGx9o+)X#wwo-So-}69:Rl4@xSf@a#XZ'X)X,Ta(/ARl8b[xc>RfY:RlI:RfQwlg.ARl:9;Rlwdn'#^XafaQa1X1TaHTa)@b[{zcZ#X'7RkwWg@Ou4ARn&x)kG#{,g7u/RkGdH'U#Y*Vz'Wm&CARm|bx#(A]gUbUzJj9Q~=d,#Y(56H}l978H{U7d,0#U*2>ABb_xZ978BbU{e~AJQ{g!978BbU{hxMh?ad{oUYZ.x1h?{l!#:2<H{mx3n[t{vl!,&a%3Ro(z=iS}6ARnr=Bwsn^wvn`Rnbd`*T}B0!#^X'BG{c9b]{a>>@=be}F?JvS!&BG{d7BG}(Bde#`a1X,Ya@!a'P~=wxf@2bZ}I56B2@@=aybb}08@55B9;5bb}<j3vLv;<Jw3&!>Rfg=ayb^}&OuNBKuLA!)a!P~=x#fD{f2@>==<bbzl?C972@@=Ix^d6rSu,v7w*C(0a)a6#B+a%!sQ[y?3Dt%3[xn~<5rLOu!5p@Ku+D#'!t7~GrP~?rNKvlaya7'!h+v-5qMg=t|cd,U#5AAaa5Abb{S@52B5@a[@52B5Gx[iXueu;d<#`a(!/549C;ag>23ExY5@Dah89b^~689Jv)!~2b[~1Lv'w(%*!a#bX|aPrmawRe]keu7uhv-q6rxu,q`xTo]/a5aU!bNaDXbi!b-!ao!b<bwA!#5@B932:aV2G|:d-)Y#hJrL>RhG<7@C5<H|_=Cau:5aj5@B932:bJ|ng>vIbs)#?C2F|9jPv0w.vISh-MKvUaz(.!9ABbb|[5;5<H|Eg>unwfh;9:4E|YjQsBt|vjx'hYq3!(?C2F|J:2<BaY?C2F|GOu!5x,g|p{ah!-(?C2F|c9:4E|OjXuvvNr}:Rh&i[w*t|cd+U#jJvsu)vsSn~Mkfrmu9p}u7vwv]So!McW#Xa!ax5@A5aY:5;5<H|>kJv~vYrquJu3x4ib#T)2@SmZM?C2F|Bj:rmu9@xPhI(a*a#U#`a3-5Abb|L~@:RhK9:4E|0@52B5G|#C::aY?C2F|-:2<BaY?C2F|.5Jvk!a)javYrquJu3x4ia#T)2@SmYM?C2F|HAxPhH(!a#U#`a*-5Abb|4~@:RhJ9:4E|R@52B5G|F:2<BaY?C2F|Sc^#Xa2j=Qq5CJvB!-g<v{z;hhM?C2F|Zi[vrv{z;hiM?C2F|XKsA>!a)-g<v{z;h[eb?C2F|]i[vrv{z;h]eb?C2F|^iZu.vix,hZq3ah!.(?C2F|QOu!5ShXM:2<BaY?C2F|P",13494,2713,49,25,61);var B;(function(e){e[e.VALUE_LENGTH=49152]="VALUE_LENGTH",e[e.FLAG13=8192]="FLAG13",e[e.BRANCH_LENGTH=8064]="BRANCH_LENGTH",e[e.JUMP_TABLE=127]="JUMP_TABLE",e[e.VALUE_MASK=8191]="VALUE_MASK"})(B||(B={}));var T;(function(e){e[e.AMP=38]="AMP",e[e.NUM=35]="NUM",e[e.SEMI=59]="SEMI",e[e.EQUALS=61]="EQUALS",e[e.ZERO=48]="ZERO",e[e.NINE=57]="NINE",e[e.LOWER_A=97]="LOWER_A",e[e.LOWER_X=120]="LOWER_X"})(T||(T={}));const ae=32,sn=21,Lt=2097151,Ce=2047;let un=0;function $t(e){const n=e>>>sn;return n===Ce?un:n}function Ot(e){return e-T.ZERO>>>0<=9}function Nt(e){return(e|ae)-T.LOWER_A>>>0<=5}function qt(e){return(e|ae)-T.LOWER_A>>>0<=25}var Je;(function(e){e[e.EntityStart=0]="EntityStart",e[e.NumericStart=1]="NumericStart",e[e.NumericDecimal=2]="NumericDecimal",e[e.NumericHex=3]="NumericHex",e[e.NamedEntity=4]="NamedEntity"})(Je||(Je={}));var Me;(function(e){e[e.Legacy=0]="Legacy",e[e.Strict=1]="Strict",e[e.Attribute=2]="Attribute"})(Me||(Me={}));function Ut(e,n,t,r){const i=(n&B.BRANCH_LENGTH)>>7,o=n&B.JUMP_TABLE;if(o){if(i===0)return r===o?t:-1;const l=r-o;if(l>>>0>=i)return-1;const c=e[t+l];return c===0?-1:t+i+c-1&65535}if(i===0)return-1;const u=i+1>>1,s=t+u+i;for(let l=0;l<i;l++){const f=e[t+(l>>1)]>>((l&1)<<3)&255;if(f===r){const h=t+u+l;return s+e[h]&65535}if(f>r)return-1}return-1}function Pe(e,n,t){return t===1?String.fromCharCode(e[n]&B.VALUE_MASK):t===2?String.fromCharCode(e[n+1]):String.fromCharCode(e[n+1],e[n+2])}function Wt(e,n,t){let r=n+1,i=0,o=r;if(r<t&&(e.charCodeAt(r)|ae)===T.LOWER_X)for(r+=1,o=r;r<t;){const s=e.charCodeAt(r);if(Ot(s))i=i*16+(s-T.ZERO);else if(Nt(s))i=i*16+((s|ae)-T.LOWER_A+10);else break;r+=1}else for(;r<t;){const s=e.charCodeAt(r)-T.ZERO;if(s>>>0>9)break;i=i*10+s,r+=1}if(r===o)return 0;r<t&&e.charCodeAt(r)===T.SEMI&&(r+=1),i>1114111&&(i=1114112);let u=r-n;return u>=Ce&&(un=u,u=Ce),u<<sn|i}function Zt(e,n,t){const r=Pt;let i=e.indexOf("&");if(i<0)return e;const o=e.length;let u=0,s="";const l=r[0],c=l&B.JUMP_TABLE,f=(l&B.BRANCH_LENGTH)>>7;do{const h=i+1,p=e.charCodeAt(h);let d,a;if(p===T.NUM){const R=Wt(e,h,o);d=$t(R),d>0&&e.charCodeAt(h+d-1)!==T.SEMI&&(d=0),a=d===0?"":Jt(R&Lt)}else if(qt(p)){d=0,a="";const R=p-c;let g;if(R>>>0<f){const k=r[1+R];g=k===0?-1:f+k&65535}else g=-1;let m=0,w=0,_=g<0?0:r[g],x=h+1;e:for(;x<o;){for(;(_&(B.VALUE_LENGTH|B.FLAG13))===0&&(_&B.JUMP_TABLE)!==0;){const E=_&B.JUMP_TABLE,D=(_&B.BRANCH_LENGTH)>>7;if(D===0){if(e.charCodeAt(x)!==E)break e;g+=1}else{const y=e.charCodeAt(x)-E;if(y>>>0>=D)break e;const A=r[g+1+y];if(A===0)break e;g=g+D+A&65535}if(_=r[g],x+=1,x>=o)break e}if((_&(B.VALUE_LENGTH|B.FLAG13))===B.FLAG13){const E=(_&B.BRANCH_LENGTH)>>7;if(e.charCodeAt(x)!==(_&B.JUMP_TABLE))break;x+=1;const D=E-1;let y=g+1,A=0;for(;A+1<D;A+=2){const z=r[y];if(e.charCodeAt(x)!==(z&255)||(x+=1,e.charCodeAt(x)!==(z>>8&255)))break e;x+=1,y+=1}if(A<D){if(e.charCodeAt(x)!==(r[y]&255))break;x+=1}g+=1+(E>>1),_=r[g];continue}const k=_>>>14,b=e.charCodeAt(x);if(k!==0){if(b===T.SEMI){d=x-h+1,a=k===1?String.fromCharCode(_&B.VALUE_MASK):Pe(r,g,k);break}if(k===1)break}const C=Ut(r,_,g+(k||1),b);if(C<0)break;g=C,_=r[g],x+=1}a===""&&d>0&&(a=Pe(r,m,w))}else d=0,a="";d===0||t?i=h:(u<i&&(s+=e.slice(u,i)),s+=a,i=u=h+d),e.charCodeAt(i)!==T.AMP&&(i=e.indexOf("&",i))}while(i>=0);return s+e.slice(u)}function ln(e){return Zt(e,!0,!1)}var Xt=class{src_Any=nn.source;src_Cc=tn.source;src_Z=on.source;src_P=we.source;src_ZPCc=[this.src_Z,this.src_P,this.src_Cc].join("|");src_ZCc=[this.src_Z,this.src_Cc].join("|");cache={};opts={maxLength:1e4,urlAuth:!1,schema_names:[]};constructor(e={}){this.opts={...this.opts,...e}}set(e={}){return this.opts={...this.opts,...e},this.cache={},this}escapeRE(e){return e.replace(/[.?*+^$[\]\\(){}|-]/g,"\\$&")}nestedPairRE(e,n,t=4){const r=this.escapeRE(e),i=this.escapeRE(n),o=`(?:(?!${this.src_ZCc}|${r}|${i}).)`;let u=`${r}${o}{0,1000}${i}`;for(let s=2;s<=t;s++)u=`${r}(?:${o}|${u}){0,1000}${i}`;return u}get_text_separators(){return this.cache.text_separators??=/[><\uff5c]/}get_pseudo_letter(){return this.cache.src_pseudo_letter??=new RegExp(`(?:(?!${this.get_text_separators().source}|${this.src_ZPCc})(?:${this.src_Any}))`)}get_ipv4_addr(){return this.cache.src_ip4??=new RegExp("(?:(?:25[0-5]|2[0-4][0-9]|1[0-9]{2}|[1-9][0-9]|[0-9])[.]){3}(?:25[0-5]|2[0-4][0-9]|1[0-9]{2}|[1-9][0-9]|[0-9])")}get_ipv6_addr(){const e="[0-9A-Fa-f]{1,4}",n=`(?:(?:${e}:${e})|${this.get_ipv4_addr().source})`;return this.cache.src_ip6_addr??=new RegExp(`(?:(?:${e}:){6}${n}|::(?:${e}:){5}${n}|(?:${e})?::(?:${e}:){4}${n}|(?:(?:${e}:){0,1}${e})?::(?:${e}:){3}${n}|(?:(?:${e}:){0,2}${e})?::(?:${e}:){2}${n}|(?:(?:${e}:){0,3}${e})?::${e}:${n}|(?:(?:${e}:){0,4}${e})?::${n}|(?:(?:${e}:){0,5}${e})?::${e}|(?:(?:${e}:){0,6}${e})?::)`)}get_ipv6_url_host(){return this.cache.src_ip6_host??=new RegExp(`\\[${this.get_ipv6_addr().source}\\]`)}get_ipv6_mail_host(){return this.cache.src_ipv6_mail_host??=new RegExp(`\\[IPv6:${this.get_ipv6_addr().source}\\]`)}get_auth(){return this.cache.src_auth??=new RegExp(`(?:(?:(?!${this.src_ZCc}|[@/\\[\\]()]).){1,50}@)?`)}get_port(){return this.cache.src_port??=new RegExp("(?::(?:6(?:[0-4]\\d{3}|5(?:[0-4]\\d{2}|5(?:[0-2]\\d|3[0-5])))|[1-5]?\\d{1,4}))?")}get_host_terminator(){return this.cache.src_host_terminator??=new RegExp(`(?=$|${this.get_text_separators().source}|${this.src_ZPCc})(?!${this.opts["---"]?"-(?!--)|":"-|"}_|:\\d|\\.-|\\.(?!$|${this.src_ZPCc}))`)}get_path_terminator(){return this.cache.src_path_terminator??=new RegExp(`${this.src_ZPCc}|${this.get_text_separators().source}`)}get_path(){return this.cache.src_path??=new RegExp(`(?:[/?#](?:${this.nestedPairRE("[","]")}|${this.nestedPairRE("(",")")}|${this.nestedPairRE("{","}")}|\\"(?:(?!${this.src_ZCc}|["]).){1,100}\\"|\\'(?:(?!${this.src_ZCc}|[']).){1,100}\\'|\\'(?=${this.get_pseudo_letter().source}|[-]|:[a-zA-Z0-9])|\\.{2,20}[:]?[a-zA-Z0-9%/&]|\\.(?!${this.src_ZCc}|[.)]|$)|`+(this.opts["---"]?"\\-(?!--(?:[^-]|$))(?:-{0,19})|":"\\-{1,20}|")+`,(?!${this.src_ZCc}|$)|;(?!${this.src_ZCc}|$)|\\!{1,20}(?!${this.src_ZCc}|[!]|$)|\\?(?!${this.src_ZCc}|[?]|$)|`+this.get_path_extra().source+`[\\\\/:%@#&=_~*]|(?!${this.get_path_terminator().source}).){1,${this.opts.maxLength}}|\\/)?`)}get_mail_name(){return this.cache.src_mail_name??=new RegExp("[-!#$%&'*+/=?^_`{|}~a-zA-Z0-9](?:[-!#$%&'*+/=?^_`{|}~a-zA-Z0-9]|[.](?=[-!#$%&'*+/=?^_`{|}~a-zA-Z0-9])){0,63}")}get_xn(){return this.cache.src_xn??=new RegExp("xn--[a-z0-9\\-]{1,59}")}get_tld(){if(this.cache.tld)return this.cache.tld;const e=[...new Set(this.opts.tlds||[])].sort().reverse().join("|");return this.cache.tld=new RegExp(`${e||"$#none#$"}|${this.get_xn().source}`),this.cache.tld}get_domain_root(){return this.cache.src_domain_root??=new RegExp("(?:"+this.get_xn().source+`|${this.get_pseudo_letter().source}{1,63})`)}get_domain(){return this.cache.src_domain??=new RegExp(`(?:(?:${this.get_pseudo_letter().source})|(?:${this.get_pseudo_letter().source}(?:-|${this.get_pseudo_letter().source}){0,61}${this.get_pseudo_letter().source}))`)}get_url_host_port(){return this.cache.url_host_port??=new RegExp("(?:"+this.get_ipv6_url_host().source+`|(?:(?:(?:${this.get_domain().source})\\.){0,10}${this.get_domain().source}))`+this.get_port().source+this.get_host_terminator().source)}get_fuzzy_url_host(){return this.cache.fuzzy_url_host??=new RegExp(`(?:(?:${this.get_domain().source})\\.){1,10}(?:${this.get_tld().source})`+this.get_host_terminator().source,"i")}get_mail_host(){return this.cache.src_mail_host??=new RegExp("(?:"+this.get_ipv6_mail_host().source+`|(?:(?:(?:${this.get_domain().source})\\.){0,4}${this.get_domain().source}))`+this.get_host_terminator().source)}get_fuzzy_mail_host(){return this.cache.src_fuzzy_mail_host??=new RegExp("(?:"+this.get_ipv6_mail_host().source+`|(?:(?:(?:${this.get_domain().source})[.]){1,4}${this.get_domain_root().source}))`+this.get_host_terminator().source)}get_path_extra(){return this.cache.src_path_extra??=new RegExp("")}get_fuzzy_mail_host_search(){return this.cache.mail_fuzzy_host_search??=new RegExp(`@${this.get_fuzzy_mail_host().source}`,"ig")}get_tld_search(){return this.cache.tld_search??=new RegExp(`\\.(?:${this.get_tld().source})`+this.get_host_terminator().source,"ig")}get_fuzzy_ipv4_search(){return this.cache.fuzzy_ipv4_search??=new RegExp(`(?:^|(?![.:/\\-_@])(?:[$+<=>^\`|｜]|${this.src_ZPCc}))(${this.get_ipv4_addr().source})`+this.get_host_terminator().source,"ig")}get_fuzzy_link_host_validator(){return this.cache.fuzzy_link_host_validator??=new RegExp(`(?![.:/\\-_@])(?:[$+<=>^\`|｜]|${this.src_ZPCc})((?![$+<=>^\`|｜])${this.get_fuzzy_url_host().source})$`,"i")}get_fuzzy_link_host_at_start_validator(){return this.cache.fuzzy_link_host_at_start_validator??=new RegExp(`(?:^|(?![.:/\\-_@])(?:[$+<=>^\`|｜]|${this.src_ZPCc}))((?![$+<=>^\`|｜])${this.get_fuzzy_url_host().source})$`,"i")}get_path_validator(){return this.cache.path_validator??=new RegExp(this.get_path().source,"iy")}get_http_validator(){return this.cache.http_validator??=new RegExp("\\/\\/"+(this.opts.urlAuth?this.get_auth().source:"")+this.get_url_host_port().source+this.get_path().source,"iy")}get_relative_proto_validator(){return this.cache.relative_proto_validator??=new RegExp((this.opts.urlAuth?this.get_auth().source:"")+`(?:localhost|${this.get_ipv6_url_host().source}|(?:(?:${this.get_domain().source})[.]){1,10}${this.get_domain_root().source})`+this.get_port().source+this.get_host_terminator().source+this.get_path().source,"iy")}get_mail_name_validator(){return this.cache.mail_name_validator??=new RegExp(`(?:^|${this.get_text_separators().source}|"|\\(|${this.src_ZCc})(${this.get_mail_name().source})$`)}get_mailto_validator(){return this.cache.mailto_validator??=new RegExp(`${this.get_mail_name().source}@${this.get_mail_host().source}`,"iy")}get_schema_names(){return this.cache.schema_names??=new RegExp((this.opts.schema_names||[]).map(e=>this.escapeRE(e)).join("|"))}get_schema_search(){return this.cache.schema_search??=new RegExp(`(^|(?!_)(?:[><｜]|${this.src_ZPCc}))(${this.get_schema_names().source})`,"ig")}get_schema_at_start(){return this.cache.schema_at_start??=new RegExp(`^${this.get_schema_search().source}`,"i")}},de={validate:(e,n,t)=>{const r=t.re.get_http_validator();r.lastIndex=n;const i=r.exec(e);return i?i[0].length:0},normalize:(e,n)=>n.normalize(e)},Yt={"http:":de,"https:":de,"ftp:":de,"//":{validate:function(e,n,t){if(n>=3&&(e[n-3]===":"||e[n-3]==="/"))return 0;const r=t.re.get_relative_proto_validator();r.lastIndex=n;const i=r.exec(e);return i?i[0].length:0},normalize:(e,n)=>n.normalize(e)},"mailto:":{validate:function(e,n,t){const r=t.re.get_mailto_validator();r.lastIndex=n;const i=r.exec(e);return i?i[0].length:0},normalize:(e,n)=>n.normalize(e)}},Ht="a:cdefgilmnoqrstuwxz|b:abdefghijmnorstvwyz|c:acdfghiklmnoruvwxyz|d:ejkmoz|e:cegrstu|f:ijkmor|g:abdefghilmnpqrstuwy|h:kmnrtu|i:delmnoqrst|j:emop|k:eghimnprwyz|l:abcikrstuvy|m:acdeghklmnopqrstuvwxyz|n:acefgilopruz|o:m|p:aefghklmnrstwy|q:a|r:eosuw|s:abcdeghijklmnortuvxyz|t:cdfghjklmnortvwz|u:agksyz|v:aceginu|w:fs|y:et|z:amw",Kt="biz|com|edu|gov|net|org|pro|web|xxx|aero|asia|coop|info|museum|name|shop|рф";function Gt(){const e=Kt.split("|");return Ht.split("|").forEach(n=>{const t=n.indexOf(":"),r=n.slice(0,t);for(const i of n.slice(t+1))e.push(r+i)}),e}var Vt={fuzzyLink:!1,fuzzyEmail:!0,fuzzyIP:!1,"---":!1,tlds:Gt(),urlAuth:!1,maxLength:1e4},Le=class{schema;index;lastIndex;raw;text;url;constructor(e,n,t,r){const i=e.slice(t,r);this.schema=n.toLowerCase(),this.index=t,this.lastIndex=r,this.raw=i,this.text=i,this.url=i}},Qt=class{__opts__;__schemas__;re;constructor(e={}){const{rebuilder:n,...t}=e;this.__opts__={...Vt,...t},this.__schemas__={...Yt},this.re=n||new Xt,this.re.set({...this.__opts__,schema_names:Object.keys(this.__schemas__)})}add(e,n=null){if(!n)delete this.__schemas__[e];else{const t={normalize:(r,i)=>i.normalize(r),...n};this.__schemas__[e]=t}return this.re.set({...this.__opts__,schema_names:Object.keys(this.__schemas__)}),this}set(e={}){return this.__opts__={...this.__opts__,...e},this.re.set({...this.__opts__,schema_names:Object.keys(this.__schemas__)}),this}test(e){if(!e.length)return!1;let n,t;for(t=this.re.get_schema_search(),t.lastIndex=0;(n=t.exec(e))!==null;)if(this.testSchemaAt(e,n[2],t.lastIndex))return!0;if(this.__opts__.fuzzyLink&&this.__schemas__["http:"]&&(this.__opts__.fuzzyIP&&(t=this.re.get_fuzzy_ipv4_search(),t.lastIndex=0,t.test(e))||this.findFuzzyLinkHost(e,0)))return!0;if(this.__opts__.fuzzyEmail&&this.__schemas__["mailto:"]&&e.indexOf("@")>=0){const r=this.re.get_fuzzy_mail_host_search(),i=this.re.get_mail_name_validator();for(r.lastIndex=0;(n=r.exec(e))!==null;){const o=e.slice(Math.max(0,n.index-65),n.index);if(i.test(o))return!0}}return!1}findFuzzyLinkHost(e,n){const t=this.re.get_tld_search();t.lastIndex=n;let r;for(;(r=t.exec(e))!==null;){let i=Math.max(0,n-2,r.index-64);i>0&&e.charCodeAt(i)>=56320&&e.charCodeAt(i)<=57343&&e.charCodeAt(i-1)>=55296&&e.charCodeAt(i-1)<=56319&&i--;const o=(i===0?this.re.get_fuzzy_link_host_at_start_validator():this.re.get_fuzzy_link_host_validator()).exec(e.slice(i,t.lastIndex));if(!o)continue;const u=t.lastIndex-o[1].length;if(!(u<n)){if(this.__opts__["---"]&&e[t.lastIndex]==="-"){const s=this.re.get_fuzzy_url_host().exec(e.slice(u));if(s&&s[0].length>o[1].length)continue}return{schema:"",index:u,lastIndex:t.lastIndex}}}}testSchemaAt(e,n,t){return this.__schemas__[n.toLowerCase()]?this.__schemas__[n.toLowerCase()].validate(e.slice(0,t+this.__opts__.maxLength),t,this):0}match(e){const n=[],t=this.re.get_schema_search();let r,i,o,u,s,l,c,f,h=!1,p=!this.__opts__.fuzzyLink||!this.__schemas__["http:"],d=p||!this.__opts__.fuzzyIP,a=!1,R=0;if(!e.length)return null;for(t.lastIndex=0,d||(r=this.re.get_fuzzy_ipv4_search(),r.lastIndex=0),this.__opts__.fuzzyEmail&&this.__schemas__["mailto:"]&&(i=this.re.get_fuzzy_mail_host_search(),i.lastIndex=0,o=this.re.get_mail_name_validator());;){const g=Math.max(R-1,0);if(i&&o&&!a&&(!c||c.index<R))for(i.lastIndex<g&&(i.lastIndex=g);;){const k=i.exec(e);if(!k){a=!0,c=void 0;break}const b=o.exec(e.slice(Math.max(0,k.index-65),k.index));if(b){if(c={schema:"mailto:",index:k.index-b[1].length,lastIndex:k.index+k[0].length},c.index>=R)break;i.lastIndex<g&&(i.lastIndex=g)}}if((!p||!d)&&(!l||l.index<R)){if(!p&&(!u||u.index<R)&&(u=this.findFuzzyLinkHost(e,R),u||(p=!0)),r&&!d&&(!s||s.index<R))for(r.lastIndex<R-2&&(r.lastIndex=R-2);;){const k=r.exec(e);if(!k){d=!0,s=void 0;break}if(s={schema:"",index:r.lastIndex-k[1].length,lastIndex:r.lastIndex},s.index>=R)break}l=u,s&&(!l||s.index<=l.index)&&(l=s)}let m=c;(!m||l&&l.index<m.index)&&(m=l);let w;if(!h)for(;;){if(!f){t.lastIndex<g&&(t.lastIndex=g);const C=t.exec(e);if(!C){h=!0;break}f={schema:C[2],index:C.index+C[1].length,lastIndex:C.index+C[0].length}}if(f.index<R){f=void 0;continue}if(m&&f.index>m.index)break;const k=f;f=void 0;const b=this.testSchemaAt(e,k.schema,k.lastIndex);if(b){w={schema:k.schema,index:k.index,lastIndex:k.lastIndex+b};break}}let _=w;if((!_||c&&(c.index<_.index||c.index===_.index&&c.lastIndex>_.lastIndex))&&(_=c),l&&(!_||l.index<=_.index)){const k=this.re.get_path_validator();k.lastIndex=l.lastIndex;const b=k.exec(e);l={schema:"",index:l.index,lastIndex:b?k.lastIndex:l.lastIndex}}if((!_||l&&(l.index<_.index||l.index===_.index&&l.lastIndex>_.lastIndex))&&(_=l),!_)break;_===c?c=void 0:_===l&&(l=void 0);const x=new Le(e,_.schema,_.index,_.lastIndex);x.schema?this.__schemas__[x.schema].normalize(x,this):this.normalize(x),n.push(x),R=_.lastIndex}return n.length?n:null}matchAtStart(e){if(!e.length)return null;const n=this.re.get_schema_at_start().exec(e);if(!n)return null;const t=this.testSchemaAt(e,n[2],n[0].length);if(!t)return null;const r=new Le(e,n[2],n.index+n[1].length,n.index+n[0].length+t);return this.__schemas__[r.schema].normalize(r,this),r}tlds(e,n=!1){return e=Array.isArray(e)?e:[e],n?this.__opts__.tlds=this.__opts__.tlds.concat(e):this.__opts__.tlds=e,this.re.set({...this.__opts__,schema_names:Object.keys(this.__schemas__)}),this}normalize(e){e.schema||(e.url=`http://${e.url}`),e.schema==="mailto:"&&!/^mailto:/i.test(e.url)&&(e.url=`mailto:${e.url}`)}};const X=2147483647,M=36,De=1,V=26,er=38,nr=700,cn=72,an=128,hn="-",tr=/^xn--/,rr=/[^\0-\x7F]/,ir=/[\x2E\u3002\uFF0E\uFF61]/g,or={overflow:"Overflow: input needs wider integers to process","not-basic":"Illegal input >= 0x80 (not a basic code point)","invalid-input":"Invalid input"},pe=M-De,P=Math.floor,_e=String.fromCharCode;function N(e){throw new RangeError(or[e])}function sr(e,n){const t=[];let r=e.length;for(;r--;)t[r]=n(e[r]);return t}function fn(e,n){const t=e.split("@");let r="";t.length>1&&(r=t[0]+"@",e=t[1]),e=e.replace(ir,".");const i=e.split("."),o=sr(i,n).join(".");return r+o}function dn(e){const n=[];let t=0;const r=e.length;for(;t<r;){const i=e.charCodeAt(t++);if(i>=55296&&i<=56319&&t<r){const o=e.charCodeAt(t++);(o&64512)==56320?n.push(((i&1023)<<10)+(o&1023)+65536):(n.push(i),t--)}else n.push(i)}return n}const ur=e=>String.fromCodePoint(...e),lr=function(e){return e>=48&&e<58?26+(e-48):e>=65&&e<91?e-65:e>=97&&e<123?e-97:M},$e=function(e,n){return e+22+75*(e<26)-((n!=0)<<5)},pn=function(e,n,t){let r=0;for(e=t?P(e/nr):e>>1,e+=P(e/n);e>pe*V>>1;r+=M)e=P(e/pe);return P(r+(pe+1)*e/(e+er))},_n=function(e){const n=[],t=e.length;let r=0,i=an,o=cn,u=e.lastIndexOf(hn);u<0&&(u=0);for(let s=0;s<u;++s)e.charCodeAt(s)>=128&&N("not-basic"),n.push(e.charCodeAt(s));for(let s=u>0?u+1:0;s<t;){const l=r;for(let f=1,h=M;;h+=M){s>=t&&N("invalid-input");const p=lr(e.charCodeAt(s++));p>=M&&N("invalid-input"),p>P((X-r)/f)&&N("overflow"),r+=p*f;const d=h<=o?De:h>=o+V?V:h-o;if(p<d)break;const a=M-d;f>P(X/a)&&N("overflow"),f*=a}const c=n.length+1;o=pn(r-l,c,l==0),P(r/c)>X-i&&N("overflow"),i+=P(r/c),r%=c,n.splice(r++,0,i)}return String.fromCodePoint(...n)},gn=function(e){const n=[];e=dn(e);const t=e.length;let r=an,i=0,o=cn;for(const l of e)l<128&&n.push(_e(l));const u=n.length;let s=u;for(u&&n.push(hn);s<t;){let l=X;for(const f of e)f>=r&&f<l&&(l=f);const c=s+1;l-r>P((X-i)/c)&&N("overflow"),i+=(l-r)*c,r=l;for(const f of e)if(f<r&&++i>X&&N("overflow"),f===r){let h=i;for(let p=M;;p+=M){const d=p<=o?De:p>=o+V?V:p-o;if(h<d)break;const a=h-d,R=M-d;n.push(_e($e(d+a%R,0))),h=P(a/R)}n.push(_e($e(h,0))),o=pn(i,c,s===u),i=0,++s}++i,++r}return n.join("")},cr=function(e){return fn(e,function(n){return tr.test(n)?_n(n.slice(4).toLowerCase()):n})},ar=function(e){return fn(e,function(n){return rr.test(n)?"xn--"+gn(n):n})},Oe={version:"2.3.1",ucs2:{decode:dn,encode:ur},decode:_n,encode:gn,toASCII:ar,toUnicode:cr};var Ne=Object.defineProperty,mn=(e,n)=>{let t=Object.setPrototypeOf({},null);for(var r in e)Ne(t,r,{get:e[r],enumerable:!0});return Ne(t,Symbol.toStringTag,{value:"Module"}),Object.preventExtensions(t)},hr=mn({arrayReplaceAt:()=>fr,asciiTrim:()=>ie,callable:()=>kn,escapeHtml:()=>q,escapeRE:()=>xr,fromCodePoint:()=>Q,isMdAsciiPunct:()=>he,isPunctChar:()=>Rn,isPunctCharCode:()=>ne,isSpace:()=>F,isValidEntityCode:()=>Ae,isWhiteSpace:()=>ee,lib:()=>Cr,normalizeReference:()=>fe,unescapeAll:()=>H,unescapeMd:()=>gr});function kn(e){const n=function(...t){return Reflect.construct(e,t,new.target&&new.target!==n?new.target:e)};return Object.defineProperty(n,"name",{value:e.name}),Object.setPrototypeOf(n,e),n.prototype=e.prototype,n}function fr(e,n,t){return[].concat(e.slice(0,n),t,e.slice(n+1))}function Ae(e){return!(e>=55296&&e<=57343||e>=64976&&e<=65007||(e&65535)===65535||(e&65535)===65534||e>=0&&e<=8||e===11||e>=14&&e<=31||e>=127&&e<=159||e>1114111)}function Q(e){if(e>65535){e-=65536;const n=55296+(e>>10),t=56320+(e&1023);return String.fromCharCode(n,t)}return String.fromCharCode(e)}var bn=/\\([!"#$%&'()*+,\-./:;<=>?@[\\\]^_`{|}~])/g,dr=new RegExp(`${bn.source}|${/&([a-z#][a-z0-9]{1,31});/gi.source}`,"gi"),pr=/^#((?:x[a-f0-9]{1,8}|[0-9]{1,8}))$/i;function _r(e,n){if(n.charCodeAt(0)===35&&pr.test(n)){const r=n[1].toLowerCase()==="x"?parseInt(n.slice(2),16):parseInt(n.slice(1),10);return Ae(r)?Q(r):e}const t=ln(e);return t!==e?t:e}function gr(e){return e.indexOf("\\")<0?e:e.replace(bn,"$1")}function H(e){return e.indexOf("\\")<0&&e.indexOf("&")<0?e:e.replace(dr,function(n,t,r){return t||_r(n,r)})}var mr=/[&<>"]/,kr=/[&<>"]/g,br={"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"};function Rr(e){return br[e]}function q(e){return mr.test(e)?e.replace(kr,Rr):e}var vr=/[.?*+^$[\]\\(){}|-]/g;function xr(e){return e.replace(vr,"\\$&")}function F(e){switch(e){case 9:case 32:return!0}return!1}function ee(e){if(e>=8192&&e<=8202)return!0;switch(e){case 9:case 10:case 11:case 12:case 13:case 32:case 160:case 5760:case 8239:case 8287:case 12288:return!0}return!1}function Rn(e){return we.test(e)||rn.test(e)}function ne(e){return e<128?he(e):Rn(Q(e))}function he(e){switch(e){case 33:case 34:case 35:case 36:case 37:case 38:case 39:case 40:case 41:case 42:case 43:case 44:case 45:case 46:case 47:case 58:case 59:case 60:case 61:case 62:case 63:case 64:case 91:case 92:case 93:case 94:case 95:case 96:case 123:case 124:case 125:case 126:return!0;default:return!1}}function fe(e){return e=ie(e).replace(/[ \t\n\r]+/g," "),e.toLowerCase().toUpperCase()}function qe(e){return e===32||e===9||e===10||e===13}function ie(e){let n=0;for(;n<e.length&&qe(e.charCodeAt(n));n++);let t=e.length-1;for(;t>=n&&qe(e.charCodeAt(t));t--);return e.slice(n,t+1)}var Cr={mdurl:Bt,ucmicro:Tt};function wr(e,n,t){var r,i;const o=t?(r=e.linkLabelEnds)!==null&&r!==void 0?r:e.linkLabelEnds=new Map:(i=e.imageLabelEnds)!==null&&i!==void 0?i:e.imageLabelEnds=new Map,u=e.posMax,s=o.get(n);if(s!==void 0)return s<u?s:-1;const l=e.pos;let c=-1,f=1;for(e.pos=n+1;e.pos<u;){var h;const p=e.src.charCodeAt(e.pos);if(p===93&&(f--,f===0)){c=e.pos;break}const d=e.pos;if(e.md.inline.skipToken(e),p!==91)continue;if(e.pos!==d+1){if(t)break;continue}const a=o.get(d);if(a===-1)break;const R=a??((h=e.linkLabelEnds)===null||h===void 0?void 0:h.get(d));R!==void 0&&R>=0&&(e.pos=R),f++}return e.pos=l,(c>=0||u===e.src.length)&&o.set(n,c),c}function Dr(e,n,t){let r,i=n;const o={ok:!1,pos:0,str:""};if(e.charCodeAt(i)===60){for(i++;i<t;){if(r=e.charCodeAt(i),r===10||r===60)return o;if(r===62)return o.pos=i+1,o.str=H(e.slice(n+1,i)),o.ok=!0,o;if(r===92&&i+1<t&&he(e.charCodeAt(i+1))){i+=2;continue}i++}return o}let u=0;for(;i<t&&(r=e.charCodeAt(i),!(r===32||r<32||r===127));){if(r===92&&i+1<t&&he(e.charCodeAt(i+1))){i+=2;continue}if(r===40&&(u++,u>32))return o;if(r===41){if(u===0)break;u--}i++}return n===i||u!==0||(o.str=H(e.slice(n,i)),o.pos=i,o.ok=!0),o}function Ar(e,n,t,r){let i,o=n;const u={ok:!1,can_continue:!1,pos:0,str:"",marker:0};if(r)u.str=r.str,u.marker=r.marker;else{if(o>=t)return u;let s=e.charCodeAt(o);if(s!==34&&s!==39&&s!==40)return u;n++,o++,s===40&&(s=41),u.marker=s}for(;o<t;){if(i=e.charCodeAt(o),i===u.marker)return u.pos=o+1,u.str+=H(e.slice(n,o)),u.ok=!0,u;if(i===40&&u.marker===41)return u;i===92&&o+1<t&&o++,o++}return u.can_continue=!0,u.str+=H(e.slice(n,o)),u}var Er=mn({parseLinkDestination:()=>Dr,parseLinkLabel:()=>wr,parseLinkTitle:()=>Ar}),W=class{constructor(e,n,t){this.map=null,this.level=0,this.children=null,this.content="",this.markup="",this.info="",this.block=!1,this.hidden=!1,this.type=e,this.tag=n,this.attrs=null,this.nesting=t,this.meta=null}attrIndex(e){if(!this.attrs)return-1;const n=this.attrs;for(let t=0,r=n.length;t<r;t++)if(n[t][0]===e)return t;return-1}attrPush(e){this.attrs?this.attrs.push(e):this.attrs=[e]}attrSet(e,n){const t=this.attrIndex(e),r=[e,n];t<0?this.attrPush(r):this.attrs[t]=r}attrGet(e){const n=this.attrIndex(e);let t=null;return n>=0&&(t=this.attrs[n][1]),t}attrJoin(e,n){const t=this.attrIndex(e);t<0?this.attrPush([e,n]):this.attrs[t][1]=`${this.attrs[t][1]} ${n}`}};function te(e){"@babel/helpers - typeof";return te=typeof Symbol=="function"&&typeof Symbol.iterator=="symbol"?function(n){return typeof n}:function(n){return n&&typeof Symbol=="function"&&n.constructor===Symbol&&n!==Symbol.prototype?"symbol":typeof n},te(e)}function Fr(e,n){if(te(e)!="object"||!e)return e;var t;if(typeof Symbol<"u"&&(t=e[Symbol.toPrimitive])!==void 0){var r=t.call(e,n);if(te(r)!="object")return r;throw new TypeError("@@toPrimitive must return a primitive value.")}return(n==="string"?String:Number)(e)}function yr(e){var n=Fr(e,"string");return te(n)=="symbol"?n:n+""}function v(e,n,t){return(n=yr(n))in e?Object.defineProperty(e,n,{value:t,enumerable:!0,configurable:!0,writable:!0}):e[n]=t,e}var re=class{constructor(){v(this,"__rules__",[]),v(this,"__cache__",null)}__find__(e){for(let n=0;n<this.__rules__.length;n++)if(this.__rules__[n].name===e)return n;return-1}__compile__(){const e=new Set;this.__rules__.forEach(n=>{n.enabled&&n.alt.forEach(t=>{t&&e.add(t)})}),this.__cache__=Object.create(null),this.__cache__[""]=[],this.__rules__.forEach(n=>{n.enabled&&this.__cache__[""].push(n.fn)}),e.forEach(n=>{this.__cache__[n]=[],this.__rules__.forEach(t=>{t.enabled&&t.alt.indexOf(n)>=0&&this.__cache__[n].push(t.fn)})})}at(e,n,t={}){const r=this.__find__(e);if(r===-1)throw new Error(`Parser rule not found: ${e}`);this.__rules__[r].fn=n,this.__rules__[r].alt=t.alt||[],this.__cache__=null}before(e,n,t,r={}){const i=this.__find__(e);if(i===-1)throw new Error(`Parser rule not found: ${e}`);this.__rules__.splice(i,0,{name:n,enabled:!0,fn:t,alt:r.alt||[]}),this.__cache__=null}after(e,n,t,r={}){const i=this.__find__(e);if(i===-1)throw new Error(`Parser rule not found: ${e}`);this.__rules__.splice(i+1,0,{name:n,enabled:!0,fn:t,alt:r.alt||[]}),this.__cache__=null}push(e,n,t={}){this.__rules__.push({name:e,enabled:!0,fn:n,alt:t.alt||[]}),this.__cache__=null}enable(e,n=!1){Array.isArray(e)||(e=[e]);const t=[];return e.forEach(r=>{const i=this.__find__(r);if(i<0){if(n)return;throw new Error(`Rules manager: invalid rule name ${r}`)}this.__rules__[i].enabled=!0,t.push(r)}),this.__cache__=null,t}enableOnly(e,n=!1){Array.isArray(e)||(e=[e]),this.__rules__.forEach(t=>{t.enabled=!1}),this.enable(e,n)}disable(e,n=!1){Array.isArray(e)||(e=[e]);const t=[];return e.forEach(r=>{const i=this.__find__(r);if(i<0){if(n)return;throw new Error(`Rules manager: invalid rule name ${r}`)}this.__rules__[i].enabled=!1,t.push(r)}),this.__cache__=null,t}getRules(e){return this.__cache__||this.__compile__(),this.__cache__[e]||[]}},L={};L.code_inline=function(e,n,t,r,i){const o=e[n];return`<code${i.renderAttrs(o)}>${q(o.content)}</code>`};L.code_block=function(e,n,t,r,i){const o=e[n];return`<pre${i.renderAttrs(o)}><code>${q(e[n].content)}</code></pre>
`};L.fence=function(e,n,t,r,i){const o=e[n],u=o.info?H(o.info).trim():"";let s="",l="";if(u){const f=u.split(/(\s+)/g);s=f[0],l=f.slice(2).join("")}let c;if(t.highlight?c=t.highlight(o.content,s,l)||q(o.content):c=q(o.content),c.indexOf("<pre")===0)return c+`
`;if(u){const f=o.attrIndex("class"),h=o.attrs?o.attrs.slice():[];f<0?h.push(["class",`${t.langPrefix}${s}`]):(h[f]=[h[f][0],h[f][1]],h[f][1]+=` ${t.langPrefix}${s}`);const p={attrs:h};return`<pre><code${i.renderAttrs(p)}>${c}</code></pre>
`}return`<pre><code${i.renderAttrs(o)}>${c}</code></pre>
`};L.image=function(e,n,t,r,i){const o=e[n];return o.attrs[o.attrIndex("alt")][1]=i.renderInlineAsText(o.children,t,r),i.renderToken(e,n,t)};L.hardbreak=function(e,n,t){return t.xhtmlOut?`<br />
`:`<br>
`};L.softbreak=function(e,n,t){return t.breaks?t.xhtmlOut?`<br />
`:`<br>
`:`
`};L.text=function(e,n){return q(e[n].content)};L.html_block=function(e,n){return e[n].content};L.html_inline=function(e,n){return e[n].content};var vn=class{constructor(){v(this,"rules",Object.assign({},L))}renderAttrs(e){let n,t,r;if(!e.attrs)return"";for(r="",n=0,t=e.attrs.length;n<t;n++)r+=` ${q(e.attrs[n][0])}="${q(String(e.attrs[n][1]))}"`;return r}renderToken(e,n,t){const r=e[n];let i="";if(r.hidden)return"";let o=n-1;for(;o>=0&&e[o].hidden&&e[o].nesting===0;)o--;r.block&&r.nesting!==-1&&o>=0&&e[o].hidden&&e[o].nesting===-1&&(i+=`
`),i+=(r.nesting===-1?"</":"<")+r.tag,i+=this.renderAttrs(r),r.nesting===0&&t.xhtmlOut&&(i+=" /");let u=!1;if(r.block&&(u=!0,r.nesting===1)){let s=n+1;for(;s<e.length&&e[s].hidden&&e[s].nesting===0;)s++;if(s<e.length){const l=e[s];(l.type==="inline"||l.hidden||l.nesting===-1&&l.tag===r.tag)&&(u=!1)}}return i+=u?`>
`:">",i}renderInline(e,n,t){let r="";const i=this.rules;for(let o=0,u=e.length;o<u;o++){const s=e[o].type;typeof i[s]<"u"?r+=i[s](e,o,n,t,this):r+=this.renderToken(e,o,n)}return r}renderInlineAsText(e,n,t){let r="";for(let i=0,o=e.length;i<o;i++)switch(e[i].type){case"text":case"code_inline":r+=e[i].content;break;case"image":r+=this.renderInlineAsText(e[i].children,n,t);break;case"html_inline":case"html_block":r+=e[i].content;break;case"softbreak":case"hardbreak":r+=`
`}return r}render(e,n,t){let r="";const i=this.rules;for(let o=0,u=e.length;o<u;o++){const s=e[o].type;s==="inline"?r+=this.renderInline(e[o].children,n,t):typeof i[s]<"u"?r+=i[s](e,o,n,t,this):r+=this.renderToken(e,o,n)}return r}},xn=class{constructor(e,n,t){v(this,"tokens",[]),v(this,"inlineMode",!1),v(this,"Token",W),this.src=e,this.env=t,this.md=n}},Br=/\r\n?/g,zr=/\0/g;function Tr(e){let n=e.src;n.indexOf("\r")>=0&&(n=n.replace(Br,`
`)),n.indexOf("\0")>=0&&(n=n.replace(zr,"�")),e.src=n}function Ir(e){let n;e.inlineMode?(n=new e.Token("inline","",0),n.content=e.src,n.map=[0,1],n.children=[],e.tokens.push(n)):e.md.block.parse(e.src,e.md,e.env,e.tokens)}function Sr(e){const n=e.tokens;let t=0;for(let r=0;r<n.length;r++)n[r].type!=="reference_definition"&&(r!==t&&(n[t]=n[r]),t++);n.length!==t&&(n.length=t)}function jr(e){var n;const t=e.tokens;!((n=e.env)===null||n===void 0)&&n.references&&(e.env.referenceBudget=Math.max(1e5,e.src.length));for(let r=0,i=t.length;r<i;r++){const o=t[r];o.type==="inline"&&e.md.inline.parse(o.content,e.md,e.env,o.children)}}function Jr(e){return/^<a[>\s]/i.test(e)}function Mr(e){return/^<\/a\s*>/i.test(e)}function Pr(e){const n=e.tokens;if(e.md.options.linkify)for(let t=0,r=n.length;t<r;t++){if(n[t].type!=="inline"||!e.md.linkify.test(n[t].content))continue;const i=n[t].children,o=[];let u=0;for(let s=i.length-1;s>=0;s--){const l=i[s];if(l.type==="link_close"){for(s--;i[s].level!==l.level&&i[s].type!=="link_open";)s--;continue}if(l.type==="html_inline"&&(Jr(l.content)&&u>0&&u--,Mr(l.content)&&u++),!(u>0)&&l.type==="text"&&e.md.linkify.test(l.content)){const c=l.content;let f=e.md.linkify.match(c);const h=[];let p=l.level,d=0;f.length>0&&f[0].index===0&&s>0&&i[s-1].type==="text_special"&&(f=f.slice(1));for(let a=0;a<f.length;a++){const R=f[a].url,g=e.md.normalizeLink(R);if(!e.md.validateLink(g))continue;let m=f[a].text;f[a].schema?f[a].schema==="mailto:"&&!/^mailto:/i.test(m)?m=e.md.normalizeLinkText(`mailto:${m}`).replace(/^mailto:/,""):m=e.md.normalizeLinkText(m):m=e.md.normalizeLinkText(`http://${m}`).replace(/^http:\/\//,"");const w=f[a].index;if(w>d){const b=new e.Token("text","",0);b.content=c.slice(d,w),b.level=p,h.push(b)}const _=new e.Token("link_open","a",1);_.attrs=[["href",g]],_.level=p++,_.markup="linkify",_.info="auto",h.push(_);const x=new e.Token("text","",0);x.content=m,x.level=p,h.push(x);const k=new e.Token("link_close","a",-1);k.level=--p,k.markup="linkify",k.info="auto",h.push(k),d=f[a].lastIndex}if(d<c.length){const a=new e.Token("text","",0);a.content=c.slice(d),a.level=p,h.push(a)}o.push({index:s,nodes:h})}}if(o.length>0){let s=i.length;for(const h of o)s+=h.nodes.length-1;const l=new Array(s);let c=0,f=0;o.reverse();for(let h=0;h<i.length;h++){const p=o[c];if(p?.index===h){for(const d of p.nodes)l[f++]=d;c++}else l[f++]=i[h]}n[t].children=l}}}var Cn=/\+-|\.\.|\?\?\?\?|!!!!|,,|--/,Lr=/\((c|tm|r)\)/i,$r=/\((c|tm|r)\)/gi,Or={c:"©",r:"®",tm:"™"};function Nr(e,n){return Or[n.toLowerCase()]}function qr(e){let n=0;for(let t=e.length-1;t>=0;t--){const r=e[t];r.type==="text"&&!n&&(r.content=r.content.replace($r,Nr)),r.type==="link_open"&&r.info==="auto"&&n--,r.type==="link_close"&&r.info==="auto"&&n++}}function Ur(e){let n=0;for(let t=e.length-1;t>=0;t--){const r=e[t];r.type==="text"&&!n&&Cn.test(r.content)&&(r.content=r.content.replace(/\+-/g,"±").replace(/\.{2,}/g,"…").replace(/([?!])…/g,"$1..").replace(/([?!]){4,}/g,"$1$1$1").replace(/,{2,}/g,",").replace(/(^|[^-])---(?=[^-]|$)/gm,"$1—").replace(/(^|\s)--(?=\s|$)/gm,"$1–").replace(/(^|[^-\s])--(?=[^-\s]|$)/gm,"$1–")),r.type==="link_open"&&r.info==="auto"&&n--,r.type==="link_close"&&r.info==="auto"&&n++}}function Wr(e){let n;if(e.md.options.typographer)for(n=e.tokens.length-1;n>=0;n--)e.tokens[n].type==="inline"&&(Lr.test(e.tokens[n].content)&&qr(e.tokens[n].children),Cn.test(e.tokens[n].content)&&Ur(e.tokens[n].children))}var Zr=/['"]/,Ue=/['"]/g,We="’",Xr=1e3;function Ze(e,n,t){for(;e.length>t;){const r=e.pop();r.isSingleQuote?n.single=r.prevSameQuoteIdx:n.double=r.prevSameQuoteIdx}}function se(e,n,t,r){const i=e.get(n);i?i.push({pos:t,ch:r}):e.set(n,[{pos:t,ch:r}])}function Yr(e,n){let t="",r=0;n.sort((i,o)=>i.pos-o.pos);for(let i=0;i<n.length;i++){const o=n[i];t+=e.slice(r,o.pos)+o.ch,r=o.pos+1}return t+e.slice(r)}function Hr(e,n){let t;const r=[],i={single:-1,double:-1},o=new Map;for(let u=0;u<e.length;u++){const s=e[u],l=e[u].level;for(t=r.length-1;t>=0&&!(r[t].level<=l);t--);if(Ze(r,i,t+1),s.type!=="text")continue;const c=s.content;let f=0;const h=c.length;e:for(;f<h;){Ue.lastIndex=f;const p=Ue.exec(c);if(!p)break;let d=!0,a=!0;f=p.index+1;const R=p[0]==="'";let g=32;if(p.index-1>=0)g=c.charCodeAt(p.index-1);else for(t=u-1;t>=0&&!(e[t].type==="softbreak"||e[t].type==="hardbreak");t--)if(e[t].content){g=e[t].content.charCodeAt(e[t].content.length-1);break}let m=32;if(f<h)m=c.charCodeAt(f);else for(t=u+1;t<e.length&&!(e[t].type==="softbreak"||e[t].type==="hardbreak");t++)if(e[t].content){m=e[t].content.charCodeAt(0);break}const w=ne(g),_=ne(m),x=ee(g),k=ee(m);if(k?d=!1:_&&(x||w||(d=!1)),x?a=!1:w&&(k||_||(a=!1)),m===34&&p[0]==='"'&&g>=48&&g<=57&&(a=d=!1),d&&a&&(d=w,a=_),!d&&!a){R&&se(o,u,p.index,We);continue}if(a&&(t=R?i.single:i.double,t>=0&&r[t].level===l)){const b=r[t];let C,E;R?(C=n.md.options.quotes[2],E=n.md.options.quotes[3]):(C=n.md.options.quotes[0],E=n.md.options.quotes[1]),se(o,u,p.index,E),se(o,b.tokenIdx,b.contentPos,C),Ze(r,i,t);continue e}if(d){if(r.length>=Xr)return;r.push({tokenIdx:u,contentPos:p.index,isSingleQuote:R,level:l,prevSameQuoteIdx:R?i.single:i.double}),R?i.single=r.length-1:i.double=r.length-1}else a&&R&&se(o,u,p.index,We)}}o.forEach(function(u,s){e[s].content=Yr(e[s].content,u)})}function Kr(e){if(e.md.options.typographer)for(let n=e.tokens.length-1;n>=0;n--)e.tokens[n].type!=="inline"||!Zr.test(e.tokens[n].content)||Hr(e.tokens[n].children,e)}function Gr(e){let n,t;const r=e.length;for(n=0;n<r;n++)e[n].type==="text_special"&&(e[n].type="text");for(n=t=0;n<r;n++)e[n].type==="text"&&n+1<r&&e[n+1].type==="text"?e[n+1].content=e[n].content+e[n+1].content:(n!==t&&(e[t]=e[n]),t++);n!==t&&(e.length=t)}function Vr(e){let n,t;const r=e.tokens,i=r.length;for(let o=0;o<i;o++){if(r[o].type!=="inline")continue;const u=r[o].children,s=u.length;for(n=0;n<s;n++)u[n].type==="text_special"&&(u[n].type="text"),u[n].children&&Gr(u[n].children);for(n=t=0;n<s;n++)u[n].type==="text"&&n+1<s&&u[n+1].type==="text"?u[n+1].content=u[n].content+u[n+1].content:(n!==t&&(u[t]=u[n]),t++);n!==t&&(u.length=t)}}var ge=[["normalize",Tr],["block",Ir],["strip_references",Sr],["inline",jr],["linkify",Pr],["replacements",Wr],["smartquotes",Kr],["text_join",Vr]],wn=class{constructor(){v(this,"ruler",new re),v(this,"State",xn);for(let e=0;e<ge.length;e++)this.ruler.push(ge[e][0],ge[e][1])}process(e){const n=this.ruler.getRules("");for(let t=0,r=n.length;t<r;t++)n[t](e)}},Dn=class{constructor(e,n,t,r){v(this,"bMarks",[]),v(this,"eMarks",[]),v(this,"tShift",[]),v(this,"sCount",[]),v(this,"bsCount",[]),v(this,"blkIndent",0),v(this,"line",0),v(this,"lineMax",0),v(this,"tight",!1),v(this,"listIndent",-1),v(this,"afterReference",!1),v(this,"parentType","root"),v(this,"level",0),v(this,"Token",W),this.src=e,this.md=n,this.env=t,this.tokens=r;const i=this.src;for(let o=0,u=0,s=0,l=0,c=i.length,f=!1;u<c;u++){const h=i.charCodeAt(u);if(!f)if(F(h)){s++,h===9?l+=4-l%4:l++;continue}else f=!0;(h===10||u===c-1)&&(h!==10&&u++,this.bMarks.push(o),this.eMarks.push(u),this.tShift.push(s),this.sCount.push(l),this.bsCount.push(0),f=!1,s=0,l=0,o=u+1)}this.bMarks.push(i.length),this.eMarks.push(i.length),this.tShift.push(0),this.sCount.push(0),this.bsCount.push(0),this.lineMax=this.bMarks.length-1}push(e,n,t){const r=new W(e,n,t);return r.block=!0,t<0&&this.level--,r.level=this.level,t>0&&this.level++,this.tokens.push(r),r}isEmpty(e){return this.bMarks[e]+this.tShift[e]>=this.eMarks[e]}skipEmptyLines(e){for(let n=this.lineMax;e<n&&!(this.bMarks[e]+this.tShift[e]<this.eMarks[e]);e++);return e}skipSpaces(e){for(let n=this.src.length;e<n&&F(this.src.charCodeAt(e));e++);return e}skipSpacesBack(e,n){if(e<=n)return e;for(;e>n;)if(!F(this.src.charCodeAt(--e)))return e+1;return e}skipChars(e,n){for(let t=this.src.length;e<t&&this.src.charCodeAt(e)===n;e++);return e}skipCharsBack(e,n,t){if(e<=t)return e;for(;e>t;)if(n!==this.src.charCodeAt(--e))return e+1;return e}getLines(e,n,t,r){if(e>=n)return"";const i=new Array(n-e);for(let o=0,u=e;u<n;u++,o++){let s=0;const l=this.bMarks[u];let c=l,f;for(u+1<n||r?f=this.eMarks[u]+1:f=this.eMarks[u];c<f&&s<t;){const h=this.src.charCodeAt(c);if(F(h))h===9?s+=4-(s+this.bsCount[u])%4:s++;else if(c-l<this.tShift[u])s++;else break;c++}s>t?i[o]=new Array(s-t+1).join(" ")+this.src.slice(c,f):i[o]=this.src.slice(c,f)}return i.join("")}};function me(e,n){const t=e.bMarks[n]+e.tShift[n],r=e.eMarks[n];return e.src.slice(t,r)}function Xe(e){const n=[],t=e.length;let r=0,i=e.charCodeAt(r),o=!1,u=0,s="";for(;r<t;)i===124&&(o?(s+=e.substring(u,r-1),u=r):(n.push(s+e.substring(u,r)),s="",u=r+1)),o=i===92,r++,i=e.charCodeAt(r);return n.push(s+e.substring(u)),n}function Qr(e,n,t,r){var i,o,u;if(e.afterReference&&!r||n+2>t)return!1;let s=n+1;if(e.sCount[s]<e.blkIndent||e.sCount[s]-e.blkIndent>=4)return!1;let l=e.bMarks[s]+e.tShift[s];if(l>=e.eMarks[s])return!1;const c=e.src.charCodeAt(l++);if(c!==124&&c!==45&&c!==58||l>=e.eMarks[s])return!1;const f=e.src.charCodeAt(l++);if(f!==124&&f!==45&&f!==58&&!F(f)||c===45&&F(f))return!1;for(;l<e.eMarks[s];){const b=e.src.charCodeAt(l);if(b!==124&&b!==45&&b!==58&&!F(b))return!1;l++}let h=me(e,n+1),p=h.split("|");const d=[];for(let b=0;b<p.length;b++){const C=p[b].trim();if(!C){if(b===0||b===p.length-1)continue;return!1}if(!/^:?-+:?$/.test(C))return!1;C.charCodeAt(C.length-1)===58?d.push(C.charCodeAt(0)===58?"center":"right"):C.charCodeAt(0)===58?d.push("left"):d.push("")}if(h=me(e,n).trim(),h.indexOf("|")===-1||e.sCount[n]-e.blkIndent>=4)return!1;p=Xe(h),p.length&&p[0]===""&&p.shift(),p.length&&p[p.length-1]===""&&p.pop();const a=p.length;if(a===0||a!==d.length)return!1;if(r)return!0;(i=e.env)!==null&&i!==void 0||(e.env={}),(u=(o=e.env).tableCellBudget)!==null&&u!==void 0||(o.tableCellBudget=1e5);const R=e.parentType;e.parentType="table";const g=e.md.block.ruler.getRules("blockquote"),m=e.push("table_open","table",1),w=[n,0];m.map=w;const _=e.push("thead_open","thead",1);_.map=[n,n+1];const x=e.push("tr_open","tr",1);x.map=[n,n+1];for(let b=0;b<p.length;b++){const C=e.push("th_open","th",1);d[b]&&(C.attrs=[["style",`text-align:${d[b]}`]]);const E=e.push("inline","",0);E.content=p[b].trim(),E.children=[],e.push("th_close","th",-1)}e.push("tr_close","tr",-1),e.push("thead_close","thead",-1);let k;for(s=n+2;s<t&&!(e.sCount[s]<e.blkIndent);s++){let b=!1;for(let D=0,y=g.length;D<y;D++)if(g[D](e,s,t,!0)){b=!0;break}if(b||(h=me(e,s).trim(),!h)||e.sCount[s]-e.blkIndent>=4)break;p=Xe(h),p.length&&p[0]===""&&p.shift(),p.length&&p[p.length-1]===""&&p.pop();const C=Math.max(0,a-p.length);if(C>e.env.tableCellBudget)break;if(e.env.tableCellBudget-=C,s===n+2){const D=e.push("tbody_open","tbody",1);D.map=k=[n+2,0]}const E=e.push("tr_open","tr",1);E.map=[s,s+1];for(let D=0;D<a;D++){const y=e.push("td_open","td",1);d[D]&&(y.attrs=[["style",`text-align:${d[D]}`]]);const A=e.push("inline","",0);A.content=p[D]?p[D].trim():"",A.children=[],e.push("td_close","td",-1)}e.push("tr_close","tr",-1)}return k&&(e.push("tbody_close","tbody",-1),k[1]=s),e.push("table_close","table",-1),w[1]=s,e.parentType=R,e.line=s,!0}function ei(e,n,t,r){if(e.afterReference&&!r||e.sCount[n]-e.blkIndent<4)return!1;let i=n+1,o=i;for(;i<t;){if(e.isEmpty(i)){i++;continue}if(e.sCount[i]-e.blkIndent>=4){i++,o=i;continue}break}e.line=o;const u=e.push("code_block","code",0);return u.content=e.getLines(n,o,4+e.blkIndent,!1)+`
`,u.map=[n,e.line],!0}function ni(e,n,t,r){if(e.afterReference&&!r)return!1;let i=e.bMarks[n]+e.tShift[n],o=e.eMarks[n];if(e.sCount[n]-e.blkIndent>=4||i+3>o)return!1;const u=e.src.charCodeAt(i);if(u!==126&&u!==96)return!1;let s=i;i=e.skipChars(i,u);let l=i-s;if(l<3)return!1;const c=e.src.slice(s,i),f=e.src.slice(i,o);if(u===96&&f.indexOf(String.fromCharCode(u))>=0)return!1;if(r)return!0;let h=n,p=!1;for(;h++,!(h>=t||(i=s=e.bMarks[h]+e.tShift[h],o=e.eMarks[h],i<o&&e.sCount[h]<e.blkIndent));)if(e.src.charCodeAt(i)===u&&!(e.sCount[h]-e.blkIndent>=4)&&(i=e.skipChars(i,u),!(i-s<l)&&(i=e.skipSpaces(i),!(i<o)))){p=!0;break}l=e.sCount[n],e.line=h+(p?1:0);const d=e.push("fence","code",0);return d.info=f,d.content=e.getLines(n+1,h,l,!0),d.markup=c,d.map=[n,e.line],!0}function ti(e,n,t,r){let i=e.bMarks[n]+e.tShift[n],o=e.eMarks[n];const u=e.lineMax;if(e.sCount[n]<0||e.sCount[n]-e.blkIndent>=4||e.src.charCodeAt(i)!==62)return!1;if(r)return!0;const s=[],l=[],c=[],f=[],h=e.md.block.ruler.getRules("blockquote"),p=e.parentType;e.parentType="blockquote";let d=!1,a;for(a=n;a<t;a++){const _=e.sCount[a]-e.blkIndent;if(i=e.bMarks[a]+e.tShift[a],o=e.eMarks[a],i>=o)break;if(e.src.charCodeAt(i++)===62&&_>=0&&_<4){let k=e.sCount[a]+1,b,C;e.src.charCodeAt(i)===32?(i++,k++,C=!1,b=!0):e.src.charCodeAt(i)===9?(b=!0,(e.bsCount[a]+k)%4===3?(i++,k++,C=!1):C=!0):b=!1;let E=k;for(s.push(e.bMarks[a]),e.bMarks[a]=i;i<o;){const D=e.src.charCodeAt(i);if(F(D))D===9?E+=4-(E+e.bsCount[a]+(C?1:0))%4:E++;else break;i++}d=i>=o,l.push(e.bsCount[a]),e.bsCount[a]=e.sCount[a]+1+(b?1:0),c.push(e.sCount[a]),e.sCount[a]=E-k,f.push(e.tShift[a]),e.tShift[a]=i-e.bMarks[a];continue}if(d)break;let x=!1;for(let k=0,b=h.length;k<b;k++)if(h[k](e,a,t,!0)){x=!0;break}if(x){e.lineMax=a,e.blkIndent!==0&&(s.push(e.bMarks[a]),l.push(e.bsCount[a]),f.push(e.tShift[a]),c.push(e.sCount[a]),e.sCount[a]-=e.blkIndent);break}s.push(e.bMarks[a]),l.push(e.bsCount[a]),f.push(e.tShift[a]),c.push(e.sCount[a]),e.sCount[a]=-1}const R=e.blkIndent;e.blkIndent=0;const g=e.push("blockquote_open","blockquote",1);g.markup=">";const m=[n,0];g.map=m,e.md.block.tokenize(e,n,a);const w=e.push("blockquote_close","blockquote",-1);w.markup=">",e.lineMax=u,e.parentType=p,m[1]=e.line;for(let _=0;_<f.length;_++)e.bMarks[_+n]=s[_],e.tShift[_+n]=f[_],e.sCount[_+n]=c[_],e.bsCount[_+n]=l[_];return e.blkIndent=R,!0}function ri(e,n,t,r){if(e.afterReference&&!r)return!1;const i=e.eMarks[n];if(e.sCount[n]-e.blkIndent>=4)return!1;let o=e.bMarks[n]+e.tShift[n];const u=e.src.charCodeAt(o++);if(u!==42&&u!==45&&u!==95)return!1;let s=1;for(;o<i;){const c=e.src.charCodeAt(o++);if(c!==u&&!F(c))return!1;c===u&&s++}if(s<3)return!1;if(r)return!0;e.line=n+1;const l=e.push("hr","hr",0);return l.map=[n,e.line],l.markup=Array(s+1).join(String.fromCharCode(u)),!0}function Ye(e,n){const t=e.eMarks[n];let r=e.bMarks[n]+e.tShift[n];const i=e.src.charCodeAt(r++);return i!==42&&i!==45&&i!==43||r<t&&!F(e.src.charCodeAt(r))?-1:r}function He(e,n){const t=e.bMarks[n]+e.tShift[n],r=e.eMarks[n];let i=t;if(i+1>=r)return-1;let o=e.src.charCodeAt(i++);if(o<48||o>57)return-1;for(;;){if(i>=r)return-1;if(o=e.src.charCodeAt(i++),o>=48&&o<=57){if(i-t>=10)return-1;continue}if(o===41||o===46)break;return-1}return i<r&&(o=e.src.charCodeAt(i),!F(o))?-1:i}function ii(e,n){const t=e.level+2;for(let r=n+2,i=e.tokens.length-2;r<i;r++)e.tokens[r].level===t&&e.tokens[r].type==="paragraph_open"&&(e.tokens[r+2].hidden=!0,e.tokens[r].hidden=!0,r+=2)}function oi(e,n,t,r){if(e.afterReference&&!r)return!1;let i,o,u,s,l=n,c=!0;if(e.sCount[l]-e.blkIndent>=4||e.listIndent>=0&&e.sCount[l]-e.listIndent>=4&&e.sCount[l]<e.blkIndent)return!1;let f=!1;r&&(e.parentType==="paragraph"||e.parentType==="reference")&&e.sCount[l]>=e.blkIndent&&(f=!0);let h,p,d;if((d=He(e,l))>=0){if(h=!0,u=e.bMarks[l]+e.tShift[l],p=Number(e.src.slice(u,d-1)),f&&p!==1)return!1}else if((d=Ye(e,l))>=0)h=!1;else return!1;if(f&&e.skipSpaces(d)>=e.eMarks[l])return!1;if(r)return!0;const a=e.src.charCodeAt(d-1),R=e.tokens.length;h?(s=e.push("ordered_list_open","ol",1),p!==1&&(s.attrs=[["start",p]])):s=e.push("bullet_list_open","ul",1);const g=[l,0];s.map=g,s.markup=String.fromCharCode(a);let m=!1;const w=e.md.block.ruler.getRules("list"),_=e.parentType;for(e.parentType="list";l<t;){o=d,i=e.eMarks[l];const x=e.sCount[l]+d-(e.bMarks[l]+e.tShift[l]);let k=x;for(;o<i;){const Z=e.src.charCodeAt(o);if(Z===9)k+=4-(k+e.bsCount[l])%4;else if(Z===32)k++;else break;o++}const b=o;let C;b>=i?C=1:C=k-x,C>4&&(C=1);const E=x+C;s=e.push("list_item_open","li",1),s.markup=String.fromCharCode(a);const D=[l,0];s.map=D,h&&(s.info=e.src.slice(u,d-1));const y=e.tight,A=e.tShift[l],z=e.sCount[l],S=e.listIndent;e.listIndent=e.blkIndent,e.blkIndent=E,e.tight=!0,e.tShift[l]=b-e.bMarks[l],e.sCount[l]=k;const I=l+1;if(b>=i&&(I>=t||e.isEmpty(I)))for(e.line=I;e.line<t&&e.isEmpty(e.line);)e.line++;else e.md.block.tokenize(e,l,t);if((!e.tight||m)&&(c=!1),m=e.line-l>1&&e.isEmpty(e.line-1),e.blkIndent=e.listIndent,e.listIndent=S,e.tShift[l]=A,e.sCount[l]=z,e.tight=y,s=e.push("list_item_close","li",-1),s.markup=String.fromCharCode(a),l=e.line,D[1]=l,l>=t||e.sCount[l]<e.blkIndent||e.sCount[l]-e.blkIndent>=4)break;let J=!1;for(let Z=0,Sn=w.length;Z<Sn;Z++)if(w[Z](e,l,t,!0)){J=!0;break}if(J)break;if(h){if(d=He(e,l),d<0)break;u=e.bMarks[l]+e.tShift[l]}else if(d=Ye(e,l),d<0)break;if(a!==e.src.charCodeAt(d-1))break}return h?s=e.push("ordered_list_close","ol",-1):s=e.push("bullet_list_close","ul",-1),s.markup=String.fromCharCode(a),g[1]=l,e.line=l,e.parentType=_,c&&ii(e,R),!0}var ke=999;function si(e){let n=e.length;for(let t=0;t<e.length-1;t++){const r=e.charCodeAt(t);if(r<55296||r>56319)continue;const i=e.charCodeAt(t+1);i>=56320&&i<=57343&&(n--,t++)}return n}function K(e,n){return Math.min(e.eMarks[n]+1,e.src.length)}function ue(e,n){const t=e.lineMax;if(n>=t||e.isEmpty(n))return-1;let r=!1;if(e.sCount[n]-e.blkIndent>3&&(r=!0),e.sCount[n]<0&&(r=!0),!r){const i=e.md.block.ruler.getRules("reference"),o=e.parentType;e.parentType="reference";let u=!1;for(let s=0,l=i.length;s<l;s++)if(i[s](e,n,t,!0)){u=!0;break}if(e.parentType=o,u)return-1}return e.bMarks[n]+e.tShift[n]}function An(e,n,t,r){const i=e.src;let o=e.bMarks[n]+e.tShift[n],u=n+1;if(e.sCount[n]-e.blkIndent>=4&&(r||!e.afterReference)||i.charCodeAt(o)!==91)return!1;let s=K(e,n),l="",c=-1,f=++o;for(;o<s;){if(l.length+o-f>ke*2)return!1;let b=i.charCodeAt(o);if(b===91)return!1;if(b===93){c=o;break}if(b===92&&(b=i.charCodeAt(++o)),b===10&&o<s){const C=ue(e,u);if(C<0)return!1;l+=i.slice(f,s),o=f=C,s=K(e,u++);continue}o++}if(c<0||i.charCodeAt(c+1)!==58||(l+=i.slice(f,c),l.length>ke&&si(l)>ke))return!1;for(o=c+2;o<s;){const b=i.charCodeAt(o);if(b===10){const C=ue(e,u);if(C<0)break;o=C,s=K(e,u++)}else if(F(b))o++;else break}const h=e.md.helpers.parseLinkDestination(i,o,s);if(!h.ok)return!1;const p=e.md.normalizeLink(h.str);if(!e.md.validateLink(p))return!1;o=h.pos;const d=o,a=s,R=u;for(;o<s;){const b=i.charCodeAt(o);if(b===10){const C=ue(e,u);if(C<0)break;o=C,s=K(e,u++)}else if(F(b))o++;else break}const g=o;let m=e.md.helpers.parseLinkTitle(i,o,s);for(;m.can_continue;){const b=ue(e,u);if(b<0)break;o=b,s=K(e,u++),m=e.md.helpers.parseLinkTitle(i,o,s,m)}let w;for(g!==d&&m.ok?(w=m.str,o=m.pos):(w="",o=d,s=a,u=R);o<s&&F(i.charCodeAt(o));)o++;if(o<s&&i.charCodeAt(o)!==10&&w)for(w="",o=d,s=a,u=R;o<s&&F(i.charCodeAt(o));)o++;if(o<s&&i.charCodeAt(o)!==10)return!1;const _=fe(l);if(!_)return!1;if(r)return!0;typeof e.env.references>"u"&&(e.env.references=Object.defineProperty({},4294967294,{value:void 0,writable:!0})),typeof e.env.references[_]>"u"&&(e.env.references[_]={title:w,href:p});const x=e.push("reference_definition","",0);x.map=[n,u],x.hidden=!0;const k=Object.create(null);return k.label=_,x.meta=k,e.line=u,!0}var ui=["address","article","aside","base","basefont","blockquote","body","caption","center","col","colgroup","dd","details","dialog","dir","div","dl","dt","fieldset","figcaption","figure","footer","form","frame","frameset","h1","h2","h3","h4","h5","h6","head","header","hr","html","iframe","legend","li","link","main","menu","menuitem","nav","noframes","ol","optgroup","option","p","param","search","section","summary","table","tbody","td","tfoot","th","thead","title","tr","track","ul"],li="[a-zA-Z_:][a-zA-Z0-9:._-]*",ci=`(?:[^"'=<>\`\\x00-\\x20]+|'[^']*'|"[^"]*")`,G="[ \\t\\n\\r]",ai=`<[A-Za-z][A-Za-z0-9\\-]*${`(?:${G}+${li}(?:${G}*=${G}*${ci})?)`}*${G}*\\/?>`,hi=`<\\/[A-Za-z][A-Za-z0-9\\-]*${G}*>`,En=new RegExp(`^(?:${ai}|${hi})`),U=[[/^<(script|pre|style|textarea)(?=([ \t]|>|$))/i,/<\/(script|pre|style|textarea)>/i,!0],[/^<!--/,/-->/,!0],[/^<\?/,/\?>/,!0],[/^<![A-Za-z]/,/>/,!0],[/^<!\[CDATA\[/,/\]\]>/,!0],[new RegExp(`^</?(${ui.join("|")})(?=([ \\t]|/?>|$))`,"i"),/^$/,!0],[new RegExp(`${En.source}[ \\t]*$`),/^$/,!1]];function fi(e,n,t,r){if(e.afterReference&&!r)return!1;let i=e.bMarks[n]+e.tShift[n],o=e.eMarks[n];if(e.sCount[n]-e.blkIndent>=4||!e.md.options.html||e.src.charCodeAt(i)!==60)return!1;let u=e.src.slice(i,o),s=0;for(;s<U.length&&!U[s][0].test(u);s++);if(s===U.length)return!1;if(r)return U[s][2];let l=n+1;const c=U[s][1].test("");if(!U[s][1].test(u)){for(;l<t&&!(e.sCount[l]<e.blkIndent&&(c||!e.isEmpty(l)));l++)if(i=e.bMarks[l]+e.tShift[l],o=e.eMarks[l],u=e.src.slice(i,o),U[s][1].test(u)){u.length!==0&&l++;break}}e.line=l;const f=e.push("html_block","",0);return f.map=[n,l],f.content=e.getLines(n,l,e.blkIndent,!0),!0}function di(e,n,t,r){if(e.afterReference&&!r)return!1;let i=e.bMarks[n]+e.tShift[n],o=e.eMarks[n];if(e.sCount[n]-e.blkIndent>=4)return!1;let u=e.src.charCodeAt(i);if(u!==35||i>=o)return!1;let s=1;for(u=e.src.charCodeAt(++i);u===35&&i<o&&s<=6;)s++,u=e.src.charCodeAt(++i);if(s>6||i<o&&!F(u))return!1;if(r)return!0;o=e.skipSpacesBack(o,i);const l=e.skipCharsBack(o,35,i);l>i&&F(e.src.charCodeAt(l-1))&&(o=l),e.line=n+1;const c=e.push("heading_open",`h${s}`,1);c.markup="########".slice(0,s),c.map=[n,e.line];const f=e.push("inline","",0);f.content=ie(e.src.slice(i,o)),f.map=[n,e.line],f.children=[];const h=e.push("heading_close",`h${s}`,-1);return h.markup="########".slice(0,s),!0}function Ke(e,n){if(e.sCount[n]<e.blkIndent)return 0;const t=e.bMarks[n]+e.tShift[n],r=e.src.charCodeAt(t);return r!==45&&r!==61?0:e.skipSpaces(e.skipChars(t,r))>=e.eMarks[n]?r:0}function pi(e,n,t,r){if(r)return Ke(e,n)!==0;if(e.sCount[n]-e.blkIndent>=4&&!e.afterReference)return!1;const i=e.md.block.ruler.getRules("paragraph"),o=e.parentType;e.parentType="paragraph";let u=0,s=n+1;for(;s<t&&!e.isEmpty(s);s++){if(e.sCount[s]-e.blkIndent>3)continue;if(u=Ke(e,s),u)break;if(e.sCount[s]<0)continue;let d=!1;for(let a=0,R=i.length;a<R;a++)if(i[a](e,s,t,!0)){d=!0;break}if(d)break}if(!u)return e.parentType=o,!1;const l=u===61?1:2,c=ie(e.getLines(n,s,e.blkIndent,!1));e.line=s+1;const f=e.push("heading_open",`h${l}`,1);f.markup=String.fromCharCode(u),f.map=[n,e.line];const h=e.push("inline","",0);h.content=c,h.map=[n,e.line-1],h.children=[];const p=e.push("heading_close",`h${l}`,-1);return p.markup=f.markup,e.parentType=o,!0}function _i(e,n,t){const r=e.md.block.ruler.getRules("paragraph"),i=e.parentType;let o=n+1;for(e.parentType="paragraph";o<t&&!e.isEmpty(o);o++){if(e.sCount[o]-e.blkIndent>3||e.sCount[o]<0)continue;let c=!1;for(let f=0,h=r.length;f<h;f++)if(r[f](e,o,t,!0)){c=!0;break}if(c)break}const u=ie(e.getLines(n,o,e.blkIndent,!1));e.line=o;const s=e.push("paragraph_open","p",1);s.map=[n,e.line];const l=e.push("inline","",0);return l.content=u,l.map=[n,e.line],l.children=[],e.push("paragraph_close","p",-1),e.parentType=i,!0}var le=[["table",Qr,["paragraph","reference"]],["code",ei],["fence",ni,["paragraph","reference","blockquote","list"]],["blockquote",ti,["paragraph","reference","blockquote","list"]],["hr",ri,["paragraph","reference","blockquote","list"]],["list",oi,["paragraph","reference","blockquote"]],["reference",An],["html_block",fi,["paragraph","reference","blockquote"]],["heading",di,["paragraph","reference","blockquote"]],["lheading",pi,["reference"]],["paragraph",_i]],Fn=class{constructor(){v(this,"ruler",new re),v(this,"State",Dn);for(let e=0;e<le.length;e++)this.ruler.push(le[e][0],le[e][1],{alt:(le[e][2]||[]).slice()})}tokenize(e,n,t){const r=this.ruler.getRules(""),i=r.length,o=e.md.options.maxNesting,u=e.afterReference;e.afterReference=!1;let s=n,l=!1;for(;s<t&&(e.line=s=e.skipEmptyLines(s),!(s>=t));){if(e.afterReference&&e.sCount[s]>=0&&e.sCount[s]-e.blkIndent<4){const h=this.ruler.getRules("paragraph"),p=e.parentType;e.parentType="paragraph";for(let d=0;d<h.length;d++)if(h[d](e,s,t,!0)){e.afterReference=!1;break}e.parentType=p}if(e.sCount[s]<e.blkIndent&&!e.afterReference)break;if(e.level>=o){e.line=t;break}const c=e.line;let f=!1;for(let h=0;h<i;h++)if(f=r[h](e,s,t,!1),f){if(c>=e.line)throw new Error("block rule didn't increment state.line");e.afterReference=r[h]===An&&e.line<t&&!e.isEmpty(e.line);break}if(!f)throw new Error("none of the block rules matched");e.tight=!l,e.isEmpty(e.line-1)&&(l=!0),s=e.line,s<t&&e.isEmpty(s)&&(l=!0,s++,e.line=s)}e.afterReference=u}parse(e,n,t,r){if(!e)return;const i=new this.State(e,n,t,r);this.tokenize(i,i.line,i.lineMax)}},yn=class{constructor(e,n,t,r){v(this,"pos",0),v(this,"level",0),v(this,"pending",""),v(this,"pendingLevel",0),v(this,"cache",new Map),v(this,"linkLabelEnds",void 0),v(this,"imageLabelEnds",void 0),v(this,"backticks",{}),v(this,"backticksScanned",!1),v(this,"linkLevel",0),v(this,"delimiters",[]),v(this,"_prev_delimiters",[]),v(this,"Token",W),this.src=e,this.env=t,this.md=n,this.tokens=r,this.tokens_meta=Array(r.length),this.posMax=e.length,this.htmlCommentEnd=e.length,this.htmlCdataEnd=e.length,this.htmlPiEnd=e.length,this.htmlDeclarationEnd=e.length}pushPending(){const e=new W("text","",0);return e.content=this.pending,e.level=this.pendingLevel,this.tokens.push(e),this.pending="",e}push(e,n,t){this.pending&&this.pushPending();const r=new W(e,n,t);let i;return t<0&&(this.level--,this.delimiters=this._prev_delimiters.pop()),r.level=this.level,t>0&&(this.level++,this._prev_delimiters.push(this.delimiters),this.delimiters=[],i={delimiters:this.delimiters}),this.pendingLevel=this.level,this.tokens.push(r),this.tokens_meta.push(i),r}scanDelims(e,n){const t=this.posMax,r=this.src.charCodeAt(e);let i;if(e===0)i=32;else if(e===1)i=this.src.charCodeAt(0),(i&63488)===55296&&(i=65533);else if(i=this.src.charCodeAt(e-1),(i&64512)===56320){const a=this.src.charCodeAt(e-2);i=(a&64512)===55296?65536+(a-55296<<10)+(i-56320):65533}else(i&64512)===55296&&(i=65533);let o=e;for(;o<t&&this.src.charCodeAt(o)===r;)o++;const u=o-e;let s=o<t?this.src.charCodeAt(o):32;if((s&64512)===55296){const a=this.src.charCodeAt(o+1);s=(a&64512)===56320?65536+(s-55296<<10)+(a-56320):65533}else(s&64512)===56320&&(s=65533);const l=ne(i),c=ne(s),f=ee(i),h=ee(s),p=!h&&(!c||f||l),d=!f&&(!l||h||c);return{can_open:p&&(n||!d||l),can_close:d&&(n||!p||c),length:u}}};function gi(e){switch(e){case 10:case 33:case 35:case 36:case 37:case 38:case 42:case 43:case 45:case 58:case 60:case 61:case 62:case 64:case 91:case 92:case 93:case 94:case 95:case 96:case 123:case 125:case 126:return!0;default:return!1}}function mi(e,n){let t=e.pos;for(;t<e.posMax&&!gi(e.src.charCodeAt(t));)t++;return t===e.pos?!1:(n||(e.pending+=e.src.slice(e.pos,t)),e.pos=t,!0)}function ki(e){return e>=65&&e<=90||e>=97&&e<=122}function bi(e){return e>=65&&e<=90||e>=97&&e<=122||e>=48&&e<=57||e===43||e===45||e===46}function Ri(e,n){if(n||!e.md.options.linkify||e.linkLevel>0)return!1;const t=e.pos,r=e.posMax;if(t+3>r||e.src.charCodeAt(t)!==58||e.src.charCodeAt(t+1)!==47||e.src.charCodeAt(t+2)!==47)return!1;const i=t-Math.min(10,e.pending.length,t);let o=t;for(;o>i&&bi(e.src.charCodeAt(o-1));)o--;if(o===t||!ki(e.src.charCodeAt(o)))return!1;const u=t-o,s=e.md.linkify.matchAtStart(e.src.slice(o,r));if(!s)return!1;let l=s.url;if(l.length<=u)return!1;let c=l.length;for(;c>0&&l.charCodeAt(c-1)===42;)c--;c!==l.length&&(l=l.slice(0,c));const f=e.md.normalizeLink(l);if(!e.md.validateLink(f))return!1;e.pending=e.pending.slice(0,-u);const h=e.push("link_open","a",1);h.attrs=[["href",f]],h.markup="linkify",h.info="auto";const p=e.push("text","",0);p.content=e.md.normalizeLinkText(l);const d=e.push("link_close","a",-1);return d.markup="linkify",d.info="auto",e.pos+=l.length-u,!0}function vi(e,n){let t=e.pos;if(e.src.charCodeAt(t)!==10)return!1;const r=e.pending.length-1,i=e.posMax;if(!n)if(r>=0&&e.pending.charCodeAt(r)===32)if(r>=1&&e.pending.charCodeAt(r-1)===32){let o=r-1;for(;o>=1&&e.pending.charCodeAt(o-1)===32;)o--;e.pending=e.pending.slice(0,o),e.push("hardbreak","br",0)}else e.pending=e.pending.slice(0,-1),e.push("softbreak","br",0);else e.push("softbreak","br",0);for(t++;t<i&&F(e.src.charCodeAt(t));)t++;return e.pos=t,!0}var Ee=[];for(let e=0;e<256;e++)Ee.push(0);"\\!\"#$%&'()*+,./:;<=>?@[]^_`{|}~-".split("").forEach(function(e){Ee[e.charCodeAt(0)]=1});function xi(e,n){let t=e.pos;const r=e.posMax;if(e.src.charCodeAt(t)!==92||(t++,t>=r))return!1;let i=e.src.charCodeAt(t);if(i===10){for(n||e.push("hardbreak","br",0),t++;t<r&&(i=e.src.charCodeAt(t),!!F(i));)t++;return e.pos=t,!0}if(i===32){if(!n){const s=e.push("text_special","",0);s.content="\\",s.markup="\\",s.info="escape"}return e.pos=t,!0}let o=e.src[t];if(i>=55296&&i<=56319&&t+1<r){const s=e.src.charCodeAt(t+1);s>=56320&&s<=57343&&(o+=e.src[t+1],t++)}const u="\\"+o;if(!n){const s=e.push("text_special","",0);i<256&&Ee[i]!==0?s.content=o:s.content=u,s.markup=u,s.info="escape"}return e.pos=t+1,!0}function Ci(e){const n={};let t=0;for(;(t=e.indexOf("`",t))!==-1;){const r=t;for(;e.charCodeAt(++t)===96;);n[t-r]=r}return n}function wi(e,n){var t;const r=e.pos;if(e.src.charCodeAt(r)!==96)return!1;const i=e.posMax;let o=r+1;for(;o<i&&e.src.charCodeAt(o)===96;)o++;const u=e.src.slice(r,o),s=u.length;if(e.backticksScanned||(e.backticks=Ci(e.src),e.backticksScanned=!0),((t=e.backticks[s])!==null&&t!==void 0?t:-1)>=o){let l=o,c;for(;(c=e.src.indexOf("`",l))!==-1&&c<i;){for(l=c+1;e.src.charCodeAt(l)===96;)l++;if(l>i)break;if(l-c===s){if(!n){const f=e.push("code_inline","code",0);f.markup=u;let h=e.src.slice(o,c).replace(/\n/g," ");h.startsWith(" ")&&h.endsWith(" ")&&/[^ ]/.test(h)&&(h=h.slice(1,-1)),f.content=h}return e.pos=l,!0}}}return n||(e.pending+=u),e.pos=o,!0}function Di(e,n){const t=e.pos,r=e.src.charCodeAt(t);if(n||r!==126)return!1;const i=e.scanDelims(e.pos,!0);let o=i.length;const u=String.fromCharCode(r);if(o<2)return!1;let s;o%2&&(s=e.push("text","",0),s.content=u,o--);for(let l=0;l<o;l+=2)s=e.push("text","",0),s.content=u+u,e.delimiters.push({marker:r,length:0,token:e.tokens.length-1,end:-1,open:i.can_open,close:i.can_close});return e.pos+=i.length,!0}function Ge(e,n){let t;const r=[],i=n.length;for(let o=0;o<i;o++){const u=n[o];if(u.marker!==126||u.end===-1)continue;const s=n[u.end];t=e.tokens[u.token],t.type="s_open",t.tag="s",t.nesting=1,t.markup="~~",t.content="",t=e.tokens[s.token],t.type="s_close",t.tag="s",t.nesting=-1,t.markup="~~",t.content="",e.tokens[s.token-1].type==="text"&&e.tokens[s.token-1].content==="~"&&r.push(s.token-1)}for(;r.length;){const o=r.pop();let u=o+1;for(;u<e.tokens.length&&e.tokens[u].type==="s_close";)u++;u--,o!==u&&(t=e.tokens[u],e.tokens[u]=e.tokens[o],e.tokens[o]=t)}}function Ai(e){const n=e.tokens_meta,t=e.tokens_meta.length;Ge(e,e.delimiters);for(let i=0;i<t;i++){var r;const o=(r=n[i])===null||r===void 0?void 0:r.delimiters;o&&Ge(e,o)}}var Bn={tokenize:Di,postProcess:Ai};function Ei(e,n){const t=e.pos,r=e.src.charCodeAt(t);if(n||r!==95&&r!==42)return!1;const i=e.scanDelims(e.pos,r===42);for(let o=0;o<i.length;o++){const u=e.push("text","",0);u.content=String.fromCharCode(r),e.delimiters.push({marker:r,length:i.length,token:e.tokens.length-1,end:-1,open:i.can_open,close:i.can_close})}return e.pos+=i.length,!0}function Ve(e,n){const t=n.length;for(let r=t-1;r>=0;r--){const i=n[r];if(i.marker!==95&&i.marker!==42||i.end===-1)continue;const o=n[i.end],u=r>0&&n[r-1].end===i.end+1&&n[r-1].marker===i.marker&&n[r-1].token===i.token-1&&n[i.end+1].token===o.token+1,s=String.fromCharCode(i.marker),l=e.tokens[i.token];l.type=u?"strong_open":"em_open",l.tag=u?"strong":"em",l.nesting=1,l.markup=u?s+s:s,l.content="";const c=e.tokens[o.token];c.type=u?"strong_close":"em_close",c.tag=u?"strong":"em",c.nesting=-1,c.markup=u?s+s:s,c.content="",u&&(e.tokens[n[r-1].token].content="",e.tokens[n[i.end+1].token].content="",r--)}}function Fi(e){const n=e.tokens_meta,t=e.tokens_meta.length;Ve(e,e.delimiters);for(let i=0;i<t;i++){var r;const o=(r=n[i])===null||r===void 0?void 0:r.delimiters;o&&Ve(e,o)}}var zn={tokenize:Ei,postProcess:Fi};function yi(e,n){let t,r,i,o,u="",s="",l=e.pos,c=!0;if(e.src.charCodeAt(e.pos)!==91)return!1;const f=e.pos,h=e.posMax,p=e.pos+1,d=e.md.helpers.parseLinkLabel(e,e.pos,!0);if(d<0)return!1;let a=d+1;if(a<h&&e.src.charCodeAt(a)===40){for(a++;a<h&&(t=e.src.charCodeAt(a),!(!F(t)&&t!==10));a++);if(l=a,i=e.md.helpers.parseLinkDestination(e.src,a,e.posMax),i.ok){for(u=e.md.normalizeLink(i.str),e.md.validateLink(u)?a=i.pos:u="",l=a;a<h&&(t=e.src.charCodeAt(a),!(!F(t)&&t!==10));a++);if(i=e.md.helpers.parseLinkTitle(e.src,a,e.posMax),a<h&&l!==a&&i.ok)for(s=i.str,a=i.pos;a<h&&(t=e.src.charCodeAt(a),!(!F(t)&&t!==10));a++);}a<h&&e.src.charCodeAt(a)===41?(a++,c=!1):a=d+1}if(c){if(typeof e.env.references>"u")return!1;if(a<h&&e.src.charCodeAt(a)===91){let g=a+1,m=!1;for(let w=0;g<h&&w<=999&&(t=e.src.charCodeAt(g),!(!m&&t===91));w++){if(!m&&t===93){r=e.src.slice(a+1,g),a=g+1;break}if(m=!m&&t===92,g++,t>=55296&&t<=56319&&g<h){const _=e.src.charCodeAt(g);_>=56320&&_<=57343&&g++}}}if(!r){if(d-p>1998)return!1;if(d-p>999){let g=0;for(let m=p;m<d;m++){if(++g>999)return!1;e.src.codePointAt(m)>65535&&m++}}r=e.src.slice(p,d)}if(r=fe(r),o=e.env.references[r],!o)return e.pos=f,!1;if(u=o.href,s=o.title,e.env.referenceBudget!==void 0){var R;const g=u.length+((R=s?.length)!==null&&R!==void 0?R:0);if(g>e.env.referenceBudget)return e.pos=f,!1;n||(e.env.referenceBudget-=g)}}if(!n){e.pos=p,e.posMax=d;const g=e.push("link_open","a",1),m=[["href",u]];if(g.attrs=m,s&&m.push(["title",s]),r){const w=Object.create(null);w.label=r,g.meta=w}e.linkLevel++,e.md.inline.tokenize(e),e.linkLevel--,e.push("link_close","a",-1)}return e.pos=a,e.posMax=h,!0}function Bi(e,n){let t,r,i,o,u="",s="",l=e.pos,c=!0;if(e.src.charCodeAt(e.pos)!==33||e.src.charCodeAt(e.pos+1)!==91)return!1;const f=e.pos,h=e.posMax,p=e.pos+2,d=e.md.helpers.parseLinkLabel(e,e.pos+1,!1);if(d<0)return!1;let a=d+1;if(a<h&&e.src.charCodeAt(a)===40){for(a++;a<h&&(t=e.src.charCodeAt(a),!(!F(t)&&t!==10));a++);if(l=a,i=e.md.helpers.parseLinkDestination(e.src,a,e.posMax),i.ok){for(u=e.md.normalizeLink(i.str),e.md.validateLink(u)?a=i.pos:u="",l=a;a<h&&(t=e.src.charCodeAt(a),!(!F(t)&&t!==10));a++);if(i=e.md.helpers.parseLinkTitle(e.src,a,e.posMax),a<h&&l!==a&&i.ok)for(s=i.str,a=i.pos;a<h&&(t=e.src.charCodeAt(a),!(!F(t)&&t!==10));a++);}a<h&&e.src.charCodeAt(a)===41?(a++,c=!1):a=d+1}if(c){if(typeof e.env.references>"u")return!1;if(a<h&&e.src.charCodeAt(a)===91){let g=a+1,m=!1;for(let w=0;g<h&&w<=999&&(t=e.src.charCodeAt(g),!(!m&&t===91));w++){if(!m&&t===93){r=e.src.slice(a+1,g),a=g+1;break}if(m=!m&&t===92,g++,t>=55296&&t<=56319&&g<h){const _=e.src.charCodeAt(g);_>=56320&&_<=57343&&g++}}}if(!r){if(d-p>1998)return!1;if(d-p>999){let g=0;for(let m=p;m<d;m++){if(++g>999)return!1;e.src.codePointAt(m)>65535&&m++}}r=e.src.slice(p,d)}if(r=fe(r),o=e.env.references[r],!o)return e.pos=f,!1;if(u=o.href,s=o.title,e.env.referenceBudget!==void 0){var R;const g=u.length+((R=s?.length)!==null&&R!==void 0?R:0);if(g>e.env.referenceBudget)return e.pos=f,!1;n||(e.env.referenceBudget-=g)}}if(!n){const g=e.push("image","img",0),m=[["src",u],["alt",""]];if(g.attrs=m,g.children=[],g.content=e.src.slice(p,d),p<d){const{tokens:w,tokens_meta:_,delimiters:x,_prev_delimiters:k,level:b,linkLevel:C}=e;e.pos=p,e.posMax=d,e.tokens=g.children,e.tokens_meta=[],e.delimiters=[],e._prev_delimiters=[],e.level=e.pendingLevel=0,e.linkLevel=0,e.md.inline.tokenize(e);for(const E of e.md.inline.ruler2.getRules(""))E(e);e.tokens=w,e.tokens_meta=_,e.delimiters=x,e._prev_delimiters=k,e.level=e.pendingLevel=b,e.linkLevel=C}if(s&&m.push(["title",s]),r){const w=Object.create(null);w.label=r,g.meta=w}}return e.pos=a,e.posMax=h,!0}var zi=/^([a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)*)$/,Ti=/^([a-zA-Z][a-zA-Z0-9+.-]{1,31}):([^<>\x00-\x20]*)$/;function Ii(e,n){let t=e.pos;if(e.src.charCodeAt(t)!==60)return!1;const r=e.pos,i=e.posMax;for(;;){if(++t>=i)return!1;const u=e.src.charCodeAt(t);if(u===60)return!1;if(u===62)break}const o=e.src.slice(r+1,t);if(Ti.test(o)){const u=e.md.normalizeLink(o);if(!e.md.validateLink(u))return!1;if(!n){const s=e.push("link_open","a",1);s.attrs=[["href",u]],s.markup="autolink",s.info="auto";const l=e.push("text","",0);l.content=e.md.normalizeLinkText(o);const c=e.push("link_close","a",-1);c.markup="autolink",c.info="auto"}return e.pos+=o.length+2,!0}if(zi.test(o)){const u=e.md.normalizeLink(`mailto:${o}`);if(!e.md.validateLink(u))return!1;if(!n){const s=e.push("link_open","a",1);s.attrs=[["href",u]],s.markup="autolink",s.info="auto";const l=e.push("text","",0);l.content=e.md.normalizeLinkText(o);const c=e.push("link_close","a",-1);c.markup="autolink",c.info="auto"}return e.pos+=o.length+2,!0}return!1}function Si(e){return/^<a[>\s]/i.test(e)}function ji(e){return/^<\/a\s*>/i.test(e)}function Tn(e){const n=e|32;return n>=97&&n<=122}function Ji(e,n){const t=e.src;if(t.startsWith("<!--",n)){const r=n+4;if(t.startsWith(">",r))return r+1;if(t.startsWith("->",r))return r+2;if(r>e.htmlCommentEnd)return-1;const i=t.indexOf("-->",r);if(i>=0)return i+3;e.htmlCommentEnd=t.lastIndexOf("-->",r-1)}else if(t.startsWith("<![CDATA[",n)){const r=n+9;if(r>e.htmlCdataEnd)return-1;const i=t.indexOf("]]>",r);if(i>=0)return i+3;e.htmlCdataEnd=t.lastIndexOf("]]>",r-1)}else if(t.charCodeAt(n+1)===63){const r=n+2;if(r>e.htmlPiEnd)return-1;const i=t.indexOf("?>",r);if(i>=0)return i+2;e.htmlPiEnd=t.lastIndexOf("?>",r-1)}else if(Tn(t.charCodeAt(n+2))){const r=n+3;if(r>e.htmlDeclarationEnd)return-1;const i=t.indexOf(">",r);if(i>=0)return i+1;e.htmlDeclarationEnd=t.lastIndexOf(">",r-1)}return-1}function Mi(e,n){if(!e.md.options.html)return!1;const t=e.posMax,r=e.pos;if(e.src.charCodeAt(r)!==60||r+2>=t)return!1;let i;const o=e.src.charCodeAt(r+1);if(o===33||o===63)i=Ji(e,r);else if(o===47||Tn(o)){const u=e.src.slice(r).match(En);i=u?r+u[0].length:-1}else return!1;if(i<0)return!1;if(!n){const u=e.push("html_inline","",0);u.content=e.src.slice(r,i),Si(u.content)&&e.linkLevel++,ji(u.content)&&e.linkLevel--}return e.pos=i,!0}var Pi=/^&#((?:x[a-f0-9]{1,6}|[0-9]{1,7}));/i,Li=/^&([a-z][a-z0-9]{1,31});/i;function $i(e,n){const t=e.pos,r=e.posMax;if(e.src.charCodeAt(t)!==38||t+1>=r)return!1;if(e.src.charCodeAt(t+1)===35){const i=e.src.slice(t).match(Pi);if(i){if(!n){const o=i[1][0].toLowerCase()==="x"?parseInt(i[1].slice(1),16):parseInt(i[1],10),u=e.push("text_special","",0);u.content=Ae(o)?Q(o):Q(65533),u.markup=i[0],u.info="entity"}return e.pos+=i[0].length,!0}}else{const i=e.src.slice(t).match(Li);if(i){const o=ln(i[0]);if(o!==i[0]){if(!n){const u=e.push("text_special","",0);u.content=o,u.markup=i[0],u.info="entity"}return e.pos+=i[0].length,!0}}}return!1}function Qe(e){const n={},t=e.length;if(!t)return;let r=0,i=-2;const o=[];for(let u=0;u<t;u++){const s=e[u];if(o.push(0),(e[r].marker!==s.marker||i!==s.token-1)&&(r=u),i=s.token,s.length=s.length||0,!s.close)continue;n.hasOwnProperty(s.marker)||(n[s.marker]=[-1,-1,-1,-1,-1,-1]);const l=n[s.marker][(s.open?3:0)+s.length%3];let c=r-o[r]-1,f=c;for(;c>l;c-=o[c]+1){const h=e[c];if(h.marker===s.marker&&h.open&&h.end<0){let p=!1;if((h.close||s.open)&&(h.length+s.length)%3===0&&(h.length%3!==0||s.length%3!==0)&&(p=!0),!p){const d=c>0&&!e[c-1].open?o[c-1]+1:0;o[u]=u-c+d,o[c]=d,s.open=!1,h.end=u,h.close=!1,f=-1,i=-2;break}}}f!==-1&&(n[s.marker][(s.open?3:0)+(s.length||0)%3]=f)}}function Oi(e){const n=e.tokens_meta,t=e.tokens_meta.length;Qe(e.delimiters);for(let i=0;i<t;i++){var r;const o=(r=n[i])===null||r===void 0?void 0:r.delimiters;o&&Qe(o)}}function Ni(e){let n,t,r=0;const i=e.tokens,o=e.tokens.length;for(n=t=0;n<o;n++)i[n].nesting<0&&r--,i[n].level=r,i[n].nesting>0&&r++,i[n].type==="text"&&n+1<o&&i[n+1].type==="text"?i[n+1].content=i[n].content+i[n+1].content:(n!==t&&(i[t]=i[n]),t++);n!==t&&(i.length=t)}var be=[["text",mi],["linkify",Ri],["newline",vi],["escape",xi],["backticks",wi],["strikethrough",Bn.tokenize],["emphasis",zn.tokenize],["link",yi],["image",Bi],["autolink",Ii],["html_inline",Mi],["entity",$i]],Re=[["balance_pairs",Oi],["strikethrough",Bn.postProcess],["emphasis",zn.postProcess],["fragments_join",Ni]],In=class{constructor(){v(this,"ruler",new re),v(this,"ruler2",new re),v(this,"State",yn);for(let e=0;e<be.length;e++)this.ruler.push(be[e][0],be[e][1]);for(let e=0;e<Re.length;e++)this.ruler2.push(Re[e][0],Re[e][1])}skipToken(e){const n=e.pos,t=this.ruler.getRules(""),r=t.length,i=e.md.options.maxNesting,o=e.cache,u=o.get(n);if(u!==void 0){e.pos=u;return}let s=!1;if(e.level<i){for(let l=0;l<r;l++)if(e.level++,s=t[l](e,!0),e.level--,s){if(n>=e.pos)throw new Error("inline rule didn't increment state.pos");break}}else e.pos=e.posMax;s||e.pos++,o.set(n,e.pos)}tokenize(e){const n=this.ruler.getRules(""),t=n.length,r=e.posMax,i=e.md.options.maxNesting;for(;e.pos<r;){const o=e.pos;let u=!1;if(e.level<i){for(let s=0;s<t;s++)if(u=n[s](e,!1),u){if(o>=e.pos)throw new Error("inline rule didn't increment state.pos");break}}if(u){if(e.pos>=r)break;continue}e.pending+=e.src[e.pos++]}e.pending&&e.pushPending()}parse(e,n,t,r){if(!e)return;const i=new this.State(e,n,t,r);this.tokenize(i);const o=this.ruler2.getRules(""),u=o.length;for(let s=0;s<u;s++)o[s](i)}},qi={default:{options:{html:!1,xhtmlOut:!1,breaks:!1,langPrefix:"language-",linkify:!1,typographer:!1,quotes:"“”‘’",highlight:null,maxNesting:100},components:{core:{},block:{},inline:{}}},zero:{options:{html:!1,xhtmlOut:!1,breaks:!1,langPrefix:"language-",linkify:!1,typographer:!1,quotes:"“”‘’",highlight:null,maxNesting:20},components:{core:{rules:["normalize","block","strip_references","inline","text_join"]},block:{rules:["paragraph"]},inline:{rules:["text"],rules2:["balance_pairs","fragments_join"]}}},commonmark:{options:{html:!0,xhtmlOut:!0,breaks:!1,langPrefix:"language-",linkify:!1,typographer:!1,quotes:"“”‘’",highlight:null,maxNesting:20},components:{core:{rules:["normalize","block","strip_references","inline","text_join"]},block:{rules:["blockquote","code","fence","heading","hr","html_block","lheading","list","reference","paragraph"]},inline:{rules:["autolink","backticks","emphasis","entity","escape","html_inline","image","link","newline","text"],rules2:["balance_pairs","emphasis","fragments_join"]}}}},Ui=/^(vbscript|javascript|file|data):/,Wi=/^data:image\/(gif|png|jpeg|webp);/,en=["http:","https:","mailto:"],$=class{validateLink(e){const n=e.trim().toLowerCase();return Ui.test(n)?Wi.test(n):!0}normalizeLink(e){const n=xe(e,!0);if(n.hostname&&(!n.protocol||en.indexOf(n.protocol)>=0))try{n.hostname=Oe.toASCII(n.hostname)}catch{}return n.auth&&(n.auth=O(n.auth)),n.hostname&&(n.hostname=O(n.hostname)),n.pathname&&(n.pathname=O(n.pathname)),n.search&&(n.search=O(n.search)),n.hash&&(n.hash=O(n.hash)),ve(n)}normalizeLinkText(e){const n=xe(e,!0);if(n.hostname&&(!n.protocol||en.indexOf(n.protocol)>=0))try{n.hostname=Oe.toUnicode(n.hostname)}catch{}return Y(ve(n),Y.defaultChars+"%")}constructor(...e){v(this,"inline",new In),v(this,"block",new Fn),v(this,"core",new wn),v(this,"renderer",new vn),v(this,"linkify",new Qt),v(this,"utils",hr),v(this,"helpers",Object.assign({},Er));const[n,t]=e;typeof n=="string"?(this.configure(n),t&&this.set(t)):(this.configure("default"),this.set(n||{}))}set(e){return Object.assign(this.options,e),this}configure(e){let n;if(typeof e=="string"){const i=e;if(n=qi[i],!n)throw new Error(`Wrong 'markdown-it' preset "${i}", check name`)}else n=e;if(!n)throw new Error("Wrong `markdown-it` preset, can't be empty");n.options&&(this.options={...n.options});const t=n.components;if(t){var r;["core","block","inline"].forEach(o=>{var u;const s=(u=t[o])===null||u===void 0?void 0:u.rules;s&&this[o].ruler.enableOnly(s)});const i=(r=t.inline)===null||r===void 0?void 0:r.rules2;i&&this.inline.ruler2.enableOnly(i)}return this}enable(e,n=!1){let t=[];Array.isArray(e)||(e=[e]),["core","block","inline"].forEach(i=>{t=t.concat(this[i].ruler.enable(e,!0))}),t=t.concat(this.inline.ruler2.enable(e,!0));const r=e.filter(i=>t.indexOf(i)<0);if(r.length&&!n)throw new Error(`MarkdownIt. Failed to enable unknown rule(s): ${r}`);return this}disable(e,n=!1){let t=[];Array.isArray(e)||(e=[e]),["core","block","inline"].forEach(i=>{t=t.concat(this[i].ruler.disable(e,!0))}),t=t.concat(this.inline.ruler2.disable(e,!0));const r=e.filter(i=>t.indexOf(i)<0);if(r.length&&!n)throw new Error(`MarkdownIt. Failed to disable unknown rule(s): ${r}`);return this}use(e,...n){return e.apply(e,[this,...n]),this}parse(e,n){if(typeof e!="string")throw new Error("Input data should be a String");const t=new this.core.State(e,this,n);return this.core.process(t),t.tokens}render(e,n={}){return this.renderer.render(this.parse(e,n),this.options,n)}parseInline(e,n){const t=new this.core.State(e,this,n);return t.inlineMode=!0,this.core.process(t),t.tokens}renderInline(e,n={}){return this.renderer.render(this.parseInline(e,n),this.options,n)}};v($,"Token",W);v($,"Ruler",re);v($,"Renderer",vn);v($,"ParserCore",wn);v($,"StateCore",xn);v($,"ParserBlock",Fn);v($,"StateBlock",Dn);v($,"ParserInline",In);v($,"StateInline",yn);var Zi=kn($);const Xi={class:"guide-text"},Yi={class:"guide-top"},Hi=["href","download"],Ki=["innerHTML"],Vi=Jn({__name:"GuideText",props:{id:{}},setup(e){const n=e,t=Object.assign({"../../guides/ab-testing.md":Un,"../../guides/archify.md":Wn,"../../guides/brainstorming.md":Zn,"../../guides/canvas-design.md":Xn,"../../guides/character-sim-skill.md":Yn,"../../guides/copy-editing.md":Hn,"../../guides/copywriting.md":Kn,"../../guides/frontend-design.md":Gn,"../../guides/json-canvas.md":Vn,"../../guides/mcp-builder.md":Qn,"../../guides/obsidian-bases.md":et,"../../guides/obsidian-markdown.md":nt,"../../guides/pptx.md":tt,"../../guides/short-drama-assets.md":rt,"../../guides/short-drama-image-prompts.md":it,"../../guides/short-drama-novel-analyze.md":ot,"../../guides/short-drama-review.md":st,"../../guides/short-drama-storyboard.md":ut,"../../guides/skill-creator.md":lt,"../../guides/story-deslop.md":ct,"../../guides/story-long-write.md":at,"../../guides/story-review.md":ht,"../../guides/story-short-write.md":ft,"../../guides/systematic-debugging.md":dt,"../../guides/test-driven-development.md":pt,"../../guides/vercel-react-best-practices.md":_t,"../../guides/web-design-guidelines.md":gt,"../../guides/webapp-testing.md":mt,"../../guides/writing-plans.md":kt,"../../guides/xlsx.md":bt}),r=new Zi({html:!1,linkify:!1});r.disable("image");const i=Fe(()=>t["../../guides/"+n.id+".md"]),o=Fe(()=>r.render(i.value));return(u,s)=>(Mn(),Pn("section",Xi,[oe("div",Yi,[s[1]||(s[1]=oe("h2",null,"实操教程",-1)),oe("a",{class:"text-link",href:"data:text/markdown;charset=utf-8,"+encodeURIComponent(i.value),download:e.id+"-guide.md"},[Ln($n(qn),{size:16}),s[0]||(s[0]=On("下载教程 MD",-1))],8,Hi)]),oe("div",{class:"markdown",innerHTML:o.value},null,8,Ki)]))}});export{Vi as default};
