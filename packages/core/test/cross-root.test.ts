/**
 * Proves the cross-root helper catches the shadow-boundary bug it exists for,
 * and that light-DOM-first labelling resolves in every engine.
 */
import { cleanupFixtures, expectRoleAndName, findBrokenIdRefs, fixture } from '@und-ui/test-utils';
import { html } from 'lit';
import { afterEach, describe, expect, it } from 'vitest';

afterEach(cleanupFixtures);

describe('cross-root accessibility helpers', () => {
  it('flags a label reference that crosses a shadow boundary', async () => {
    const wrapper = await fixture<HTMLDivElement>(
      html`<div>
        <span id="outside">Email</span>
        <div id="host"></div>
      </div>`,
    );
    const root = wrapper.querySelector('#host')!.attachShadow({ mode: 'open' });
    const input = document.createElement('input');
    input.setAttribute('aria-labelledby', 'outside');
    root.append(input);

    const broken = findBrokenIdRefs(wrapper);
    expect(broken).toHaveLength(1);
    expect(broken[0]).toMatchObject({
      attribute: 'aria-labelledby',
      id: 'outside',
      crossesRoot: true,
    });
  });

  it('resolves light-DOM label/hint relationships (the form-control pattern)', async () => {
    const wrapper = await fixture<HTMLDivElement>(
      html`<div>
        <label for="email">Email</label>
        <input id="email" type="email" aria-describedby="email-hint" />
        <p id="email-hint">We never share it.</p>
      </div>`,
    );
    expect(findBrokenIdRefs(wrapper)).toEqual([]);
    await expectRoleAndName(wrapper, 'textbox', 'Email');
  });
});
