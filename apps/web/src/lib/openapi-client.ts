import createFetchClient from 'openapi-fetch';
import type { paths } from '@/data/openapi';

export const apiUrl = (
  import.meta.env.VITE_API_URL ?? 'http://127.0.0.1:5688'
).replace(/\/$/, '');

export const apiClient = createFetchClient<paths>({ baseUrl: apiUrl });
