import {
  environmentSchema,
  type Environment,
} from './env.schema.js';

export function validateEnvironment(
  input: Record<string, unknown>,
): Environment {
  const requiredFields: string[] = [];

  if (
    input.NODE_ENV === 'production' &&
    input.APP_ENV === undefined
  ) {
    requiredFields.push('APP_ENV');
  }

  if (
    input.APP_ENV === 'production' ||
    input.APP_ENV === 'staging'
  ) {
    for (const field of [
      'NODE_ENV',
      'PUBLIC_APP_URL',
      'CORS_ORIGINS',
    ]) {
      if (
        typeof input[field] !== 'string' ||
        input[field].trim() === ''
      ) {
        requiredFields.push(field);
      }
    }
  }

  const result = environmentSchema.safeParse(input);

  if (requiredFields.length > 0) {
    const fields = [...new Set(requiredFields)];

    throw new Error(
      `Missing required environment configuration: ${fields.join(', ')}`,
    );
  }

  if (!result.success) {
    const fields = [
      ...new Set(
        result.error.issues.map(
          (issue) => issue.path.join('.') || 'environment',
        ),
      ),
    ];

    throw new Error(
      `Invalid environment configuration: ${fields.join(', ')}`,
    );
  }

  return result.data;
}
