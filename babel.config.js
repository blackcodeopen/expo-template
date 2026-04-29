module.exports = function (api) {
  api.cache(true)
  const plugins = []

  if (process.env.EXPO_PLATFORM === 'web' || process.env.NODE_ENV === 'development') {
    plugins.push([
      require.resolve('./babel-plugin-add-react-native-id'),
      { platform: process.env.EXPO_PLATFORM || 'web', enabled: true },
    ])
  }

  return { presets: ['babel-preset-expo'], plugins }
}
