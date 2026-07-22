export const APP_CONSTANTS = {
  TITLE: 'SyncSpace Architecture Monitor',
  VERSION: '1.0.0',
  DEFAULT_POLLING_INTERVAL_MS: 5000,
  API_TIMEOUT_MS: 10000,
  ROUTES: {
    HOME: '/',
    HEALTH: '/health',
  },
  THEMES: {
    DARK: 'dark',
    LIGHT: 'light',
  },
} as const;
