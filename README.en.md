# UPopup Popup

> Auto-generated. Edit TSDoc in `src/*.types.ts` or `src/meta.ts`, then run `pnpm docs:gen`.

Popup primitive for mask, placement, transition, scroll lock and focus.

- Category：Overlay
- Since：0.1.0

## Install

```bash
pnpm add @uilo/kit-popup
```

Import styles：

```ts
import '@uilo/kit-popup/style.css';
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
  padding: var(--uilo-space-5);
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

## API

### Props

| Prop               | Type            | Default           | Description                |
| ------------------ | --------------- | ----------------- | -------------------------- |
| `open`             | `boolean`       | `—`               | Whether the popup is open. |
| `appendTo?`        | `OverlayTarget  | undefined`        | `—`                        | Mount target; defaults to the global overlay container.  |
| `position?`        | `PopupPosition  | undefined`        | `'center'`                 | Panel placement.                                         |
| `size?`            | `PopupSize      | undefined`        | `'md'`                     | Panel size; auto fits the content.                       |
| `width?`           | `string         | number            | undefined`                 | `—`                                                      | —                                                |
| `mask?`            | `boolean        | undefined`        | `true`                     | Render the backdrop.                                     |
| `closeOnBackdrop?` | `boolean        | undefined`        | `true`                     | Close when the backdrop is clicked.                      |
| `closeOnEscape?`   | `boolean        | undefined`        | `true`                     | Close on Escape.                                         |
| `lockScroll?`      | `boolean        | undefined`        | `true`                     | Lock page scroll while open.                             |
| `trapFocus?`       | `boolean        | undefined`        | `true`                     | Trap focus inside the panel and restore it on close.     |
| `beforeClose?`     | `(() => boolean | Promise<boolean>) | undefined`                 | `—`                                                      | Intercept closing; return false to keep it open. |
| `inline?`          | `boolean        | undefined`        | `false`                    | Render inline in the document flow for docs or previews. |
| `label?`           | `string         | undefined`        | `—`                        | Accessible name for the panel.                           |
| `labelledby?`      | `string         | undefined`        | `—`                        | Accessible name via a title element id.                  |
| `role?`            | `'dialog'       | 'alertdialog'     | 'status'                   | 'presentation'                                           | undefined`                                       | `'dialog'`        | Panel semantics. |
| `ariaLive?`        | `'off'          | 'polite'          | 'assertive'                | undefined`                                               | `'off'`                                          | Live region type. |
| `panelClass?`      | `string         | undefined`        | `—`                        | Extra class for the panel.                               |

### Events

| Event         | Payload           | Description                                  |
| ------------- | ----------------- | -------------------------------------------- |
| `update:open` | `[open: boolean]` | Requested open state change.                 |
| `close`       | `[]`              | Close requested before the leave transition. |
| `opened`      | `[]`              | Enter transition finished.                   |
| `closed`      | `[]`              | Leave transition finished.                   |

### Slots

| Slot      | Description    |
| --------- | -------------- |
| `default` | Panel content. |

## Examples

- `BasicDemo.en-US.vue`: Basic usage
- `FeaturesDemo.en-US.vue`: Width and accessibility
- `PositionsDemo.en-US.vue`: Placements
