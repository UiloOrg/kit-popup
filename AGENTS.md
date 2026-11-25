# @uilo/kit-popup — 组件子项目规则

> 共用规则：`docs/agents/AGENTS.md`；前端共享规则：`docs/agents/frontend/`。
> 本文件只写本组件的定位、命令与差异，不复制通用规则。

## 定位

- 包名：`@uilo/kit-popup`
- 组件：`UPopup`，分类：`overlay`
- 文档：`README.md`（英文）/ `README.zh-CN.md`（中文） 由 `pnpm docs:gen` 生成，禁止手改。

## 命令

- 构建与校验：`pnpm build`、`pnpm typecheck`、`pnpm test`、`pnpm lint`、`pnpm lint:style`、`pnpm format:check`。
- 文档：`pnpm docs:gen`。
- 全量门禁：`pnpm ci`；规则校验：`pnpm test:rules`。

## 独立开发

- 本包不依赖父仓：`pnpm install`、`pnpm build`、`pnpm test`、`pnpm typecheck`、`pnpm lint` 均可单独执行。
- 依赖 `@uilo/kit-overlay`；示例使用 `@uilo/kit-button`（devDependency）。

## 强制

- 中文是唯一源：TSDoc 写中文；中文文案写 `src/i18n/zh-CN.json`，英文写 `src/i18n/en-US.json`；必要元数据（`name`/`since`/`examplesOrder`）在 `package.json` 的 `uilo`。
- `UPopup` 只负责遮罩、位置、过渡、滚动锁、Esc、焦点与关闭拦截；不承载业务内容。
- 关闭必须先发 `close`，等离场动画结束再发 `closed`；函数式层按 `closed` 卸载。
- 只消费 `--uilo-*` token；测试放 `tests/`；不得修改生成文件。
