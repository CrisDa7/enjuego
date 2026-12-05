export type FrontendEnvironment = {
  VITE_APP_NAME: string;
  VITE_APP_ENV: 'development' | 'test' | 'staging' | 'production';
  VITE_API_BASE_URL: string;
  VITE_PUBLIC_APP_URL?: string;
};
