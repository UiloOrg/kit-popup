<script setup lang="ts">
import { useComponentProps } from '@uilo/kit-config';
const rawProps = withDefaults(defineProps<{ open?: boolean }>(), { open: false });
const emit = defineEmits<{ click: [event: MouseEvent] }>();
const props = useComponentProps('UPopupMask', rawProps);
</script>

<template>
  <Transition name="u-mask">
    <div v-if="props.open" class="u-mask" aria-hidden="true" @click="emit('click', $event)" />
  </Transition>
</template>

<style scoped>
.u-mask {
  position: fixed;
  z-index: 0;
  inset: 0;
  background: var(--uilo-color-bg-overlay);
}

.u-mask-enter-active,
.u-mask-leave-active {
  transition: opacity var(--uilo-duration-fast) var(--uilo-ease-out);
}

.u-mask-enter-from,
.u-mask-leave-to {
  opacity: 0;
}

@media (prefers-reduced-motion: reduce) {
  .u-mask-enter-active,
  .u-mask-leave-active {
    transition: none;
  }
}
</style>
