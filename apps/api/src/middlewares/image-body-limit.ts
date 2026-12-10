import { bodyLimit } from 'hono/body-limit';
import { MAX_IMAGE_BODY_BYTES } from '@/constants/body-limit';

export const imageBodyLimit = bodyLimit({ maxSize: MAX_IMAGE_BODY_BYTES });
