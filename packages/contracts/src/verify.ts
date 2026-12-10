import { z } from 'zod';

export const imagePayloadSchema = z.object({
  base64: z.string().min(1),
  mimeType: z.enum(['image/jpeg', 'image/png', 'image/jp2']),
});

export const verifyRequestSchema = z.object({
  chipPortrait: imagePayloadSchema.nullable(),
  pagePhoto: imagePayloadSchema,
  livePhoto: imagePayloadSchema,
});

const scoreSchema = z.number().min(0).max(1).nullable();

export const faceScoresSchema = z.object({
  printedVsChip: scoreSchema,
  chipVsLive: scoreSchema,
  printedVsLive: scoreSchema,
  liveness: scoreSchema,
  morphDifferential: scoreSchema,
  morphSingle: scoreSchema,
});

export const verifyResponseSchema = z.object({
  scores: faceScoresSchema,
  chipPortraitJpeg: z.string().nullable(),
  engine: z.object({
    version: z.string(),
    mode: z.enum(['mock', 'onnx']),
  }),
  timingsMs: z.object({ total: z.number().nonnegative() }),
});

export type ImagePayload = z.infer<typeof imagePayloadSchema>;
export type VerifyRequest = z.infer<typeof verifyRequestSchema>;
export type FaceScores = z.infer<typeof faceScoresSchema>;
export type VerifyResponse = z.infer<typeof verifyResponseSchema>;
