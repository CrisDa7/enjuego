import { z } from 'zod';

import { isApiBaseUrl, isHttpUrl } from './url.validation';

const apiBaseUrlSchema = z
  .string()
  .min(1)
  .refine(isApiBaseUrl, 'Invalid API base URL');

export const frontendEnvironmentSchema = z
  .object({
    VITE_APP_NAME: z.string().trim().min(1).default('EnJuego'),

    VITE_APP_ENV: z.enum(['development', 'test', 'staging', 'production']).default('development'),

    VITE_API_BASE_URL: apiBaseUrlSchema.default('/api/v1'),

    VITE_PUBLIC_APP_URL: z
      .string()
      .refine(isHttpUrl, 'Invalid public application URL')
      .optional(),
  })
  .superRefine((env, ctx) => {
    if (env.VITE_APP_ENV === 'production' || env.VITE_APP_ENV === 'staging') {
      if (!env.VITE_PUBLIC_APP_URL?.startsWith('https://')) {
        ctx.addIssue({
          code: 'custom',
          path: ['VITE_PUBLIC_APP_URL'],
          message: 'HTTPS public URL is required',
        });
      }

      if (env.VITE_API_BASE_URL !== '/api/v1' && !env.VITE_API_BASE_URL.startsWith('https://')) {
        ctx.addIssue({
          code: 'custom',
          path: ['VITE_API_BASE_URL'],
          message: 'HTTPS API URL is required',
        });
      }
    }
  });

export type FrontendEnvironment = z.infer<typeof frontendEnvironmentSchema>;

export function validateFrontendEnvironment(input: Record<string, unknown>): FrontendEnvironment {
  const result = frontendEnvironmentSchema.safeParse(input);

  if (!result.success) {
    const fields = [...new Set(result.error.issues.map((issue) => issue.path.join('.')))];

    throw new Error(`Invalid frontend configuration: ${fields.join(', ')}`);
  }

  return result.data;
}
