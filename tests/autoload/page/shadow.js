// A shadow root the autoloader cannot see on its own: the page hands it over
// with discover(). Built with DOM APIs only (strict CSP, Trusted Types).
import { discover } from '/cdn/autoloader.js';

window.undShadowReady = (async () => {
  const root = document.querySelector('#host').attachShadow({ mode: 'open' });
  await discover(root);
  window.undAddToShadow = () => root.append(document.createElement('und-badge'));
})();
