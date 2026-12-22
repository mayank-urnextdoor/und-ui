// GENERATED FILE. DO NOT EDIT.
// Source: @und-ui/core custom-elements.json, via tools/codegen/wrappers.mjs.
// Run `pnpm codegen` (or `pnpm build`) after changing a component.
import { defineComponent, h, type PropType } from 'vue';
import '@und-ui/core/avatar.js';
import type { UndAvatar as UndAvatarElement } from '@und-ui/core';
import { nativeListenerProps } from './native-listeners.js';

/** Picture, initials or icon for a person. */
export const UndAvatar = defineComponent({
  name: 'UndAvatar',
  props: {
    ...nativeListenerProps,
    /** Image URL. Loaded lazily; on error the initials are shown. Only http(s), blob, `data:image/...` and relative URLs are loaded (see `setAllowedUrlSchemes()`). */
    src: { type: String as PropType<UndAvatarElement['src']>, default: undefined },
    /** Name of the person or entity: the accessible name and the source of the initials. */
    name: { type: String as PropType<UndAvatarElement['name']>, default: undefined },
    /** Size of the avatar: `xs` 20px, `sm` 24px, `md` 36px, `lg` 48px, `xl` 128px. */
    size: { type: String as PropType<UndAvatarElement['size']>, default: undefined },
    /** Corner style: `circle`, `rounded` (8px corners) or `square`. */
    shape: { type: String as PropType<UndAvatarElement['shape']>, default: undefined },
    /** Presence indicator. It is part of the accessible name, and each status has its own look besides colour (offline is a hollow ring, busy a minus bar). */
    status: { type: String as PropType<UndAvatarElement['status']>, default: undefined },
    /** Spoken text for `status` (defaults to the status value). Localize it. */
    statusLabel: { type: String as PropType<UndAvatarElement['statusLabel']>, default: undefined },
    /** Hides the avatar from assistive technology (it sits next to a visible name). */
    decorative: { type: Boolean as PropType<UndAvatarElement['decorative']>, default: undefined },
    /** Image tried when `src` fails to load; the initials show when it fails too. */
    fallbackSrc: { type: String as PropType<UndAvatarElement['fallbackSrc']>, default: undefined },
    /** Makes the avatar a link to this URL (named by `name`). */
    href: { type: String as PropType<UndAvatarElement['href']>, default: undefined },
    /** Link target (with `href`). A new-context target adds `noopener noreferrer`. */
    target: { type: String as PropType<UndAvatarElement['target']>, default: undefined },
    /** Link `rel` (with `href`). */
    rel: { type: String as PropType<UndAvatarElement['rel']>, default: undefined },
    /** Makes the avatar a button (named by `name`); listen for `click`. */
    interactive: { type: Boolean as PropType<UndAvatarElement['interactive']>, default: undefined },
    /** Tooltip on hover and keyboard focus: the name when the attribute is present and empty, otherwise its text. Omit it for no tooltip. */
    tooltip: { type: String as PropType<UndAvatarElement['tooltip']>, default: undefined },
    /** Image loading strategy. */
    loading: { type: String as PropType<UndAvatarElement['loading']>, default: undefined },
    /** Referrer policy for the image request. */
    referrerPolicy: { type: String as PropType<UndAvatarElement['referrerPolicy']>, default: undefined },
    drawInitials: { type: Boolean as PropType<UndAvatarElement['drawInitials']>, default: undefined },
  },
  emits: {
  },
  setup(props, { slots }) {
    return () => {
      // Only defined props are forwarded, so element defaults still apply.
      const defined = Object.fromEntries(
        Object.entries(props).filter(([, value]) => value !== undefined),
      );
      return h(
        'und-avatar',
        {
          ...defined,
        },
        slots.default?.(),
      );
    };
  },
});
