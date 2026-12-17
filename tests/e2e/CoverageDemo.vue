<script setup lang="ts">
import { ref, type Ref } from 'vue';

import { UPopup } from '@uilo/kit-popup';

const events = ref<string[]>([]);
const record = (name: string): void => {
  events.value.push(name);
};
const clearLog = (): void => {
  events.value = [];
};
const seenOpen = new Set<string>();
const setOpenState = (target: Ref<boolean>, name: string, value: boolean): void => {
  if (value) seenOpen.add(name);
  target.value = value;
  record(`${name}:${value ? 'open' : 'close'}`);
};
const onClosed = (name: string): void => {
  if (seenOpen.has(name)) record(`closed:${name}`);
};
const panelTransition = { transitionDuration: '250ms' };

const openAllow = ref(false);
const setAllow = (value: boolean): void => setOpenState(openAllow, 'allow', value);
const allowBeforeClose = (): boolean => {
  record('before:allow');
  return true;
};

const openBlock = ref(false);
const setBlock = (value: boolean): void => setOpenState(openBlock, 'block', value);
const blockBeforeClose = (): boolean => {
  record('before:block');
  return false;
};

const openPending = ref(false);
const setPending = (value: boolean): void => setOpenState(openPending, 'pending', value);
let pendingResolve: ((allowed: boolean) => void) | null = null;
const pendingBeforeClose = (): Promise<boolean> => {
  record('before:pending');
  return new Promise<boolean>((resolve) => {
    pendingResolve = resolve;
  });
};
const resolvePending = (allowed: boolean): void => {
  pendingResolve?.(allowed);
  pendingResolve = null;
};

const openSizedNumber = ref(false);
const setSizedNumber = (value: boolean): void =>
  setOpenState(openSizedNumber, 'sized-number', value);

const openSizedString = ref(false);
const setSizedString = (value: boolean): void =>
  setOpenState(openSizedString, 'sized-string', value);

const openPanelFocus = ref(false);
const setPanelFocus = (value: boolean): void => setOpenState(openPanelFocus, 'panel', value);

const openNoFocus = ref(false);
const setNoFocus = (value: boolean): void => setOpenState(openNoFocus, 'no-focus', value);

const mounted = ref(true);
const unmountOpen = ref(false);
const setUnmount = (value: boolean): void => setOpenState(unmountOpen, 'unmount', value);
const closeUnmountSoon = (): void => {
  unmountOpen.value = false;
  record('unmount-close');
  window.requestAnimationFrame(() => {
    mounted.value = false;
  });
};
</script>

<template>
  <section id="coverage" class="cov-popup-demo">
    <div class="cov-controls">
      <button id="cov-open-allow" type="button" @click="setAllow(true)">允许关闭</button>
      <button id="cov-open-block" type="button" @click="setBlock(true)">拦截关闭</button>
      <button id="cov-open-pending" type="button" @click="setPending(true)">异步关闭</button>
      <button id="cov-open-sized-number" type="button" @click="setSizedNumber(true)">
        数字尺寸
      </button>
      <button id="cov-open-sized-string" type="button" @click="setSizedString(true)">
        字符串尺寸
      </button>
      <button id="cov-open-panel-focus" type="button" @click="setPanelFocus(true)">面板焦点</button>
      <button id="cov-open-no-focus" type="button" @click="setNoFocus(true)">无焦点</button>
      <button id="cov-open-unmount" type="button" @click="setUnmount(true)">打开卸载弹层</button>
      <button id="cov-clear-log" type="button" @click="clearLog">清空日志</button>
    </div>
    <pre id="cov-log">{{ events.join('|') }}</pre>

    <UPopup
      :open="openAllow"
      label="允许关闭弹层"
      :panel-style="panelTransition"
      :before-close="allowBeforeClose"
      @update:open="setAllow"
      @close="record('close:allow')"
      @closed="onClosed('allow')"
    >
      <div class="cov-popup-body">
        <h2>允许关闭</h2>
        <p>Tab 循环与遮罩关闭。</p>
        <div class="cov-popup-actions">
          <button id="cov-inside-first" type="button">第一个按钮</button>
          <button id="cov-inside-last" type="button" @click="setAllow(false)">关闭弹层</button>
        </div>
      </div>
    </UPopup>

    <UPopup
      :open="openBlock"
      label="拦截关闭弹层"
      :panel-style="panelTransition"
      :before-close="blockBeforeClose"
      @update:open="setBlock"
      @close="record('close:block')"
      @closed="onClosed('block')"
    >
      <div class="cov-popup-body">
        <p>关闭拦截</p>
        <button id="cov-block-close" type="button" @click="setBlock(false)">强制关闭</button>
      </div>
    </UPopup>

    <UPopup
      :open="openPending"
      label="异步关闭弹层"
      :panel-style="panelTransition"
      :before-close="pendingBeforeClose"
      @update:open="setPending"
      @close="record('close:pending')"
      @closed="onClosed('pending')"
    >
      <div class="cov-popup-body">
        <p>异步关闭</p>
        <div class="cov-popup-actions">
          <button id="cov-pending-allow" type="button" @click="resolvePending(true)">允许</button>
          <button id="cov-pending-deny" type="button" @click="resolvePending(false)">拒绝</button>
        </div>
      </div>
    </UPopup>

    <UPopup
      :open="openSizedNumber"
      label="数字尺寸弹层"
      :width="320"
      :height="200"
      :panel-style="panelTransition"
      @update:open="setSizedNumber"
      @closed="onClosed('sized-number')"
    >
      <div class="cov-popup-body">
        <p>数字尺寸</p>
        <button id="cov-sized-number-close" type="button" @click="setSizedNumber(false)">
          关闭
        </button>
      </div>
    </UPopup>

    <UPopup
      :open="openSizedString"
      label="字符串尺寸弹层"
      width="360px"
      height="220px"
      :panel-style="panelTransition"
      @update:open="setSizedString"
      @closed="onClosed('sized-string')"
    >
      <div class="cov-popup-body">
        <p>字符串尺寸</p>
        <button id="cov-sized-string-close" type="button" @click="setSizedString(false)">
          关闭
        </button>
      </div>
    </UPopup>

    <UPopup
      :open="openPanelFocus"
      label="面板焦点弹层"
      initial-focus="panel"
      :panel-style="panelTransition"
      @update:open="setPanelFocus"
      @close="record('close:panel')"
      @closed="onClosed('panel')"
    >
      <div class="cov-popup-body">
        <p>面板焦点</p>
        <div class="cov-popup-actions">
          <button id="cov-panel-first" type="button">第一项</button>
          <button id="cov-panel-last" type="button" @click="setPanelFocus(false)">关闭面板</button>
        </div>
      </div>
    </UPopup>

    <UPopup
      :open="openNoFocus"
      label="无焦点弹层"
      :panel-style="panelTransition"
      @update:open="setNoFocus"
      @close="record('close:no-focus')"
      @closed="onClosed('no-focus')"
    >
      <div class="cov-popup-body">
        <p id="cov-no-focus-text">仅文本内容</p>
      </div>
    </UPopup>

    <div v-if="mounted" id="cov-unmount-host">
      <UPopup
        :open="unmountOpen"
        label="卸载弹层"
        :panel-style="panelTransition"
        @update:open="setUnmount"
        @close="record('close:unmount')"
        @closed="onClosed('unmount')"
      >
        <div class="cov-popup-body">
          <p>卸载清理</p>
          <button id="cov-unmount-close" type="button" @click="closeUnmountSoon">关闭并卸载</button>
        </div>
      </UPopup>
    </div>
  </section>
</template>

<style scoped>
.cov-popup-demo {
  display: grid;
  gap: var(--uilo-space-3);
  padding: var(--uilo-space-4);
}

.cov-controls {
  display: flex;
  flex-wrap: wrap;
  gap: var(--uilo-space-2);
}

.cov-popup-body {
  display: grid;
  gap: var(--uilo-space-2);
  padding: var(--uilo-space-4);
}

.cov-popup-actions {
  display: flex;
  gap: var(--uilo-space-2);
}
</style>
