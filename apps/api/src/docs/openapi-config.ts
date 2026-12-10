import { env } from '@/lib/env';

export const openApiConfig = {
  openapi: '3.0.0',
  info: {
    title: 'Photo Check API',
    version: '0.1.0',
    description:
      'On-premise API for real-time passport photo verification: face scoring and the image-free audit log.',
  },
  servers: [{ url: `http://127.0.0.1:${env.port}`, description: 'Local' }],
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
