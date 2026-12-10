import { Scalar } from '@scalar/hono-api-reference';

export const scalarHandler = Scalar({
  url: '/api/openapi.json',
  theme: 'saturn',
  pageTitle: 'Photo Check API Reference',
});
