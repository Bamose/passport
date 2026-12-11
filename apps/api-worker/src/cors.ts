const ALLOWED_HEADERS = 'content-type, x-api-key';
const ALLOWED_METHODS = 'GET, POST, PATCH, PUT, DELETE, OPTIONS';

export const allowedOrigin = (request: Request, allowed: string) => {
  const origin = request.headers.get('origin');
  return origin && allowed.split(',').includes(origin) ? origin : null;
};

export const preflight = (origin: string) =>
  new Response(null, {
    status: 204,
    headers: {
      'access-control-allow-origin': origin,
      'access-control-allow-headers': ALLOWED_HEADERS,
      'access-control-allow-methods': ALLOWED_METHODS,
      'access-control-max-age': '86400',
      vary: 'origin',
    },
  });

export function withCors(response: Response, origin: string) {
  const headers = new Headers(response.headers);
  headers.set('access-control-allow-origin', origin);
  headers.append('vary', 'origin');
  return new Response(response.body, {
    status: response.status,
    statusText: response.statusText,
    headers,
  });
}
