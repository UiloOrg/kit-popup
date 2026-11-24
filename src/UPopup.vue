<script setup lang="ts">
import { useComponentSize } from '@uilo/kit-config';
import { resolveOverlayContainer, useScrollLock, useZIndex } from '@uilo/kit-overlay';
import { computed, nextTick, onBeforeUnmount, ref, watch } from 'vue';

import UPopupMask from './UPopupMask.vue';

import type { Emits, Props, Slots } from './popup.types';

const props = withDefaults(defineProps<Props>(), {
  position: 'center',
  mask: true,
  closeOnBackdrop: true,
  closeOnEscape: true,
  lockScroll: true,
  trapFocus: true,
  inline: false,
  role: 'dialog',
  ariaLive: 'off',
});
const emit = defineEmits<Emits>();
const size = useComponentSize(props, ['sm', 'md', 'lg', 'auto']);
defineSlots<Slots>();

const FOCUSABLE =
  'a[href], button:not([disabled]), textarea:not([disabled]), input:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])';

const resolvedPanelStyle = computed(() => {
  const style: Record<string, string | number> = { ...(props.panelStyle ?? {}) };
  if (props.width !== undefined) {
    style.width = typeof props.width === 'number' ? `${props.width}px` : props.width;
  }
  return Object.keys(style).length > 0 ? style : undefined;
});
const panelAttrs = computed<Record<string, string>>(() => {
  const attrs: Record<string, string> = {};
  if (props.role) attrs.role = props.role;
  if (props.trapFocus && props.role === 'dialog') attrs['aria-modal'] = 'true';
  if (props.labelledby) attrs['aria-labelledby'] = props.labelledby;
  if (props.label) attrs['aria-label'] = props.label;
  if (props.ariaLive) attrs['aria-live'] = props.ariaLive;
  return attrs;
});
const targetVersion = ref(0);
const to = computed(() => {
  void targetVersion.value;
  return resolveOverlayContainer('popup', props.appendTo);
});
const popupRoot = ref<HTMLElement | null>(null);
const active = ref(Boolean(props.open || props.inline));
const managedZIndex = useZIndex(
  'modal',
  computed(() => !props.inline && (props.zIndex === undefined ? active.value : false)),
);
const resolvedZIndex = computed(() => props.zIndex ?? managedZIndex.value);
const panel = ref<HTMLElement | null>(null);
let restoreTarget: HTMLElement | null = null;
let closing = false;
let closedEmitted = false;
let closedTimer: ReturnType<typeof setTimeout> | null = null;

useScrollLock(computed(() => props.open && props.lockScroll && !props.inline));

const emitClosed = (): void => {
  if (closedEmitted) return;
  closedEmitted = true;
  active.value = false;
  if (closedTimer) clearTimeout(closedTimer);
  closedTimer = null;
  emit('closed');
};

const transitionDuration = (element: HTMLElement | null): number => {
  if (!element) return 0;
  const raw = getComputedStyle(element).transitionDuration || '0s';
  return Math.max(
    ...raw.split(',').map((value) => {
      const trimmed = value.trim();
      const amount = Number.parseFloat(trimmed) || 0;
      return trimmed.endsWith('ms') ? amount : amount * 1000;
    }),
  );
};

const requestClose = async (): Promise<void> => {
  if (closing) return;
  closing = true;
  try {
    const allowed = props.beforeClose ? await props.beforeClose() : true;
    if (allowed === false) return;
    emit('update:open', false);
    emit('close');
  } finally {
    closing = false;
  }
};

const focusables = (): HTMLElement[] => {
  const root = panel.value;
  if (!root) return [];
  return [...root.querySelectorAll<HTMLElement>(FOCUSABLE)];
};

const onTab = (event: KeyboardEvent): void => {
  const items = focusables();
  const root = panel.value;
  if (!root) return;
  if (!items.length) {
    event.preventDefault();
    root.focus();
    return;
  }
  const [first] = items;
  const last = items.at(-1);
  if (!first || !last) return;
  const current = document.activeElement;
  if (event.shiftKey && (current === first || current === root)) {
    event.preventDefault();
    last.focus();
  } else if (!event.shiftKey && current === last) {
    event.preventDefault();
    first.focus();
  }
};

const onKeydown = (event: KeyboardEvent): void => {
  if (event.key === 'Escape' && props.closeOnEscape) {
    event.stopPropagation();
    void requestClose();
    return;
  }
  if (event.key === 'Tab' && props.trapFocus) onTab(event);
};

const onBackdrop = (): void => {
  if (props.closeOnBackdrop) void requestClose();
};

watch(
  () => props.open,
  async (open) => {
    if (open) {
      targetVersion.value += 1;
      active.value = true;
      closedEmitted = false;
      if (closedTimer) clearTimeout(closedTimer);
      closedTimer = null;
    }
    if (props.inline || typeof document === 'undefined') return;
    if (open) {
      restoreTarget = document.activeElement as HTMLElement | null;
      document.addEventListener('keydown', onKeydown);
      await nextTick();
      (focusables()[0] ?? panel.value)?.focus();
    } else {
      document.removeEventListener('keydown', onKeydown);
      restoreTarget?.focus?.();
      restoreTarget = null;
      await nextTick();
      const duration = transitionDuration(panel.value);
      if (duration <= 0) emitClosed();
      else closedTimer = setTimeout(emitClosed, duration + 50);
    }
  },
  { immediate: true },
);

onBeforeUnmount(() => {
  document.removeEventListener('keydown', onKeydown);
  if (closedTimer) clearTimeout(closedTimer);
});

defineExpose({ root: popupRoot, panel, requestClose });
</script>

<template>
  <Teleport :to="to" :disabled="inline === true">
    <div
      v-if="open || inline || active"
      ref="popupRoot"
      class="u-popup"
      :class="[`u-popup--${position}`, { 'is-inline': inline }]"
      :style="inline || resolvedZIndex === undefined ? undefined : { zIndex: resolvedZIndex }"
    >
      <UPopupMask v-if="mask && !inline" :open="open" @click="onBackdrop" />
      <Transition
        :name="`u-popup-${position}`"
        @after-enter="emit('opened')"
        @after-leave="emitClosed"
      >
        <div
          v-if="open || inline"
          ref="panel"
          class="u-popup__panel"
          :class="[`u-popup__panel--${size}`, panelClass]"
          :style="resolvedPanelStyle"
          v-bind="panelAttrs"
          tabindex="-1"
        >
          <slot />
        </div>
      </Transition>
    </div>
  </Teleport>
</template>

<style scoped>
.u-popup {
  position: fixed;
  z-index: var(--uilo-z-modal, 3000);
  inset: 0;
  display: flex;
  padding: var(--uilo-space-4);
}

.u-popup__panel {
  position: relative;
  z-index: 1;
  display: flex;
  flex-direction: column;
  max-height: calc(100vh - var(--uilo-space-8));
  overflow: auto;
  border: 1px solid var(--uilo-color-border-default);
  border-radius: var(--uilo-radius-lg);
  background: var(--uilo-color-bg-surface);
  box-shadow: var(--uilo-shadow-lg);
  color: var(--uilo-color-text-primary);
  font-family: var(--uilo-font-sans);
  outline: none;
}

.u-popup--center {
  align-items: center;
  justify-content: center;
}

.u-popup--top {
  align-items: flex-start;
  justify-content: center;
}

.u-popup--bottom {
  align-items: flex-end;
  justify-content: center;
}

.u-popup--left {
  align-items: stretch;
  justify-content: flex-start;
  padding: 0;
}

.u-popup--right {
  align-items: stretch;
  justify-content: flex-end;
  padding: 0;
}

.u-popup--top .u-popup__panel,
.u-popup--bottom .u-popup__panel {
  width: 100%;
}

.u-popup--left .u-popup__panel,
.u-popup--right .u-popup__panel {
  height: 100%;
  max-height: none;
  border-radius: 0;
}

.u-popup__panel--sm {
  width: min(360px, 100%);
}

.u-popup__panel--md {
  width: min(480px, 100%);
}

.u-popup__panel--lg {
  width: min(640px, 100%);
}

.u-popup__panel--auto {
  width: auto;
}

.u-popup--top .u-popup__panel--auto,
.u-popup--bottom .u-popup__panel--auto {
  width: auto;
}

.u-popup.is-inline {
  position: static;
  z-index: auto;
  padding: 0;
}

.u-popup.is-inline .u-popup__panel {
  z-index: auto;
  width: 100%;
  max-height: none;
  border-radius: var(--uilo-radius-md);
  box-shadow: none;
}

.u-popup-center-enter-active,
.u-popup-center-leave-active,
.u-popup-top-enter-active,
.u-popup-top-leave-active,
.u-popup-bottom-enter-active,
.u-popup-bottom-leave-active,
.u-popup-left-enter-active,
.u-popup-left-leave-active,
.u-popup-right-enter-active,
.u-popup-right-leave-active {
  transition:
    opacity var(--uilo-duration-fast) var(--uilo-ease-out),
    transform var(--uilo-duration-fast) var(--uilo-ease-out);
}

.u-popup-center-enter-from,
.u-popup-center-leave-to {
  opacity: 0;
  transform: scale(0.96);
}

.u-popup-top-enter-from,
.u-popup-top-leave-to {
  opacity: 0;
  transform: translateY(-12px);
}

.u-popup-bottom-enter-from,
.u-popup-bottom-leave-to {
  opacity: 0;
  transform: translateY(12px);
}

.u-popup-left-enter-from,
.u-popup-left-leave-to {
  opacity: 0;
  transform: translateX(-100%);
}

.u-popup-right-enter-from,
.u-popup-right-leave-to {
  opacity: 0;
  transform: translateX(100%);
}

@media (prefers-reduced-motion: reduce) {
  .u-popup-center-enter-active,
  .u-popup-center-leave-active,
  .u-popup-top-enter-active,
  .u-popup-top-leave-active,
  .u-popup-bottom-enter-active,
  .u-popup-bottom-leave-active,
  .u-popup-left-enter-active,
  .u-popup-left-leave-active,
  .u-popup-right-enter-active,
  .u-popup-right-leave-active {
    transition: none;
  }
}
</style>
