<script setup lang="ts">
import { UButton } from '@uilo/kit-button';
import { ref } from 'vue';

import { UPopup } from '@uilo/kit-popup';

const open = ref(false);
const beforeClose = (): boolean => true;
</script>

<template>
  <div class="popup-features">
    <section class="demo-item">
      <h3 class="demo-item__title">Basic popup</h3>
      <UButton variant="primary" @click="open = true">Open popup</UButton>
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">Small size</h3>
      <UPopup
        v-model:open="open"
        append-to="body"
        position="center"
        z-index="var(--uilo-z-modal)"
        :panel-style="{ borderRadius: 'var(--uilo-radius-lg)' }"
        width="360px"
        role="dialog"
        aria-live="polite"
        labelledby="popup-features-title"
        :close-on-backdrop="false"
        :lock-scroll="true"
        :mask="true"
        panel-class="popup-panel"
        :trap-focus="true"
        :close-on-escape="true"
        :before-close="beforeClose"
      >
        <h2 id="popup-features-title">Popup title</h2>
        <p>Custom width, role and accessibility attributes.</p>
        <UButton size="sm" @click="open = false">Close</UButton>
      </UPopup>
    </section>
  </div>
</template>

<style scoped>
.demo-item {
  display: grid;
  justify-items: start;
  flex: 1 1 100%;
  gap: var(--uilo-space-2);
  min-width: 0;
}

.demo-item__title {
  margin: 0;
  color: var(--uilo-color-text-secondary);
  font-size: var(--uilo-font-size-13);
  font-weight: var(--uilo-font-weight-medium);
}
</style>
