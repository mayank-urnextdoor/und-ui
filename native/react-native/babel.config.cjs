// Used by Jest only. Apps compile the package with their own Metro/Babel setup.
module.exports = {
  presets: ['module:@react-native/babel-preset'],
  // Must be the last plugin (Reanimated 4 / react-native-worklets requirement).
  plugins: ['react-native-worklets/plugin'],
};
