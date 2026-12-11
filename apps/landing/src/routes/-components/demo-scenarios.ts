export type DemoLight = 'pass' | 'review' | 'fail' | 'none';

export type DemoScenario = {
  name: string;
  verdict: 'clear' | 'review';
  anchor: string;
  seconds: string;
  differs: 'print' | 'live' | null;
  lights: DemoLight[];
};

export const DEMO_CHECKS = [
  'Chip signature',
  'Printed photo ↔ chip',
  'Traveller ↔ chip',
  'Morph check',
];

export const DEMO_SCENARIOS: DemoScenario[] = [
  {
    name: 'Genuine',
    verdict: 'clear',
    anchor: 'Chip photo, signature verified',
    seconds: '2.1',
    differs: null,
    lights: ['pass', 'pass', 'pass', 'none'],
  },
  {
    name: 'Photo swap',
    verdict: 'review',
    anchor: 'Printed photo differs from the chip',
    seconds: '2.4',
    differs: 'print',
    lights: ['pass', 'fail', 'pass', 'none'],
  },
  {
    name: 'Impostor',
    verdict: 'review',
    anchor: 'Traveller differs from the chip photo',
    seconds: '2.3',
    differs: 'live',
    lights: ['pass', 'pass', 'fail', 'none'],
  },
  {
    name: 'Unknown issuer',
    verdict: 'review',
    anchor: 'Chip photo, issuer certificate missing',
    seconds: '2.4',
    differs: null,
    lights: ['review', 'pass', 'pass', 'none'],
  },
];
