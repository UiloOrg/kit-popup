<script setup lang="ts">
import { UButton } from '@uilo/kit-button';
import { ref } from 'vue';

import { UPopup } from '@uilo/kit-popup';

const first = ref(false);
const second = ref(false);
</script>

<template>
  <UButton @click="first = true">打开第一层</UButton>
  <UPopup v-model:open="first" position="center" size="sm" label="第一层弹窗">
    <div class="stack-body">
      <h3 class="stack-title">第一层弹窗</h3>
      <p class="stack-text">打开第二层后，它的遮罩应覆盖当前面板。</p>
      <div class="stack-actions">
        <UButton size="sm" variant="primary" @click="second = true">打开第二层</UButton>
        <UButton size="sm" @click="first = false">关闭</UButton>
      </div>
    </div>
  </UPopup>
  <UPopup v-model:open="second" position="center" size="sm" label="第二层弹窗">
    <div class="stack-body">
      <h3 class="stack-title">第二层弹窗</h3>
      <p class="stack-text">当前遮罩只覆盖第一层，关闭后回到第一层。</p>
      <div class="stack-actions">
        <UButton size="sm" variant="primary" @click="second = false">关闭第二层</UButton>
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
