import type {
  CheckLights,
  ChipCloneStatus,
  ChipSignatureStatus,
  Light,
  MorphMode,
  TrustAnchor,
  Verdict,
} from './check';
import type { ReasonCode } from './reason-codes';
import type { FaceScores } from './verify';

export type Thresholds = {
  printedVsChip: number;
  chipVsLive: number;
  printedVsLive: number;
  liveness: number;
  morph: number;
};

export const defaultThresholds: Thresholds = {
  printedVsChip: 0.4,
  chipVsLive: 0.45,
  printedVsLive: 0.4,
  liveness: 0.5,
  morph: 0.5,
};

export type EvaluateInput = {
  signature: ChipSignatureStatus;
  clone: ChipCloneStatus;
  scores: FaceScores;
  morphMode: MorphMode;
  thresholds?: Thresholds;
};

export type Evaluation = {
  trustAnchor: TrustAnchor;
  lights: CheckLights;
  reasonCodes: ReasonCode[];
  verdict: Verdict;
};

function trustAnchorFor(signature: ChipSignatureStatus): TrustAnchor {
  if (signature === 'verified') {
    return 'chip-verified';
  }
  if (signature === 'signed-unanchored') {
    return 'chip-unanchored';
  }
  return 'none';
}

function signatureLight(signature: ChipSignatureStatus): Light {
  switch (signature) {
    case 'verified':
      return 'green';
    case 'signed-unanchored':
    case 'unverifiable':
      return 'amber';
    case 'failed':
      return 'red';
    default:
      return 'grey';
  }
}

function cloneLight(clone: ChipCloneStatus): Light {
  if (clone === 'passed') {
    return 'green';
  }
  if (clone === 'failed') {
    return 'red';
  }
  return 'grey';
}

type MatchLeg = {
  score: number | null;
  threshold: number;
  match: ReasonCode;
  mismatch: ReasonCode;
};

function matchLight(leg: MatchLeg, reasons: ReasonCode[]): Light {
  if (leg.score === null) {
    if (!reasons.includes('COMPARISON_UNAVAILABLE')) {
      reasons.push('COMPARISON_UNAVAILABLE');
    }
    return 'amber';
  }
  if (leg.score >= leg.threshold) {
    reasons.push(leg.match);
    return 'green';
  }
  reasons.push(leg.mismatch);
  return 'red';
}

const signatureReasons: Partial<Record<ChipSignatureStatus, ReasonCode>> = {
  verified: 'CHIP_SIGNATURE_VERIFIED',
  'signed-unanchored': 'CHIP_SIGNED_UNANCHORED',
  unverifiable: 'CHIP_SIGNATURE_UNVERIFIABLE',
  failed: 'CHIP_SIGNATURE_FAILED',
};

function chipLegs(
  chipUsable: boolean,
  scores: FaceScores,
  thresholds: Thresholds,
  reasons: ReasonCode[],
) {
  if (!chipUsable) {
    return { printedVsChip: 'grey', chipVsLive: 'grey' } as const;
  }
  return {
    printedVsChip: matchLight(
      {
        score: scores.printedVsChip,
        threshold: thresholds.printedVsChip,
        match: 'PRINTED_MATCHES_CHIP',
        mismatch: 'PRINTED_MISMATCH_CHIP',
      },
      reasons,
    ),
    chipVsLive: matchLight(
      {
        score: scores.chipVsLive,
        threshold: thresholds.chipVsLive,
        match: 'LIVE_MATCHES_CHIP',
        mismatch: 'LIVE_MISMATCH_CHIP',
      },
      reasons,
    ),
  };
}

function morphLight(
  morphMode: MorphMode,
  chipUsable: boolean,
  score: number | null,
  threshold: number,
  reasons: ReasonCode[],
): Light {
  if (morphMode !== 'advisory' || !chipUsable || score === null) {
    return 'grey';
  }
  if (score >= threshold) {
    reasons.push('MORPH_SUSPECTED');
    return 'amber';
  }
  return 'green';
}

function verdictFor(
  trustAnchor: TrustAnchor,
  lights: CheckLights,
  reasons: ReasonCode[],
): Verdict {
  const anyConcern = Object.values(lights).some(
    (light) => light === 'red' || light === 'amber',
  );
  const clear =
    trustAnchor === 'chip-verified' &&
    !anyConcern &&
    !reasons.includes('LIVENESS_FAILED');
  return clear ? 'clear' : 'review';
}

export function evaluateCheck({
  signature,
  clone,
  scores,
  morphMode,
  thresholds = defaultThresholds,
}: EvaluateInput): Evaluation {
  const reasons: ReasonCode[] = [];
  const trustAnchor = trustAnchorFor(signature);
  const chipUsable = signature !== 'failed' && signature !== 'not-read';
  const signatureReason = signatureReasons[signature];

  if (signatureReason) {
    reasons.push(signatureReason);
  }
  if (clone === 'failed') {
    reasons.push('CHIP_CLONE_FAILED');
  }

  const { printedVsChip, chipVsLive } = chipLegs(
    chipUsable,
    scores,
    thresholds,
    reasons,
  );
  const printedVsLive = matchLight(
    {
      score: scores.printedVsLive,
      threshold: thresholds.printedVsLive,
      match: 'PRINTED_MATCHES_LIVE',
      mismatch: 'PRINTED_MISMATCH_LIVE',
    },
    reasons,
  );

  if (trustAnchor === 'none') {
    reasons.push('NO_TRUSTED_REFERENCE');
  }
  if (scores.liveness !== null && scores.liveness < thresholds.liveness) {
    reasons.push('LIVENESS_FAILED');
  }

  const lights: CheckLights = {
    signature: signatureLight(signature),
    clone: cloneLight(clone),
    printedVsChip,
    chipVsLive,
    printedVsLive,
    morph: morphLight(
      morphMode,
      chipUsable,
      scores.morphDifferential,
      thresholds.morph,
      reasons,
    ),
  };

  return {
    trustAnchor,
    lights,
    reasonCodes: reasons,
    verdict: verdictFor(trustAnchor, lights, reasons),
  };
}
