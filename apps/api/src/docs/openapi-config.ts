import { env } from '@/lib/env';

const localServer = {
  url: `http://127.0.0.1:${env.port}`,
  description: 'Local',
};

export const openApiConfig = {
  openapi: '3.0.0',
  info: {
    title: 'Photo Check API',
    version: '0.1.0',
    description:
      'API for real-time passport photo verification: face scoring and the image-free audit log. When an API key is configured, send it in the x-api-key header.',
  },
  servers: env.publicUrl
    ? [{ url: env.publicUrl, description: 'Hosted' }, localServer]
    : [localServer],
  security: [{ apiKey: [] }],
  tags: [
    {
      name: 'Verify',
      description: 'Face comparison, liveness and morph scoring',
    },
    { name: 'Checks', description: 'Officer decisions (audit log)' },
    { name: 'Demonstration', description: 'Simulated specimen references' },
    { name: 'Health', description: 'Service status' },
  ],
};
