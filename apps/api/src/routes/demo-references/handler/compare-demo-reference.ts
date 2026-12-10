import type { RouteHandler } from '@hono/zod-openapi';
import { env } from '@/lib/env';
import { mockScore } from '@/lib/face-engine/mock-engine';
import type { AppContext } from '@/types/context';
import type { compareDemoReferenceRoute } from '../demo-references.route';
import { lookupDemoReference } from '../lib/demo-specimens';
import { demoUnavailable } from '../lib/demo-unavailable';

const simulated = { simulated: true, source: 'simulated-specimen' } as const;

export const compareDemoReferenceHandler: RouteHandler<
  typeof compareDemoReferenceRoute,
  AppContext
> = async (c) => {
  if (env.nodeEnv === 'production') {
    return c.json(
      demoUnavailable(
        'Simulated specimen comparisons are disabled in production.',
      ),
      403,
    );
  }
  const { specimenId, pagePhoto, livePhoto } = c.req.valid('json');
  const reference = lookupDemoReference(specimenId);
  if (reference.status === 'not-found') {
    return c.json({ ...simulated, status: 'not-found' } as const, 200);
  }
  const response = await mockScore({
    chipPortrait: reference.record.portrait,
    pagePhoto,
    livePhoto,
  });
  return c.json(
    {
      ...simulated,
      status: 'compared',
      specimenId,
      engine: { mode: 'mock', version: response.engine.version },
      scores: {
        printedVsReference: response.scores.printedVsChip,
        referenceVsLive: response.scores.chipVsLive,
        printedVsLive: response.scores.printedVsLive,
      },
    } as const,
    200,
  );
};
