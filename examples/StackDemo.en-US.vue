<script setup lang="ts">
import { UButton } from '@uilo/kit-button';
import { ref } from 'vue';

import { UPopup } from '@uilo/kit-popup';

const first = ref(false);
const second = ref(false);
</script>

<template>
  <UButton @click="first = true">Open first layer</UButton>
  <UPopup v-model:open="first" position="center" size="sm" label="First dialog">
    <div class="stack-body">
      <h3 class="stack-title">First dialog</h3>
      <p class="stack-text">Opening the second layer should cover this panel with its mask.</p>
      <div class="stack-actions">
        <UButton size="sm" variant="primary" @click="second = true">Open second layer</UButton>
        <UButton size="sm" @click="first = false">Close</UButton>
      </div>
    </div>
  </UPopup>
  <UPopup v-model:open="second" position="center" size="sm" label="Second dialog">
    <div class="stack-body">
      <h3 class="stack-title">Second dialog</h3>
      <p class="stack-text">Its mask covers the first layer; closing returns to it.</p>
      <div class="stack-actions">
        <UButton size="sm" variant="primary" @click="second = false">Close second layer</UButton>
      </div>
    </div>
  </UPopup>
</template>

<style scoped>
.stack-body {
  display: flex;
  flex-direction: column;
  gap: var(--uilo-space-3);
  padding: var(--uilo-space-4);
}

.stack-title {
  margin: 0;
  font-size: var(--uilo-font-size-16);
}

.stack-text {
  margin: 0;
  color: var(--uilo-color-text-secondary);
  font-size: var(--uilo-font-size-13);
}

.stack-actions {
  display: flex;
  flex-wrap: wrap;
  gap: var(--uilo-space-2);
}
</style>
