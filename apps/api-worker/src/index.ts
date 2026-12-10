export default {
  fetch(request, env) {
    const url = new URL(request.url);
    const origin = new URL(env.ORIGIN_URL);
    url.protocol = origin.protocol;
    url.host = origin.host;
    return fetch(new Request(url, request));
  },
  async scheduled(_controller, env) {
    await fetch(new URL('/api/health', env.ORIGIN_URL));
  },
} satisfies ExportedHandler<Env>;
