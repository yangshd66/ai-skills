## 预览弹窗里，为什么还能点「发布」

假设投稿系统的编辑器同时接收 `isEditing`、`isPreview` 和 `showPublish`。作者从编辑页打开预览，父组件沿用了发布按钮的配置，于是只读弹窗也出现了发布操作。可以让助手先画出调用情况，再挑一个页面迁移。

### 先按用户可做的事列出差异

| 场景 | 正文区 | 底部操作 | 回归检查 |
| --- | --- | --- | --- |
| 新建 | 空白可编辑 | 存草稿、提交 | 提交失败后输入仍保留 |
| 编辑 | 载入已有草稿 | 保存、预览 | 保存的是当前稿件 |
| 预览 | 只读排版 | 返回 | 按键和点击都不会触发发布 |

## 让代码直接表达页面允许的操作

请助手对照包内 `rules/patterns-explicit-variants.md`，先写出预览和编辑两种调用草图。下面的名字用于说明结构，需要替换成项目自己的实现。

```tsx
function ArticlePreview({ text, onBack }: PreviewProps) {
  return (
    <ArticleFrame>
      <ReadOnlyBody text={text} />
      <button type="button" onClick={onBack}>返回</button>
    </ArticleFrame>
  )
}

function ArticleEdit({ articleId }: EditProps) {
  return (
    <DraftProvider articleId={articleId}>
      <ArticleFrame>
        <DraftInput />
      </ArticleFrame>
      <SaveDraftButton />
    </DraftProvider>
  )
}
```

两处都需要稿件外框，只有编辑入口需要保存草稿。保存按钮虽然在外框之外，仍然能通过同一个 `DraftProvider` 使用输入框里的最新内容。预览入口只接收正文和返回动作，调用者无需记住应该把哪些开关设为假。

## 迁移一处，验证三件事

1. 预览时用鼠标和键盘各操作一次，确认没有意外的提交请求。服务端仍应独立校验发布权限。
2. 同时打开两篇草稿，修改第一篇并保存，检查第二篇的正文与保存目标是否保持独立。
3. 模拟保存失败，检查正文、错误提示和再次保存的操作是否仍符合原有约定。

若项目仍在使用 React 18，先沿用现有的 Context 读取方式。组件拆分可以单独验证，不必同时做框架升级。
