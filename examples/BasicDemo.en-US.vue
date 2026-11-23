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
