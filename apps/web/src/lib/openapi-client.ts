import createFetchClient from 'openapi-fetch';
import type { paths } from '@/data/openapi';
import { accessKey } from './access-key';

export const apiUrl = (
  import.meta.env.VITE_API_URL ?? 'http://127.0.0.1:5688'
).replace(/\/$/, '');

export const apiClient = createFetchClient<paths>({ baseUrl: apiUrl });

apiClient.use({
  onRequest({ request }) {
    const key = accessKey.get();
    if (key) {
      request.headers.set('x-api-key', key);
    }
    return request;
  },
  onResponse({ response }) {
    if (response.status === 401 && accessKey.get()) {
      accessKey.set('');
    }
    return response;
  },
});
