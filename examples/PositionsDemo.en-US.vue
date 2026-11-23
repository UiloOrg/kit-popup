<script setup lang="ts">
import { UButton } from '@uilo/kit-button';
import { ref } from 'vue';

import { UPopup, type PopupPosition } from '@uilo/kit-popup';

const positions: { value: PopupPosition; label: string }[] = [
  { value: 'center', label: 'Center' },
  { value: 'top', label: 'Top' },
  { value: 'bottom', label: 'Bottom' },
  { value: 'left', label: 'Left' },
  { value: 'right', label: 'Right' },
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
    <h3 class="demo-item__title">Positions</h3>
    <p class="demo-item__desc">Pick a position to open the popup and verify each placement.</p>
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
      label="Position example"
      @update:open="open = $event"
    >
      <div class="popup-body">
        <strong>Current: {{ position }}</strong>
        <UButton size="sm" @click="open = false">Close</UButton>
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
