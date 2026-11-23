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
      <h3 class="demo-item__title">基础弹层</h3>
      <UButton variant="primary" @click="open = true">打开浮层</UButton>
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">小尺寸</h3>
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
        <h2 id="popup-features-title">浮层标题</h2>
        <p>自定义宽度、角色与无障碍属性。</p>
        <UButton size="sm" @click="open = false">关闭</UButton>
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
