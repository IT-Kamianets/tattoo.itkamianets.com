import type { CapacitorConfig } from '@capacitor/cli';

const { name } = require('./package.json');

const config: CapacitorConfig = {
  appName: 'tattoo',
  appId: name.split('.').reverse().join('.'),
  webDir: 'www',
};

export default config;
