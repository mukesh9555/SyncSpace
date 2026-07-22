import { z } from 'zod';

const envSchema = z.object({
  VITE_API_BASE_URL: z.string().default('/api/v1'),
  VITE_APP_TITLE: z.string().default('SyncSpace Architecture'),
});

const _env = envSchema.safeParse({
  VITE_API_BASE_URL: import.meta.env.VITE_API_BASE_URL,
  VITE_APP_TITLE: import.meta.env.VITE_APP_TITLE,
});

if (!_env.success) {
  // eslint-disable-next-line no-console
  console.error('❌ Invalid client environment variables:', _env.error.format());
}

export const env = _env.success
  ? _env.data
  : { VITE_API_BASE_URL: '/api/v1', VITE_APP_TITLE: 'SyncSpace Architecture' };
