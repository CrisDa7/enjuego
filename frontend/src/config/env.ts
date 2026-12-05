import type { FrontendEnvironment } from './env.types';

export const env: Readonly<FrontendEnvironment> = Object.freeze(__ENJUEGO_ENV__);
