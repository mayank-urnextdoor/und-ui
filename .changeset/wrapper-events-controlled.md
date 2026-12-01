---
'@und-ui/react': minor
'@und-ui/vue': minor
'@und-ui/angular': minor
---

Fix framework wrapper events, controlled state and validation display.

- **Angular (breaking):** wrappers no longer declare `@Output()`s named after native DOM events (`input`, `change`). Angular bound `(input)` both to the output and to the native event, so every handler ran twice. Template bindings such as `(input)="..."` and `(change)="..."` keep working and now run once. Code that subscribed to the outputs in TypeScript (`textField.input.subscribe(...)`, `switch.change.subscribe(...)`) must listen to the element's native event instead, for example `fromEvent(elementRef.nativeElement, 'input')`. Custom events (`undOpenChange`, `undPressedChange`, ...) are still outputs.
- **Angular:** new opt-in `UndControlError` directive in `@und-ui/angular/forms` (also in `UND_UI_FORMS`). `<und-text-field formControlName="name" [undControlError]="{ required: 'Enter your name' }">` sets the element's `error` while the control is invalid and touched (or its form was submitted), so the field shows the message and gets `aria-invalid`.
- **React:** form control wrappers (`UndSwitch`, `UndCheckbox`, `UndTextField`, `UndSelect`, ...) are now truly controlled. When `checked` or `value` is set, a change the handler rejects (does not put into state) is undone, as on a React `<input>`.
- **React:** event handlers receive `UndEvent<E, Element>`, so `event.currentTarget.value` needs no cast. Handlers typed with the plain DOM event still compile. The raw `<und-*>` tags are now typed in TSX (`UndIntrinsicElements`, merged into `React.JSX.IntrinsicElements`).
- **Vue:** native listeners (`@click`, `@focus`, `@blur`, `@keydown`, ...) are declared as typed optional props on every wrapper, so they compile with `vueCompilerOptions.strictTemplates` even on wrappers with their own `emits`.
