## 验证刷新之后草稿还在不在

给助手一个本地编辑器地址，使用全新的测试会话。指定一段容易识别的文字，例如「第七场，雨停了」。请它先观察实际页面，找出编辑区、保存按钮和成功提示的可读名称，再编写复现脚本。测试时只操作临时稿件。

## 把保存提示和重新读取分开检查

下面是 Python Playwright 的示例片段。假设 `page` 已打开测试稿件，编辑器使用带标签的文本框，保存后有可见状态提示。

```python
from playwright.sync_api import expect

draft = page.get_by_role("textbox", name="正文")
draft.fill("第七场，雨停了")
page.get_by_role("button", name="保存").click()
expect(page.get_by_role("status")).to_have_text("已保存")
page.reload()
expect(draft).to_have_value("第七场，雨停了")
```

若第一条断言通过、第二条失败，就能把调查范围缩到保存结果和重新加载之间。请助手分别保留刷新前后的截图，核对两次打开的稿件编号和请求结果。若编号变了，还要检查刷新后是否跳到了新建页面。

对于自动保存的编辑器，可以去掉点击步骤，改为等待本轮编辑对应的保存状态变化。再用一段新文字重跑，避免上一轮留下的内容让测试误通过。
