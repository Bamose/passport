import { z } from '@hono/zod-openapi';

export const userRoleSchema = z
  .enum(['officer', 'supervisor', 'administrator', 'evaluator'])
  .openapi('UserRole');

export const userStatusSchema = z
  .enum(['active', 'suspended', 'revoked'])
  .openapi('UserStatus');

export const userSchema = z
  .object({
    id: z.uuid(),
    subject: z.string(),
    displayName: z.string(),
    status: userStatusSchema,
    roles: z.array(userRoleSchema),
    system: z.boolean(),
    simulated: z.boolean(),
    checkCount: z.number().int(),
    lastCheckAt: z.string().nullable(),
    createdAt: z.string(),
  })
  .openapi('User');

export const userListSchema = z
  .object({ items: z.array(userSchema) })
  .openapi('UserList');

const displayNameSchema = z.string().trim().min(1).max(120);

export const createUserSchema = z
  .object({
    subject: z
      .string()
      .trim()
      .toLowerCase()
      .min(2)
      .max(64)
      .regex(/^[a-z0-9][a-z0-9._-]*$/),
    displayName: displayNameSchema,
    roles: z.array(userRoleSchema).min(1),
  })
  .openapi('CreateUser');

export const updateUserSchema = z
  .object({
    displayName: displayNameSchema.optional(),
    status: userStatusSchema.optional(),
    roles: z.array(userRoleSchema).min(1).optional(),
  })
  .refine((value) => Object.values(value).some((v) => v !== undefined), {
    message: 'Nothing to update',
  })
  .openapi('UpdateUser');

export type UserRole = z.infer<typeof userRoleSchema>;
export type CreateUser = z.infer<typeof createUserSchema>;
export type UpdateUser = z.infer<typeof updateUserSchema>;
