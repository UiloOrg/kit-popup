import { UiloConfigProvider } from '@uilo/kit-config';
import { mount } from '@vue/test-utils';
import { h, nextTick } from 'vue';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

import { UPopup } from '../src';

const targets: HTMLElement[] = [];
const wrappers: ReturnType<typeof mount>[] = [];

const mountPopup = (props: Record<string, unknown> = {}) => {
  const target = document.createElement('div');
  document.body.appendChild(target);
  targets.push(target);
  const wrapper = mount(UPopup, {
    props: { open: true, appendTo: target, label: '示例弹层', ...props },
    slots: { default: () => h('button', { class: 'inside' }, '内容') },
    attachTo: document.body,
  });
  wrappers.push(wrapper);
  return wrapper;
};

const flush = () => new Promise((resolve) => setTimeout(resolve, 0));

beforeEach(() => {
  document.body.tabIndex = -1;
  document.body.focus();
});

afterEach(() => {
  document.body.removeAttribute('tabindex');
  wrappers.splice(0).forEach((wrapper) => wrapper.unmount());
  targets.splice(0).forEach((target) => target.remove());
  document.body.innerHTML = '';
  document.body.style.overflow = '';
});

describe('UPopup', () => {
  it('渲染遮罩、面板与可访问语义', async () => {
    mountPopup();
    await nextTick();
    const panel = document.querySelector('.u-popup__panel');
    expect(panel?.getAttribute('role')).toBe('dialog');
    expect(panel?.getAttribute('aria-label')).toBe('示例弹层');
    expect(document.querySelector('.u-mask')).not.toBeNull();
  });

  it('透传 aria-describedby 与 aria-atomic', async () => {
    mountPopup({ describedby: 'popup-desc', ariaAtomic: true, ariaLive: 'polite' });
    await nextTick();
    const panel = document.querySelector('.u-popup__panel');
    expect(panel?.getAttribute('aria-describedby')).toBe('popup-desc');
    expect(panel?.getAttribute('aria-atomic')).toBe('true');
    expect(panel?.getAttribute('aria-live')).toBe('polite');
  });

  it('遮罩与面板为兄弟节点，遮罩不参与面板位移', async () => {
    mountPopup();
    await nextTick();
    const mask = document.querySelector('.u-mask');
    const panel = document.querySelector('.u-popup__panel');
    expect(mask?.parentElement).not.toBe(panel?.parentElement);
    expect(mask?.parentElement?.getAttribute('name')).toBe('u-mask');
    expect(panel?.parentElement?.getAttribute('name')).toBe('u-popup-center');
  });

  it('多个弹层按实例递增层级，后开实例整体覆盖前一个', async () => {
    const wrapper = mount(
      { render: () => [h(UPopup, { open: true }), h(UPopup, { open: true })] },
      { global: { stubs: { teleport: true } } },
    );
    await nextTick();
    const roots = wrapper.findAll('.u-popup');
    expect(Number(roots[0]?.element.style.zIndex)).toBeGreaterThanOrEqual(3000);
    expect(Number(roots[1]?.element.style.zIndex)).toBeGreaterThan(
      Number(roots[0]?.element.style.zIndex),
    );
    expect(roots[1]?.find('.u-mask').exists()).toBe(true);
    wrapper.unmount();
  });

  it('点击遮罩请求关闭', async () => {
    const wrapper = mountPopup();
    await nextTick();
    (document.querySelector('.u-mask') as HTMLElement).click();
    await flush();
    expect(wrapper.emitted('update:open')?.[0]).toEqual([false]);
    expect(wrapper.emitted('close')).toHaveLength(1);
  });

  it('Esc 请求关闭', async () => {
    const wrapper = mountPopup();
    await nextTick();
    document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape' }));
    await flush();
    expect(wrapper.emitted('update:open')?.[0]).toEqual([false]);
  });

  it('beforeClose 返回 false 时阻止关闭', async () => {
    const wrapper = mountPopup({ beforeClose: () => false });
    await nextTick();
    (document.querySelector('.u-mask') as HTMLElement).click();
    await flush();
    expect(wrapper.emitted('update:open')).toBeUndefined();
  });

  it('打开时锁定页面滚动，关闭后恢复', async () => {
    const wrapper = mountPopup();
    await nextTick();
    expect(document.body.style.overflow).toBe('hidden');
    await wrapper.setProps({ open: false });
    expect(document.body.style.overflow).toBe('');
  });

  it('打开后把焦点移入面板', async () => {
    mountPopup();
    await vi.waitFor(
      () => expect(document.activeElement?.classList.contains('inside')).toBe(true),
      { timeout: 3000 },
    );
  });

  it('inline 模式不渲染遮罩、不锁定滚动，也不参与页面层级', async () => {
    const wrapper = mountPopup({ inline: true, open: false, mask: true, lockScroll: true });
    await nextTick();
    expect(document.querySelector('.u-mask')).toBeNull();
    expect(document.body.style.overflow).toBe('');
    expect(wrapper.find('.u-popup').attributes('style') ?? '').not.toContain('z-index');
  });

  it('面板支持数字与字符串宽高', async () => {
    mountPopup({ width: 320, height: 240 });
    await nextTick();
    const numeric = targets.at(-1)?.querySelector('.u-popup__panel') as HTMLElement;
    expect(numeric.style.width).toBe('calc(320 * var(--uilo-unit))');
    expect(numeric.style.height).toBe('calc(240 * var(--uilo-unit))');

    mountPopup({ width: '50%', height: '40vh' });
    await nextTick();
    const stringPanel = targets.at(-1)?.querySelector('.u-popup__panel') as HTMLElement;
    expect(stringPanel.style.width).toBe('50%');
    expect(stringPanel.style.height).toBe('40vh');
  });

  it('Tab 焦点陷阱在首尾元素间循环', async () => {
    const target = document.createElement('div');
    document.body.appendChild(target);
    targets.push(target);
    const wrapper = mount(UPopup, {
      props: { open: true, appendTo: target, label: '示例弹层' },
      slots: {
        default: () => [
          h('button', { class: 'first' }, '一'),
          h('button', { class: 'last' }, '二'),
        ],
      },
      attachTo: document.body,
    });
    wrappers.push(wrapper);
    await vi.waitFor(() => expect(document.activeElement?.classList.contains('first')).toBe(true), {
      timeout: 3000,
    });
    const panel = target.querySelector('.u-popup__panel') as HTMLElement;
    const first = panel.querySelector('.first') as HTMLButtonElement;
    const last = panel.querySelector('.last') as HTMLButtonElement;

    last.focus();
    const forward = new KeyboardEvent('keydown', {
      key: 'Tab',
      bubbles: true,
      cancelable: true,
    });
    document.dispatchEvent(forward);
    expect(forward.defaultPrevented).toBe(true);
    expect(document.activeElement).toBe(first);

    first.focus();
    const backward = new KeyboardEvent('keydown', {
      key: 'Tab',
      shiftKey: true,
      bubbles: true,
      cancelable: true,
    });
    document.dispatchEvent(backward);
    expect(backward.defaultPrevented).toBe(true);
    expect(document.activeElement).toBe(last);
  });

  it('没有可聚焦元素时 Tab 焦点停留在面板', async () => {
    const target = document.createElement('div');
    document.body.appendChild(target);
    targets.push(target);
    const wrapper = mount(UPopup, {
      props: { open: true, appendTo: target, label: '示例弹层' },
      slots: { default: () => '内容' },
      attachTo: document.body,
    });
    wrappers.push(wrapper);
    await vi.waitFor(
      () => expect(document.activeElement?.classList.contains('u-popup__panel')).toBe(true),
      { timeout: 3000 },
    );
    const panel = target.querySelector('.u-popup__panel') as HTMLElement;
    const event = new KeyboardEvent('keydown', {
      key: 'Tab',
      bubbles: true,
      cancelable: true,
    });
    document.dispatchEvent(event);
    expect(event.defaultPrevented).toBe(true);
    expect(document.activeElement).toBe(panel);
  });
});

describe('UPopup 过渡事件', () => {
  it('关闭后发出 closed 供函数式层卸载', async () => {
    const wrapper = mountPopup();
    await nextTick();
    await wrapper.setProps({ open: false });
    await nextTick();
    await flush();
    expect(wrapper.emitted('closed')).toHaveLength(1);
  });

  it('关闭过渡时长大于零时延迟发出 closed', async () => {
    const wrapper = mountPopup();
    await nextTick();
    const panel = document.querySelector('.u-popup__panel') as HTMLElement;
    panel.style.transitionDuration = '60ms';
    await wrapper.setProps({ open: false });
    await vi.waitFor(() => expect(wrapper.emitted('closed')).toHaveLength(1), {
      timeout: 3000,
    });
  });

  it('未显式传 size 时跟随全局配置', () => {
    const wrapper = mount(UiloConfigProvider, {
      props: { config: { size: 'lg' } },
      slots: { default: () => h(UPopup, { open: true, inline: true }) },
    });
    expect(wrapper.find('.u-popup__panel--lg').exists()).toBe(true);
  });
});
