# @und-ui/angular

Angular standalone components for **UND UI**, generated from the `@und-ui/core` Custom Elements
Manifest, plus `ControlValueAccessor` directives for `ngModel` and reactive forms.

**Status: experimental (0.x).** APIs may change between minor versions.

## Install

```sh
npm install @und-ui/angular @und-ui/css @und-ui/tokens
```

Peer dependencies: `@angular/core` 21 or later, and `@angular/forms` if you use
`@und-ui/angular/forms`. Other package managers and tarball installs:
[docs/install.md](https://github.com/mayank-urnextdoor/und-ui/blob/main/docs/install.md).

Load the theme once in your CSS: `@import '@und-ui/tokens/css';` (the `--und-*` custom properties;
without it the components fall back to the default light theme).

## Use

```ts
import { Component } from '@angular/core';
import { UndButton } from '@und-ui/angular';

@Component({
  selector: 'app-save',
  imports: [UndButton],
  template: `<und-button variant="solid" tone="primary">Save</und-button>`,
})
export class SaveComponent {}
```

`UND_UI_COMPONENTS` imports every component at once. For forms, import the value accessors from
`@und-ui/angular/forms` (for example `UndCheckboxValueAccessor`). Add
`node_modules/@und-ui/css/dist/und.css` to the `styles` array in `angular.json`.

## Charts and rich text (optional)

`@und-ui/charts` and `@und-ui/richtext` are optional peer dependencies: install the one you use and
import its subpath. The main `@und-ui/angular` entry never loads them.

```sh
npm install @und-ui/charts      # for @und-ui/angular/charts
npm install @und-ui/richtext    # for @und-ui/angular/richtext (+ /richtext/forms)
```

```ts
import { UndChart } from '@und-ui/angular/charts';
import { UndRichTextEditor } from '@und-ui/angular/richtext';
// ngModel / formControl on und-rich-text-editor (needs @angular/forms):
import { UND_UI_RICHTEXT_FORMS } from '@und-ui/angular/richtext/forms';

@Component({
  imports: [UndChart, UndRichTextEditor, ReactiveFormsModule, ...UND_UI_RICHTEXT_FORMS],
  template: `
    <und-chart type="bar" label="Visits" [data]="data"></und-chart>
    <und-rich-text-editor label="Notes" [formControl]="notes"></und-rich-text-editor>
  `,
})
export class Report {}
```

## License

[MIT](LICENSE)
