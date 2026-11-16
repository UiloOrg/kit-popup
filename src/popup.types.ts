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
  appendTo?: OverlayTarget;
  /**
   * 面板位置。
   * @default 'center'
   */
  position?: PopupPosition;
  /**
   * 面板尺寸；`auto` 由内容决定。
   * @default 'md'
   */
  size?: PopupSize;
  /**
   * 是否渲染遮罩。
   * @default true
   */
  mask?: boolean;
  /**
   * 点击遮罩关闭。
   * @default true
   */
  closeOnBackdrop?: boolean;
  /**
   * 按 Esc 关闭。
   * @default true
   */
  closeOnEscape?: boolean;
  /**
   * 打开时锁定页面滚动。
   * @default true
   */
  lockScroll?: boolean;
  /**
   * 焦点限制在面板内，关闭后恢复原焦点。
   * @default true
   */
  trapFocus?: boolean;
  /**
   * 关闭前拦截；返回 false 阻止关闭。
   */
  beforeClose?: () => boolean | Promise<boolean>;
  /**
   * 内联渲染在文档流中，用于文档或嵌入式预览。
   * @default false
   */
  inline?: boolean;
  /** 面板可访问名称。 */
  label?: string;
  /** 由标题元素 id 指定可访问名称。 */
  labelledby?: string;
  /**
   * 面板语义。
   * @default 'dialog'
   */
  role?: 'dialog' | 'alertdialog' | 'status' | 'presentation';
  /**
   * 实时区域类型。
   * @default 'off'
   */
  ariaLive?: 'off' | 'polite' | 'assertive';
  /** 面板附加类名。 */
  panelClass?: string;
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
