<script lang="ts">
import type { OverlayTarget } from '@uilo/kit-overlay';

/**
 * 弹层位置。
 * @en Popup placement.
 */
export type PopupPosition = 'center' | 'top' | 'bottom' | 'left' | 'right';

/**
 * 弹层面板尺寸。
 * @en Popup panel size.
 */
export type PopupSize = 'sm' | 'md' | 'lg' | 'auto';

/** 弹层基元属性。 */
export interface Props {
  /** 是否打开。 */
  open: boolean;
  /** 挂载位置；默认使用全局 overlay 容器。 */
  appendTo?: OverlayTarget | undefined;
  /**
   * 面板位置。
   * @default 'center'
   */
  position?: PopupPosition | undefined;
  /**
   * 面板尺寸；`auto` 由内容决定，未传入时跟随全局配置，未配置回退 md。
   * @default 'md'
   */
  size?: PopupSize | undefined;
  /** 面板宽度，覆盖尺寸预设；数字按像素处理。 */
  width?: string | number | undefined;
  /** 面板高度，用于上下方向的面板；数字按像素处理。 */
  height?: string | number | undefined;
  /**
   * 是否渲染遮罩。
   * @default true
   */
  mask?: boolean | undefined;
  /**
   * 点击遮罩关闭。
   * @default true
   */
  closeOnBackdrop?: boolean | undefined;
  /**
   * 按 Esc 关闭。
   * @default true
   */
  closeOnEscape?: boolean | undefined;
  /**
   * 打开时锁定页面滚动。
   * @default true
   */
  lockScroll?: boolean | undefined;
  /**
   * 焦点限制在面板内，关闭后恢复原焦点。
   * @default true
   */
  trapFocus?: boolean | undefined;
  /**
   * 打开时的初始焦点：`first` 聚焦第一个可聚焦元素，`panel` 聚焦面板容器。
   * @default 'first'
   */
  initialFocus?: 'first' | 'panel' | undefined;
  /**
   * 关闭前拦截；返回 false 阻止关闭。
   */
  beforeClose?: (() => boolean | Promise<boolean>) | undefined;
  /**
   * 内联渲染在文档流中，用于文档或嵌入式预览。
   * @default false
   */
  inline?: boolean | undefined;
  /** 面板可访问名称。 */
  label?: string | undefined;
  /** 由标题元素 id 指定可访问名称。 */
  labelledby?: string | undefined;
  /** 由说明元素 id 指定可访问描述。 */
  describedby?: string | undefined;
  /**
   * 是否原子播报实时区域内容。
   * @default false
   * @en Whether to announce the live region atomically.
   */
  ariaAtomic?: boolean | undefined;
  /**
   * 面板语义。
   * @default 'dialog'
   */
  role?: 'dialog' | 'alertdialog' | 'status' | 'presentation' | undefined;
  /**
   * 实时区域类型。
   * @default 'off'
   */
  ariaLive?: 'off' | 'polite' | 'assertive' | undefined;
  /**
   * 贴边显示：移除根层内边距与面板圆角，用于抽屉等贴边浮层。
   * @default false
   */
  flush?: boolean | undefined;
  /** 面板附加类名。 */
  panelClass?: string | undefined;
  /** 面板附加内联样式。 */
  panelStyle?: Record<string, string | number> | undefined;
  /** 根层 z-index；默认使用 `--uilo-z-modal`。
   * @en Root z-index; defaults to `--uilo-z-modal`. */
  zIndex?: number | string | undefined;
}

/**
 * 弹层事件。
 * @en Popup events.
 */
export interface Emits {
  /** 请求切换打开状态。 */
  'update:open': [open: boolean];
  /** 请求关闭（动画开始前）。 */
  close: [];
  /** 入场动画结束。 */
  opened: [];
  /** 离场动画结束。 */
  closed: [];
}

/** 弹层插槽。 */
export interface Slots {
  /** 面板内容。 */
  default: () => unknown;
}

/** 弹层暴露。 */
export interface Expose {
  /** 弹层根元素。 */
  root: HTMLElement | null;
  /** 面板元素。 */
  panel: HTMLElement | null;
  /** 请求关闭。 */
  requestClose: () => void;
}
</script>

<script setup lang="ts">
import { useComponentSize, useComponentProps } from '@uilo/kit-config';
import { useOverlayContainer, useScrollLock, useZIndex } from '@uilo/kit-overlay';
import { px } from '@uilo/kit-unit';
import { computed, nextTick, onBeforeUnmount, ref, watch } from 'vue';

import UPopupMask from './UPopupMask.vue';

const rawProps = withDefaults(defineProps<Props>(), {
  position: 'center',
  mask: true,
  closeOnBackdrop: true,
  closeOnEscape: true,
  lockScroll: true,
  trapFocus: true,
  initialFocus: 'first',
  flush: false,
  inline: false,
  role: 'dialog',
  ariaLive: 'off',
});
const emit = defineEmits<Emits>();
const props = useComponentProps('UPopup', rawProps);
const resolvedSize = useComponentSize(props, ['sm', 'md', 'lg', 'auto'], 'UPopup');
defineSlots<Slots>();

const FOCUSABLE =
  'a[href], button:not([disabled]), textarea:not([disabled]), input:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])';

const resolvedPanelStyle = computed(() => {
  const style: Record<string, string | number> = { ...(props.panelStyle ?? {}) };
  if (props.width !== undefined) {
    style.width = typeof props.width === 'number' ? px(props.width) : props.width;
  }
  if (props.height !== undefined) {
    style.height = typeof props.height === 'number' ? px(props.height) : props.height;
  }
  return Object.keys(style).length > 0 ? style : undefined;
});
const panelAttrs = computed<Record<string, string>>(() => {
  const attrs: Record<string, string> = {};
  if (props.role) attrs.role = props.role;
  if (props.trapFocus && props.role === 'dialog') attrs['aria-modal'] = 'true';
  if (props.labelledby) attrs['aria-labelledby'] = props.labelledby;
  if (props.describedby) attrs['aria-describedby'] = props.describedby;
  if (props.label) attrs['aria-label'] = props.label;
  if (props.ariaLive) attrs['aria-live'] = props.ariaLive;
  if (props.ariaAtomic) attrs['aria-atomic'] = 'true';
  return attrs;
});
const targetVersion = ref(0);
const to = useOverlayContainer('popup', () => props.appendTo);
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

const focusOnOpen = (): void => {
  if (props.initialFocus === 'panel') panel.value?.focus();
  else (focusables()[0] ?? panel.value)?.focus();
  if (panel.value?.contains(document.activeElement)) return;
  if (typeof requestAnimationFrame !== 'function') return;
  requestAnimationFrame(() => {
    if (!props.open || props.inline || !panel.value?.isConnected) return;
    if (panel.value.contains(document.activeElement)) return;
    if (props.initialFocus === 'panel') panel.value.focus();
    else (focusables()[0] ?? panel.value).focus();
  });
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
      focusOnOpen();
    } else {
      document.removeEventListener('keydown', onKeydown);
      restoreTarget?.focus?.();
      restoreTarget = null;
      const duration = transitionDuration(panel.value);
      await nextTick();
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
      :class="[`u-popup--${position}`, { 'is-inline': inline, 'is-flush': flush }]"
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
          :class="[`u-popup__panel--${resolvedSize}`, panelClass]"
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
  z-index: var(--uilo-z-modal);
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
  max-height: calc(100dvh - var(--uilo-space-8));
  overflow: auto;
  border: var(--uilo-border-width-hairline) solid var(--uilo-color-border-default);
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
  width: min(var(--uilo-popup-width-sm, var(--uilo-size-360)), 100%);
}

.u-popup__panel--md {
  width: min(var(--uilo-popup-width-md, var(--uilo-size-480)), 100%);
}

.u-popup__panel--lg {
  width: min(var(--uilo-popup-width-lg, var(--uilo-size-640)), 100%);
}

.u-popup__panel--auto {
  width: auto;
}

.u-popup--top .u-popup__panel--auto,
.u-popup--bottom .u-popup__panel--auto {
  width: auto;
}

.u-popup.is-flush {
  padding: 0;
}

.u-popup.is-flush .u-popup__panel {
  border-radius: 0;
}

.u-popup.is-inline {
  position: static;
  z-index: auto;
  padding: 0;
}

.u-popup.is-inline .u-popup__panel {
  z-index: auto;
  width: 100%;
  max-width: 100%;
  box-sizing: border-box;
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
  transform: translateY(calc(var(--uilo-space-3) * -1));
}

.u-popup-bottom-enter-from,
.u-popup-bottom-leave-to {
  opacity: 0;
  transform: translateY(var(--uilo-space-3));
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

/* 手机触屏：居中弹窗改为底部抽屉，避免小屏缩小居中 */
@media (pointer: coarse) and (width < 640px) {
  .u-popup--center {
    align-items: flex-end;
    padding: 0 0 var(--uilo-safe-area-bottom);
  }

  .u-popup--center .u-popup__panel {
    width: 100%;
    max-width: 100%;
    max-height: min(90vh, 90dvh);
    border-radius: var(--uilo-radius-xl) var(--uilo-radius-xl) 0 0;
    overscroll-behavior: contain;
  }

  .u-popup--top,
  .u-popup--bottom {
    padding: 0;
    padding-bottom: var(--uilo-safe-area-bottom);
  }

  .u-popup--top .u-popup__panel,
  .u-popup--bottom .u-popup__panel {
    max-height: min(90vh, 90dvh);
    overscroll-behavior: contain;
  }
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
