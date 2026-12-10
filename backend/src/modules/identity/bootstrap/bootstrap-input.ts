import { z } from 'zod';
import { isPasswordShapeValid } from '../password/password-policy.js';

const nameSchema = z
  .string()
  .trim()
  .min(1)
  .max(100)
  .refine((value) => !/[\p{Cc}\p{Cs}]/u.test(value));

const emailSchema = z
  .string()
  .trim()
  .max(254)
  .regex(/^[\x21-\x7e]+$/)
  .transform((value) => value.toLowerCase())
  .pipe(z.email());

const passwordSchema = z.string().refine(isPasswordShapeValid);

const bootstrapInputSchema = z
  .strictObject({
    firstName: nameSchema,
    lastName: nameSchema,
    email: emailSchema,
    password: passwordSchema,
    confirmPassword: z.string(),
  })
  .refine((value) => value.password === value.confirmPassword);

export type BootstrapInput = {
  firstName: string;
  lastName: string;
  email: string;
  password: string;
};

export class InvalidBootstrapInputError extends Error {
  constructor() {
    super('Los datos de inicialización no son válidos.');

    this.name = 'InvalidBootstrapInputError';
  }
}

export function validateBootstrapInput(input: unknown): BootstrapInput {
  const result = bootstrapInputSchema.safeParse(input);

  if (!result.success) {
    throw new InvalidBootstrapInputError();
  }

  return {
    firstName: result.data.firstName,
    lastName: result.data.lastName,
    email: result.data.email,
    password: result.data.password,
  };
}
