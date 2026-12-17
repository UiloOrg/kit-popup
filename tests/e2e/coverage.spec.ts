import { expect, test, type Page } from '@playwright/test';
import { captureStep } from '@uilo/test-utils/playwright';

const openCoverage = async (page: Page): Promise<string[]> => {
  const errors: string[] = [];
  page.on('pageerror', (error) => errors.push(error.message));
  await page.goto('/?demo=coverage');
  await expect(page.locator('#coverage')).toBeVisible();
  await page.locator('#cov-clear-log').click();
  return errors;
};

const count = (text: string, part: string): number => text.split(part).length - 1;

test('popup 覆盖 · 打开焦点、Tab 循环、遮罩与 Esc 关闭', async ({ page }, testInfo) => {
  const errors = await openCoverage(page);
  const trigger = page.locator('#cov-open-allow');
  await trigger.focus();
  await trigger.click();
  const dialog = page.getByRole('dialog', { name: '允许关闭弹层' });
  const log = page.locator('#cov-log');
  await expect(dialog).toBeVisible();
  await expect(page.locator('#cov-inside-first')).toBeFocused();
  await captureStep(page, testInfo, '01-allow', {
    selector: '.u-popup__panel',
    kind: 'focus',
  });

  await page.keyboard.press('Shift+Tab');
  await expect(page.locator('#cov-inside-last')).toBeFocused();
  await page.keyboard.press('Tab');
  await expect(page.locator('#cov-inside-first')).toBeFocused();

  const mask = page.locator('.u-mask');
  await expect(mask).toHaveCount(1);
  await mask.click({ position: { x: 8, y: 8 } });
  await expect(dialog).toHaveCount(0);
  await expect(log).toContainText('before:allow');
  await expect(log).toContainText('close:allow');
  await expect(log).toContainText('closed:allow');
  await expect(trigger).toBeFocused();

  await trigger.click();
  await expect(dialog).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(dialog).toHaveCount(0);
  await expect
    .poll(async () => count((await log.textContent()) ?? '', 'closed:allow'))
    .toBeGreaterThanOrEqual(2);
  await captureStep(page, testInfo, '02-result', {
    selector: '#cov-open-allow',
    kind: 'after',
  });
  expect(errors).toEqual([]);
});

test('popup 覆盖 · beforeClose 拦截、并发请求与异步关闭', async ({ page }, testInfo) => {
  const errors = await openCoverage(page);
  const log = page.locator('#cov-log');
  const mask = page.locator('.u-mask');

  await page.locator('#cov-open-block').click();
  const blockDialog = page.getByRole('dialog', { name: '拦截关闭弹层' });
  await expect(blockDialog).toBeVisible();
  await mask.click({ position: { x: 8, y: 8 } });
  await expect(log).toContainText('before:block');
  await expect(blockDialog).toBeVisible();
  expect(await log.textContent()).not.toContain('close:block');
  await captureStep(page, testInfo, '03-block', {
    selector: '.u-popup__panel',
    kind: 'focus',
  });
  await page.locator('#cov-block-close').click();
  await expect(blockDialog).toHaveCount(0);
  await expect(log).toContainText('closed:block');

  await page.locator('#cov-open-pending').click();
  const pendingDialog = page.getByRole('dialog', { name: '异步关闭弹层' });
  await expect(pendingDialog).toBeVisible();
  await mask.click({ position: { x: 8, y: 8 } });
  await expect(log).toContainText('before:pending');
  await mask.click({ position: { x: 8, y: 8 } });
  await expect(pendingDialog).toBeVisible();
  await captureStep(page, testInfo, '04-pending', {
    selector: '.u-popup__panel',
    kind: 'focus',
  });
  await page.locator('#cov-pending-allow').click();
  await expect(pendingDialog).toHaveCount(0);
  await expect(log).toContainText('close:pending');
  await expect(log).toContainText('closed:pending');
  const text = (await log.textContent()) ?? '';
  expect(count(text, 'before:pending')).toBe(1);
  expect(count(text, 'close:pending')).toBe(1);
  await captureStep(page, testInfo, '05-result', {
    selector: '#cov-open-pending',
    kind: 'after',
  });
  expect(errors).toEqual([]);
});

test('popup 覆盖 · 面板焦点与无焦点元素的 Tab 处理', async ({ page }, testInfo) => {
  const errors = await openCoverage(page);

  await page.locator('#cov-open-panel-focus').click();
  const panelDialog = page.getByRole('dialog', { name: '面板焦点弹层' });
  await expect(panelDialog).toBeVisible();
  await expect(panelDialog).toBeFocused();
  await page.keyboard.press('Shift+Tab');
  await expect(page.locator('#cov-panel-last')).toBeFocused();
  await page.keyboard.press('Tab');
  await expect(page.locator('#cov-panel-first')).toBeFocused();
  await captureStep(page, testInfo, '06-panel-focus', {
    selector: '.u-popup__panel',
    kind: 'focus',
  });
  await page.keyboard.press('Escape');
  await expect(panelDialog).toHaveCount(0);

  await page.locator('#cov-open-no-focus').click();
  const noFocusDialog = page.getByRole('dialog', { name: '无焦点弹层' });
  await expect(noFocusDialog).toBeVisible();
  await expect(noFocusDialog).toBeFocused();
  await page.keyboard.press('Tab');
  await expect(noFocusDialog).toBeFocused();
  await page.keyboard.press('Escape');
  await expect(noFocusDialog).toHaveCount(0);
  await captureStep(page, testInfo, '07-result', {
    selector: '#cov-open-no-focus',
    kind: 'after',
  });
  expect(errors).toEqual([]);
});

test('popup 覆盖 · 宽高尺寸与卸载清理', async ({ page }, testInfo) => {
  const errors = await openCoverage(page);

  await page.locator('#cov-open-sized-number').click();
  const numberDialog = page.getByRole('dialog', { name: '数字尺寸弹层' });
  await expect(numberDialog).toBeVisible();
  await expect(numberDialog).toHaveAttribute('style', /width: calc\(320 \* var\(--uilo-unit\)\)/);
  await expect(numberDialog).toHaveAttribute('style', /height: calc\(200 \* var\(--uilo-unit\)\)/);
  await captureStep(page, testInfo, '08-sized-number', {
    selector: '.u-popup__panel',
    kind: 'focus',
  });
  await page.locator('#cov-sized-number-close').click();
  await expect(numberDialog).toHaveCount(0);

  await page.locator('#cov-open-sized-string').click();
  const stringDialog = page.getByRole('dialog', { name: '字符串尺寸弹层' });
  await expect(stringDialog).toBeVisible();
  await expect(stringDialog).toHaveAttribute('style', /width: 360px/);
  await expect(stringDialog).toHaveAttribute('style', /height: 220px/);
  await page.locator('#cov-sized-string-close').click();
  await expect(stringDialog).toHaveCount(0);

  await page.locator('#cov-open-unmount').click();
  const unmountDialog = page.getByRole('dialog', { name: '卸载弹层' });
  await expect(unmountDialog).toBeVisible();
  await expect(page.locator('#cov-unmount-close')).toBeFocused();
  await page.locator('#cov-unmount-close').click();
  await expect(page.locator('#cov-unmount-host')).toHaveCount(0);
  await expect(page.locator('.u-popup')).toHaveCount(0);
  await expect(page.locator('#cov-log')).toContainText('unmount-close');
  await captureStep(page, testInfo, '09-unmount-result', {
    selector: '#cov-open-unmount',
    kind: 'after',
  });
  expect(errors).toEqual([]);
});
