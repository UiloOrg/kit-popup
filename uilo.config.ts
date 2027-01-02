import { defineUiloConfig } from '@uilo/config/docs';
import { component } from '@uilo/config/rules';

export default defineUiloConfig({
  rules: component,
  docs: {
    package: {
      kind: 'component',
      name: 'UPopup',
      slug: 'popup',
      siteId: 'kit',
      sitePath: 'components/popup',
      category: { 'zh-CN': '浮层', 'en-US': 'Overlay' },
      since: '1.0.1',
      readmeBanner: {
        light: '/brand/uilo-kit-lockup.svg',
        dark: '/brand/uilo-kit-lockup-dark.svg',
        alt: 'Uilo Kit',
        width: 168,
      },
    },
  },
});
