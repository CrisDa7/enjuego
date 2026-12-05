import type {
  FrontendEnvironment as SchemaEnvironment,
} from './env.schema';

import type {
  FrontendEnvironment as BrowserEnvironment,
} from '../src/config/env.types';

type Assert<T extends true> = T;

type IsExact<A, B> =
  (<T>() => T extends A ? 1 : 2) extends
  (<T>() => T extends B ? 1 : 2)
    ? true
    : false;

export type EnvironmentContract = Assert<
  IsExact<SchemaEnvironment, BrowserEnvironment>
>;
