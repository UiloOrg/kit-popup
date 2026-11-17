<script setup lang="ts">
import { UPopup } from '@uilo/kit-popup';
</script>

<template>
  <UPopup
    inline
    open
    size="sm"
    :trap-focus="false"
    :lock-scroll="false"
    panel-class="gallery-popup"
  >
    <div class="gallery-popup__body">
      <strong>弹层基元</strong>
      <span>遮罩 · 位置 · 过渡 · 焦点</span>
    </div>
  </UPopup>
</template>

<style scoped>
.gallery-popup__body {
  display: flex;
  flex-direction: column;
  gap: var(--uilo-space-1);
  padding: var(--uilo-space-3);
  font-size: var(--uilo-font-size-12);
  color: var(--uilo-color-text-secondary);
}

.gallery-popup__body strong {
  color: var(--uilo-color-text-primary);
  font-size: var(--uilo-font-size-13);
}
</style>
