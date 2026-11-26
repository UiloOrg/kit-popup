# UPopup Popup

English | [简体中文](https://github.com/UiloOrg/kit-popup/blob/main/README.zh-CN.md)

> Auto-generated. Edit TSDoc in the component `<script>` block, copy in `src/i18n/*.json`, or `uilo` in `package.json`, then run `pnpm docs:gen`.

Popup primitive for mask, placement, transition, scroll lock and focus.

- Category：Overlay
- Since：0.1.0
- Repository：[UiloOrg/kit-popup](https://github.com/UiloOrg/kit-popup)

## Install

```bash
pnpm add @uilo/kit-popup
```

## Usage

```vue
<script setup lang="ts">
import { UButton } from '@uilo/kit-button';
import { ref } from 'vue';

import { UPopup } from '@uilo/kit-popup';

const open = ref(false);
</script>

<template>
  <UButton @click="open = true">Open popup</UButton>
  <UPopup :open="open" label="Example popup" @update:open="open = $event">
    <div class="popup-body">
      <h3 class="popup-title">Popup title</h3>
      <p class="popup-text">
        Backdrop, Escape, focus and scroll lock are handled by the primitive.
      </p>
      <div class="popup-actions">
        <UButton size="sm" @click="open = false">Close</UButton>
      </div>
    </div>
  </UPopup>
</template>

<style scoped>
.popup-body {
  display: flex;
  flex-direction: column;
  gap: var(--uilo-space-3);
  padding: var(--uilo-space-4);
}

.popup-title {
  margin: 0;
  font-size: var(--uilo-font-size-16);
}

.popup-text {
  margin: 0;
  color: var(--uilo-color-text-secondary);
  font-size: var(--uilo-font-size-13);
}

.popup-actions {
  display: flex;
  justify-content: flex-end;
}
</style>
```

## Examples

- `BasicDemo.en-US.vue`: Basic usage
- `FeaturesDemo.en-US.vue`: Sizes and content
- `PositionsDemo.en-US.vue`: Placements
- `StackDemo.en-US.vue`: Stacked dialogs

## API

### Props

| Prop               | Type                                                                   | Default    | Description                                                                  |
| ------------------ | ---------------------------------------------------------------------- | ---------- | ---------------------------------------------------------------------------- |
| `open`             | `boolean`                                                              | `—`        | Whether the popup is open.                                                   |
| `appendTo?`        | `OverlayTarget \| undefined`                                           | `—`        | Mount target; defaults to the global overlay container.                      |
| `position?`        | `PopupPosition \| undefined`                                           | `'center'` | Panel placement.                                                             |
| `size?`            | `PopupSize \| undefined`                                               | `'md'`     | Panel size; auto fits the content; falls back to the global config, then md. |
| `width?`           | `string \| number \| undefined`                                        | `—`        | —                                                                            |
| `height?`          | `string \| number \| undefined`                                        | `—`        | Panel height for top and bottom placements; numbers are pixels.              |
| `mask?`            | `boolean \| undefined`                                                 | `true`     | Render the backdrop.                                                         |
| `closeOnBackdrop?` | `boolean \| undefined`                                                 | `true`     | Close when the backdrop is clicked.                                          |
| `closeOnEscape?`   | `boolean \| undefined`                                                 | `true`     | Close on Escape.                                                             |
| `lockScroll?`      | `boolean \| undefined`                                                 | `true`     | Lock page scroll while open.                                                 |
| `trapFocus?`       | `boolean \| undefined`                                                 | `true`     | Trap focus inside the panel and restore it on close.                         |
| `beforeClose?`     | `(() => boolean \| Promise<boolean>) \| undefined`                     | `—`        | Intercept closing; return false to keep it open.                             |
| `inline?`          | `boolean \| undefined`                                                 | `false`    | Render inline in the document flow for docs or previews.                     |
| `label?`           | `string \| undefined`                                                  | `—`        | Accessible name for the panel.                                               |
| `labelledby?`      | `string \| undefined`                                                  | `—`        | Accessible name via a title element id.                                      |
| `role?`            | `'dialog' \| 'alertdialog' \| 'status' \| 'presentation' \| undefined` | `'dialog'` | Panel semantics.                                                             |
| `ariaLive?`        | `'off' \| 'polite' \| 'assertive' \| undefined`                        | `'off'`    | Live region type.                                                            |
| `flush?`           | `boolean \| undefined`                                                 | `false`    | Attach to the viewport edge: drop root padding and panel radius.             |
| `panelClass?`      | `string \| undefined`                                                  | `—`        | Extra class for the panel.                                                   |
| `panelStyle?`      | `Record<string, string \| number> \| undefined`                        | `—`        | Extra inline style for the panel.                                            |
| `zIndex?`          | `number \| string \| undefined`                                        | `—`        | Root z-index; defaults to `--uilo-z-modal`.                                  |

### Events

| Event         | Payload           | Description                                  |
| ------------- | ----------------- | -------------------------------------------- |
| `update:open` | `[open: boolean]` | Requested open state change.                 |
| `close`       | `[]`              | Close requested before the leave transition. |
| `opened`      | `[]`              | Enter transition finished.                   |
| `closed`      | `[]`              | Leave transition finished.                   |

### Exposed API

| Method         | Type                  | Description |
| -------------- | --------------------- | ----------- |
| `root`         | `HTMLElement \| null` | —           |
| `panel`        | `HTMLElement \| null` | —           |
| `requestClose` | `() => void`          | —           |

### Slots

| Slot      | Payload | Description    |
| --------- | ------- | -------------- |
| `default` | —       | Panel content. |

### Type definitions

#### `PopupPosition`

弹层位置。

```ts
'center' | 'top' | 'bottom' | 'left' | 'right';
```

#### `PopupSize`

弹层面板尺寸。

```ts
'sm' | 'md' | 'lg' | 'auto';
```
