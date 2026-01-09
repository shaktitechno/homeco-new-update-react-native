module.exports = {
  presets: ['module:@react-native/babel-preset'],
  plugins: [
    'react-native-reanimated/plugin',
    [
      'module-resolver',
      {
        root: ['./src'],
        extensions: ['.ios.js', '.android.js', '.js', '.ts', '.tsx', '.json'],
        alias: {
          alias: {
            '@assets': './src/assets/',
            '@components': './src/components',
            '@constent': './src/hooks/',
            '@screens': './src/screens/',
            '@context': './src/context/',
            "@types": "./src/types/",
            "@utils": "./src/utils/",
            "@httpApi": "./src/httpApi/"
            ,
          },
        },
      },
    ],
  ],
};
