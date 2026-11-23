<script setup lang="ts">
import { UButton } from '@uilo/kit-button';
import { ref } from 'vue';

import { UPopup } from '@uilo/kit-popup';

const open = ref(false);
</script>

<template>
  <UButton @click="open = true">打开弹层</UButton>
  <UPopup :open="open" label="示例弹层" @update:open="open = $event">
    <div class="popup-body">
      <h3 class="popup-title">弹层标题</h3>
      <p class="popup-text">遮罩、Esc、焦点与滚动锁由弹层基元统一处理。</p>
      <div class="popup-actions">
        <UButton size="sm" @click="open = false">关闭</UButton>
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
