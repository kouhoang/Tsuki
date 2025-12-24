import Config from 'react-native-config';

export const ENV = {
  API_BASE_URL: Config.API_BASE_URL || 'http://localhost:3000/api',
  API_TIMEOUT: parseInt(Config.API_TIMEOUT || '30000', 10),
  APP_NAME: Config.APP_NAME || 'Tsuki',
  APP_VERSION: Config.APP_VERSION || '0.0.1',
  ENABLE_LOGGING: Config.ENABLE_LOGGING === 'true',
  ENABLE_ANALYTICS: Config.ENABLE_ANALYTICS === 'true',
} as const;

