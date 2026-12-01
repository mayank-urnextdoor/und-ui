// Composes the React Native preset resolver (which strips react-native's `exports`) with
// Reanimated's Jest resolver (which picks the web implementations of Reanimated and Worklets,
// since there is no UI runtime in Node).
const rnResolver = require('@react-native/jest-preset/jest/resolver.js');
const reanimatedResolver = require('react-native-reanimated/jest/resolver');

module.exports = (request, options) =>
  reanimatedResolver(request, {
    ...options,
    defaultResolver: (req, opts) =>
      rnResolver(req, { ...opts, defaultResolver: options.defaultResolver }),
  });
