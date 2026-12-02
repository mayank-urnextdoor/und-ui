import { css } from 'lit';

/** Shadow styles for `und-context-menu`: no box of its own, plus the virtual anchor. */
export const contextMenuStyles = css`
  @layer und.components {
    :host {
      display: contents;
    }

    .anchor {
      position: fixed;
      inset: 0 auto auto 0;
      inline-size: 0;
      block-size: 0;
      pointer-events: none;
    }
  }
`;
