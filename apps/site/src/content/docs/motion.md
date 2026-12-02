---
title: Motion
description: "UND UI motion tokens: durations, easings and six spring curves, scaled by one tempo knob, with reduced motion designed per component, not switched off."
group: Foundations
order: 4
updated: 2026-12-02
---

Motion in UND UI comes from tokens: durations, easing curves and springs, all scaled by one tempo value. Reduced motion is designed, not just switched off. The motion subset is also available alone as `css/motion.css`.

## Durations and easings

- Durations: `--und-duration-*` primitives and `--und-motion-*` semantic aliases. All are `calc(ms x tempo)`.
- Easings: `--und-ease-*` and the theme-character `--und-motion-ease-enter` and `--und-motion-ease-move`.
- Springs: `--und-spring-{snap,smooth,snappy,gentle,bouncy,expressive}` hold `linear()` curves with 40 points. `-duration` holds the settle time times tempo, and `-fallback` holds a cubic-bezier fallback for browsers without `linear()` easing.

```css
.sheet {
  transition: transform var(--und-spring-gentle-duration) var(--und-spring-gentle);
}
.menu[open] {
  animation: menu-in var(--und-motion-menu-enter) var(--und-motion-ease-enter);
}
```

## Tempo and character

`--und-motion-tempo` scales every duration. It is clamped to 0.75 to 1.5 and multiplied by 0.9 on fine-pointer desktops. Each theme sets its own tempo and character:

| Theme | Tempo | Character |
| --- | --- | --- |
| Ujala | 1.0 | standard |
| Kesar | 1.0 | expressive |
| Neem | 1.0 | crisp |
| Mitti | 1.15 | standard |
| Raat | 1.0 | expressive |
| Sutra | 0.85 | crisp |

## Reduced motion

Set `data-und-motion="reduced"` or let `prefers-reduced-motion` do it. Then:

- Durations become 0.
- Page transitions become a 150 ms cross-fade.
- Coarse pointers get an opacity-only cross-fade of up to 200 ms.
- `--und-motion-spatial` and `--und-motion-loop` become 0, and press scales become 1.
- Spinners run at half speed, so they still show progress.

These values are never scaled by tempo. Tests emulate `prefers-reduced-motion: reduce` and check that transitions and animations drop to zero or to a short cross-fade for each component.

## Native

The native packages follow the same reduced-motion rules: Compose follows the Remove animations setting, SwiftUI follows the system setting, and springs snap. The spring maths (response and damping ratio to stiffness and damping) lives in the tokens generator, so web and native settle in the same time.

## Write your own

Use the tokens instead of hard-coded numbers, and your motion follows the theme and the user's setting:

```css
.toast {
  transition:
    opacity var(--und-motion-hover) var(--und-motion-ease-enter),
    transform var(--und-spring-snappy-duration) var(--und-spring-snappy);
}
```

Check names against the token list in [Design tokens](/docs/design-tokens) and in `css/motion.css` of the package, because motion token names can change in a 0.x release.
