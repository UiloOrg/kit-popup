import { expect, test } from '@playwright/test';

import { runMobileAudit } from '../../../../../tests/mobile/audit';

test.use({
  viewport: { width: 390, height: 844 },
  deviceScaleFactor: 2,
  hasTouch: true,
});

test('移动端适配：popup', async ({ page }, testInfo) => {
  await runMobileAudit(page, testInfo, 'popup', { expect, selector: '.u-popup' });
});
