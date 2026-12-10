import { z } from 'zod';

import { imagePayloadSchema } from './verify';

export const demoReferenceRequestSchema = z.strictObject({
  specimenId: z.string().regex(/^SPECIMEN-[A-Z0-9]{1,16}$/),
});

const demoReferenceBase = {
  simulated: z.literal(true),
  source: z.literal('simulated-specimen'),
};

export const demoReferenceResponseSchema = z.discriminatedUnion('status', [
  z.object({
    ...demoReferenceBase,
    status: z.literal('found'),
    record: z.object({
      specimenId: z.string(),
      displayName: z.string(),
      portrait: imagePayloadSchema,
    }),
  }),
  z.object({
    ...demoReferenceBase,
    status: z.literal('not-found'),
    record: z.null(),
  }),
]);

export const demoReferenceUnavailableSchema = z.object({
  ...demoReferenceBase,
  status: z.literal('unavailable'),
  message: z.string(),
});

export const demoReferenceCompareRequestSchema =
  demoReferenceRequestSchema.extend({
    pagePhoto: imagePayloadSchema,
    livePhoto: imagePayloadSchema,
  });

export const demoReferenceCompareResponseSchema = z.discriminatedUnion(
  'status',
  [
    z.object({
      ...demoReferenceBase,
      status: z.literal('compared'),
      specimenId: z.string(),
      engine: z.object({ mode: z.literal('mock'), version: z.string() }),
      scores: z.object({
        printedVsReference: z.number().min(0).max(1).nullable(),
        referenceVsLive: z.number().min(0).max(1).nullable(),
        printedVsLive: z.number().min(0).max(1).nullable(),
      }),
    }),
    z.object({ ...demoReferenceBase, status: z.literal('not-found') }),
  ],
);

export type DemoReferenceRequest = z.infer<typeof demoReferenceRequestSchema>;
export type DemoReferenceResponse = z.infer<typeof demoReferenceResponseSchema>;
export type DemoReferenceCompareRequest = z.infer<
  typeof demoReferenceCompareRequestSchema
>;
export type DemoReferenceCompareResponse = z.infer<
  typeof demoReferenceCompareResponseSchema
>;
