import { allowedOrigin, preflight, withCors } from './cors';

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const origin = new URL(env.ORIGIN_URL);
    const corsOrigin = allowedOrigin(request, env.ALLOWED_ORIGINS);
    if (corsOrigin && request.method === 'OPTIONS') {
      return preflight(corsOrigin);
    }
    url.protocol = origin.protocol;
    url.host = origin.host;
    const response = await fetch(new Request(url, request));
    return corsOrigin ? withCors(response, corsOrigin) : response;
  },
  async scheduled(_controller, env) {
    await fetch(new URL('/api/health', env.ORIGIN_URL));
  },
} satisfies ExportedHandler<Env>;
