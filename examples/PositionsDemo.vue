<script setup lang="ts">
import { UButton } from '@uilo/kit-button';
import { ref } from 'vue';

import { UPopup, type PopupPosition } from '@uilo/kit-popup';

const positions: { value: PopupPosition; label: string }[] = [
  { value: 'center', label: '居中' },
  { value: 'top', label: '顶部' },
  { value: 'bottom', label: '底部' },
  { value: 'left', label: '左侧' },
  { value: 'right', label: '右侧' },
];
const position = ref<PopupPosition>('center');
const open = ref(false);

const show = (value: PopupPosition): void => {
  position.value = value;
  open.value = true;
};
</script>

<template>
  <section class="demo-item">
    <h3 class="demo-item__title">弹出位置</h3>
    <p class="demo-item__desc">选择位置后打开弹窗，验证居中与四向定位。</p>
    <div class="example-row">
      <UButton
        v-for="item in positions"
        :key="item.value"
        size="sm"
        variant="secondary"
        @click="show(item.value)"
      >
        {{ item.label }}
      </UButton>
    </div>
    <UPopup
      :open="open"
      :position="position"
      size="sm"
      label="位置示例"
      @update:open="open = $event"
    >
      <div class="popup-body">
        <strong>当前位置：{{ position }}</strong>
        <UButton size="sm" @click="open = false">关闭</UButton>
      </div>
    </UPopup>
  </section>
</template>

<style scoped>
.example-row {
  display: flex;
  flex-wrap: wrap;
  gap: var(--uilo-space-2);
}

.popup-body {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--uilo-space-4);
  padding: var(--uilo-space-4);
  font-size: var(--uilo-font-size-13);
}

.demo-item {
  display: grid;
  justify-items: start;
  gap: var(--uilo-space-2);
}

.demo-item__title {
  margin: 0;
  color: var(--uilo-color-text-secondary);
  font-size: var(--uilo-font-size-13);
  font-weight: var(--uilo-font-weight-medium);
}

.demo-item__desc {
  margin: 0;
  color: var(--uilo-color-text-muted);
  font-size: var(--uilo-font-size-12);
}
</style>
