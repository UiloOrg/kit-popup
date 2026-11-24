import type { OverlayTarget } from '@uilo/kit-overlay';

/** 弹层位置。 */
export type PopupPosition = 'center' | 'top' | 'bottom' | 'left' | 'right';

/** 弹层面板尺寸。 */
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
  /** 面板附加类名。 */
  panelClass?: string | undefined;
  /** 面板附加内联样式。 */
  panelStyle?: Record<string, string | number> | undefined;
  /** 根层 z-index；默认使用 `--uilo-z-modal`。
   * @en Root z-index; defaults to `--uilo-z-modal`. */
  zIndex?: number | string | undefined;
}

/** 弹层事件。 */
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
