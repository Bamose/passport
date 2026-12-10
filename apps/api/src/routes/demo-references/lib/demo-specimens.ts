import type { DemoReferenceResponse } from '@photo-check/contracts';

const DEMO_PORTRAIT =
  'iVBORw0KGgoAAAANSUhEUgAAAGAAAACACAIAAAB7vvvtAAABn0lEQVR42u3bzU3DQBAG0KmEMzVRBU3QB+Vx4UIFXDgFsNf2/nhnnzSHyLId+UlJlJlv4uPzS21UIAAECBAgQIAA/dT70/ND7Z7wcNqfV/13fOONAM0MtHFk92F+P3Oh4xAmQIOAdj+D268BLQ906A6A1gPyMw/IX40pgF5e30pqOaBClztIxUQ6Q4xiIpohTDGjTk+jmFSnm1HMq9PHKKbW6WAUs+u0NooEOk2NIodOOyNAI4CG6DQyAtQdaKBOCyNAgG4FNFynuhEgQIAAAQIECFBtoMKrrt8cECBAgHxJAwKkHwQI0BxAphqATFYBSXfIByXIB0mYyShKucpJS9rb1bDts9y2j30xG4eAFCBAgAABAgQIECAEgADpBy3RD9KTNhczehZ/EeIcCnQTnbpGkY+mLlMk1qliFLl1rhtFep2LRrGCzhWjWETntFGso3POKJbSOWEEqCpQAp2jRrGgziEjQJWAkumUGwGqAZRSp9AIEKDWQIl1SowAAQIECBAgQIAAAQIECBAgQPmA9IMAAWoNZKoByGTV6LkR0DeQxcuhdJDWrQAAAABJRU5ErkJggg==';

const specimens: Readonly<Record<string, string>> = {
  'SPECIMEN-001': 'Specimen One',
  'SPECIMEN-002': 'Specimen Two',
};

const simulated = { simulated: true, source: 'simulated-specimen' } as const;

export function lookupDemoReference(specimenId: string): DemoReferenceResponse {
  const displayName = specimens[specimenId];
  if (!displayName) {
    return { ...simulated, status: 'not-found', record: null };
  }
  return {
    ...simulated,
    status: 'found',
    record: {
      specimenId,
      displayName,
      portrait: { mimeType: 'image/png', base64: DEMO_PORTRAIT },
    },
  };
}
