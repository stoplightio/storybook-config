const webpackFinal = require('../dist/webpack.config');

module.exports = {
  core: { builder: 'webpack5' },
  stories: ['../src/__stories__/*.stories.tsx'],
  addons: ['@storybook/addon-actions', '@storybook/addon-links', '@storybook/addon-knobs'],
  webpackFinal: async config => webpackFinal({ config }),
};
