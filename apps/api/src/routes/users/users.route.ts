import { createRoute, OpenAPIHono } from '@hono/zod-openapi';

import { errorResponse } from '@/lib/error-response';
import { requireDatabase } from '@/middlewares/require-database';
import { idParamSchema } from '@/routes/shared/management.schema';
import type { AppContext } from '@/types/context';
import { createUserHandler } from './handler/create-user';
import { listUsersHandler } from './handler/list-users';
import { updateUserHandler } from './handler/update-user';
import {
  createUserSchema,
  updateUserSchema,
  userListSchema,
  userSchema,
} from './users.schema';

const userResponse = (description: string) => ({
  content: { 'application/json': { schema: userSchema } },
  description,
});

export const listUsersRoute = createRoute({
  method: 'get',
  path: '/',
  tags: ['Users'],
  summary: 'List users with active roles and check counts',
  responses: {
    200: {
      content: { 'application/json': { schema: userListSchema } },
      description: 'Users, oldest first',
    },
    503: errorResponse('Database not configured'),
  },
});

export const createUserRoute = createRoute({
  method: 'post',
  path: '/',
  tags: ['Users'],
  summary: 'Create a user with roles',
  request: {
    body: {
      content: { 'application/json': { schema: createUserSchema } },
      required: true,
    },
  },
  responses: {
    201: userResponse('Created'),
    400: errorResponse('Invalid user'),
    409: errorResponse('Sign-in name already used'),
    503: errorResponse('Database not configured'),
  },
});

export const updateUserRoute = createRoute({
  method: 'patch',
  path: '/{id}',
  tags: ['Users'],
  summary: 'Change a user name, status or roles',
  description:
    'Roles not in the list are revoked, new ones granted. Revoked users and system accounts cannot change status or roles.',
  request: {
    params: idParamSchema,
    body: {
      content: { 'application/json': { schema: updateUserSchema } },
      required: true,
    },
  },
  responses: {
    200: userResponse('Updated'),
    400: errorResponse('Invalid change'),
    404: errorResponse('Not found'),
    409: errorResponse('User cannot be changed'),
    503: errorResponse('Database not configured'),
  },
});

const usersRoutes = new OpenAPIHono<AppContext>();

usersRoutes.use('*', requireDatabase);
usersRoutes.openapi(listUsersRoute, listUsersHandler);
usersRoutes.openapi(createUserRoute, createUserHandler);
usersRoutes.openapi(updateUserRoute, updateUserHandler);

export default usersRoutes;
