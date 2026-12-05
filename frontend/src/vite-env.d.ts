/// <reference types="vite/client" />

import type { FrontendEnvironment } from './config/env.types';

declare global {
  interface ImportMetaEnv {
    readonly VITE_APP_NAME?: string;
    readonly VITE_APP_ENV?: string;
    readonly VITE_API_BASE_URL?: string;
    readonly VITE_PUBLIC_APP_URL?: string;
  }

  interface ImportMeta {
    readonly env: ImportMetaEnv;
  }

  const __ENJUEGO_ENV__: FrontendEnvironment;
}
