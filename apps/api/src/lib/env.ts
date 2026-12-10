export const env = {
  host: process.env.API_HOST ?? '127.0.0.1',
  port: Number(process.env.API_PORT ?? 5688),
  databaseUrl: process.env.DATABASE_URL ?? '',
  webOrigin: process.env.WEB_ORIGIN ?? 'http://127.0.0.1:5699',
  nodeEnv: process.env.NODE_ENV ?? 'development',
  apiKey: process.env.API_KEY ?? '',
  publicUrl: process.env.PUBLIC_URL ?? '',
  faceThreads: Number(process.env.FACE_THREADS ?? 0),
};
