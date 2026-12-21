import {
  IconCloudLock,
  IconDeviceMobile,
  IconFingerprint,
  IconLayoutDashboard,
  IconLink,
  IconListCheck,
  IconPhotoOff,
  IconUserShield,
} from '@tabler/icons-react';

export const ARCHITECTURE = [
  {
    step: '01 / Capture',
    name: 'Officer app',
    icon: IconDeviceMobile,
    text: 'An Android phone scans the MRZ with on-device OCR, reads the chip over NFC with PACE or BAC and checks the issuer signature. MRZ text and document numbers never leave the phone.',
    runs: 'On the officer phone',
  },
  {
    step: '02 / Compare',
    name: 'Verification service',
    icon: IconFingerprint,
    text: 'YuNet finds faces, SFace compares portraits and MiniFASNetV2 checks liveness. These open engines run on our own server, with no cloud face service. Photos are scored and not stored.',
    runs: 'Private server',
  },
  {
    step: '03 / Review',
    name: 'Advisory and audit',
    icon: IconListCheck,
    text: 'Check outcomes become plain reasons and one advisory. Each record keeps the decision, any override reason and the engine, policy and trust store versions, chained by hash to the one before.',
    runs: 'Phone and private server',
  },
  {
    step: '04 / Manage',
    name: 'Supervisor console',
    icon: IconLayoutDashboard,
    text: 'Supervisors review image-free records, suspend devices, manage roles and approve engine, policy and trust store versions. Access controls still need validation before a pilot.',
    runs: 'Web console',
  },
];

export const DATA_POINTS = [
  {
    icon: IconPhotoOff,
    title: 'No images on the server',
    text: 'Portraits go to the verification service for scoring and are not stored. A document is identified only by a SHA-256 reference computed on the phone.',
  },
  {
    icon: IconLink,
    title: 'Hash-chained records',
    text: 'Each audit record carries the hash of the one before it, so edits show up as a break. External checkpoints are planned to prove nothing was cut.',
  },
  {
    icon: IconCloudLock,
    title: 'Hosting in Ethiopia, planned',
    text: 'Images, models, logs and backups are intended to stay in Ethiopia. The prototype runs on a private server; the final location still needs verification.',
  },
  {
    icon: IconUserShield,
    title: 'The officer decides',
    text: 'PassGuard gives advice. It never admits or rejects a traveller, and an override is recorded with its reason.',
  },
];
