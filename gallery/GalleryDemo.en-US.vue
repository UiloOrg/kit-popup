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
      <strong>Popup primitive</strong>
      <span>mask · placement · transition · focus</span>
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
