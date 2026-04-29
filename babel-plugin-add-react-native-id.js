/**
 * Babel plugin: add-react-native-id
 * Noop — placeholder for future test-ID injection.
 * Present to satisfy babel.config.js reference without breaking builds.
 */
module.exports = function () {
  return {
    visitor: {
      Program(path, state) {
        // Noop: plugin loaded successfully, no transforms applied.
        // Inject data-testid attributes here in the future when needed.
      },
    },
  }
}
