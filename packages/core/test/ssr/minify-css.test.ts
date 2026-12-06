/**
 * The build minifies the CSS inside `css` templates in dist/. These tests pin
 * the conservative rules: strings and interpolations survive, and line breaks
 * move to the end of each literal chunk so the line count holds.
 */
import { describe, expect, it } from 'vitest';
import { minifyCss, minifyCssTemplates } from '../../scripts/minify-css.mjs';

describe('minifyCss', () => {
  it('drops indentation, comments and spaces around punctuation', () => {
    expect(minifyCss('.a ,  .b {\n    color: red ;\n    /* note */ margin: 0 auto;\n  }\n')).toBe(
      '.a,.b{color:red;margin:0 auto}\n\n\n\n',
    );
  });

  it('keeps descendant and pseudo-class spacing in selectors', () => {
    expect(minifyCss(':host([x]) .a :where(.b) {}')).toBe(':host([x]) .a :where(.b){}');
  });

  it('copies quoted strings verbatim', () => {
    expect(minifyCss(".a::before { content: ' ,  ; { '; }")).toBe(".a::before{content:' ,  ; { '}");
  });

  it('keeps one line break per original line', () => {
    const text = '.a {\n  /* one\n     two */\n  color: red;\n}\n';
    expect(minifyCss(text).split('\n')).toHaveLength(text.split('\n').length);
  });
});

describe('minifyCssTemplates', () => {
  it('rewrites tagged templates and leaves interpolations alone', () => {
    const source = 'export const s = css `\n  .a {\n    ${box}\n    color: red;\n  }\n`;';
    expect(minifyCssTemplates(source)).toBe(
      'export const s = css ` .a{\n\n${box} color:red}\n\n\n`;',
    );
  });

  it('ignores the word css inside comments and other templates', () => {
    const source = '/** Uses `css` and css `docs`. */\nconst t = html`<p>  a  </p>`;';
    expect(minifyCssTemplates(source)).toBe(source);
  });
});
