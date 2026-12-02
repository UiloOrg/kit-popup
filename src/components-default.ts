import type {
  Props as UPopupProps,
  Emits as UPopupEmits,
  Slots as UPopupSlots,
} from './UPopup.vue';
import type { UiloComponentDefault } from '@uilo/kit-config';

declare module '@uilo/kit-config' {
  interface UiloComponentDefaults {
    UPopup?: UiloComponentDefault<UPopupProps, UPopupEmits, UPopupSlots>;
    UPopupMask?: UiloComponentDefault;
  }
}
