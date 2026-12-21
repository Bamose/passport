import type { SignalTone } from '@/components/signal';

export type ProofCheck = {
  title: string;
  tone: SignalTone;
  status: string;
  meaning: string;
  limit: string;
  test: string;
};

export const PROOF_CHECKS: ProofCheck[] = [
  {
    title: 'Printed portrait',
    tone: 'review',
    status: 'Running, test pending',
    meaning:
      'Compares the portrait captured from the data page with the portrait read from the chip. A mismatch is a reason for further inspection.',
    limit:
      'A face comparison cannot prove the printed image was not edited. A dedicated alteration check is still needed.',
    test: 'Measure correct referrals on specimen swaps and alterations, including poor capture, and report genuine referrals separately.',
  },
  {
    title: 'Chip authenticity',
    tone: 'none',
    status: 'Trust store empty',
    meaning:
      'Establishes that the chip data was signed by a trusted issuing authority and has not been changed since.',
    limit:
      'Passive authentication runs on the phone, but no approved issuer certificates are loaded, so the signature cannot be anchored to a country.',
    test: 'Use approved genuine and invalid specimens, and check that untrusted evidence can never produce a clear advisory.',
  },
  {
    title: 'Traveller match',
    tone: 'review',
    status: 'Running, test pending',
    meaning:
      'Compares the live face of the traveller with the chip portrait, as one part of identity verification.',
    limit:
      'A biometric match does not prove the document is authentic. Accuracy and thresholds still need evaluation.',
    test: 'Report matching errors on authorised specimen data across capture conditions and relevant demographic groups.',
  },
  {
    title: 'Liveness',
    tone: 'review',
    status: 'Running, test pending',
    meaning:
      'Assesses whether the camera sees a live person rather than a photo or screen held up to it.',
    limit:
      'The engine is integrated, but its performance has not been validated. It says nothing about the document portrait.',
    test: 'Evaluate on approved presentation attack material and bona fide captures, and report capture failures.',
  },
  {
    title: 'Morph detection',
    tone: 'none',
    status: 'Not checked yet',
    meaning:
      'Assesses whether the passport portrait blends two faces, using a comparison-based detector with a trusted reference.',
    limit:
      'No approved morph model exists in the prototype. Every result reports morph as not checked, never a fake score.',
    test: 'Evaluate on separate test sets with unseen morph methods, and report detections and false referrals with uncertainty.',
  },
  {
    title: 'Image alteration',
    tone: 'none',
    status: 'In development',
    meaning:
      'Assesses whether the printed portrait shows signs of edits that warrant a closer look at the document.',
    limit:
      'A dedicated image integrity check is not built. Visual review by the officer remains necessary.',
    test: 'Use genuine and altered specimens from an authorised evaluation and report results by alteration type.',
  },
  {
    title: 'Officer and audit',
    tone: 'clear',
    status: 'Working in prototype',
    meaning:
      'Shows each result separately, records the officer decision with any override reason and makes image-free records available to supervisors.',
    limit:
      'Operational access control, audit integrity and retention still need verification against the agreed policy.',
    test: 'Test missing evidence, overrides, permissions, version records and audit recovery.',
  },
];
