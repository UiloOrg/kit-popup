# @uilo/kit-popup — 组件子项目规则

> 共用规则：`docs/agents/AGENTS.md`；本文件只写差异。

## 差异

- `UPopup` 只负责遮罩、位置、过渡、滚动锁、Esc、焦点与关闭拦截；不承载业务内容。
- 关闭必须先发 `close`，等离场动画结束再发 `closed`；函数式层按 `closed` 卸载。
