import { env } from './config/env';
import packageJson from '../package.json';

// ----------------------------------------------------------------------

export type ConfigValue = {
  appName: string;
  appVersion: string;
  appEnv: typeof env.VITE_APP_ENV;
  apiBaseUrl: string;
  publicAppUrl?: string;
};

export const CONFIG: ConfigValue = {
  appName: env.VITE_APP_NAME,
  appVersion: packageJson.version,
  appEnv: env.VITE_APP_ENV,
  apiBaseUrl: env.VITE_API_BASE_URL,
  publicAppUrl: env.VITE_PUBLIC_APP_URL,
};
