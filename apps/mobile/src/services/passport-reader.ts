import type {
  ChipCloneStatus,
  ChipSignatureStatus,
} from '@photo-check/contracts';

import { env } from '@/lib/env';
import type { MrzKey } from '@/lib/mrz';
import type { MockScenario } from '@/services/settings-storage';

import {
  type ChipReadResult,
  PassportReader,
  type ReadStage,
} from '../../modules/passport-reader';

export type ChipRead = {
  documentNumber: string;
  issuingState: string;
  surname: string;
  givenNames: string;
  nationality: string;
  dateOfBirth: string;
  dateOfExpiry: string;
  portrait: ChipReadResult['portrait'];
  signature: ChipSignatureStatus;
  clone: ChipCloneStatus;
  accessProtocol: ChipReadResult['accessProtocol'];
  durationMs: number;
};

const CSCA_TRUST_STORE: string[] = [];

export function nfcStatus() {
  if (env.mockHardware) {
    return 'mock' as const;
  }
  if (!PassportReader) {
    return 'unavailable' as const;
  }
  if (!PassportReader.isNfcAvailable()) {
    return 'unavailable' as const;
  }
  return PassportReader.isNfcEnabled()
    ? ('ready' as const)
    : ('disabled' as const);
}

function toCloneStatus(
  activeAuth: ChipReadResult['activeAuth'],
): ChipCloneStatus {
  return activeAuth === 'not-supported' ? 'not-supported' : 'not-checked';
}

const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

async function mockRead(
  key: MrzKey,
  scenario: MockScenario,
  onStage: (stage: ReadStage) => void,
): Promise<ChipRead> {
  for (const stage of [
    'connecting',
    'authenticating',
    'reading',
    'verifying',
  ] as const) {
    onStage(stage);
    await wait(450);
  }

  if (scenario === 'no-chip') {
    throw new Error('No chip detected. This passport may not have a chip.');
  }

  onStage('done');
  return {
    documentNumber: key.documentNumber,
    issuingState: 'ETH',
    surname: 'SPECIMEN',
    givenNames: 'ABEBE KEBEDE',
    nationality: 'ETH',
    dateOfBirth: key.dateOfBirth,
    dateOfExpiry: key.dateOfExpiry,
    portrait: null,
    signature: scenario === 'tampered-chip' ? 'failed' : 'verified',
    clone: 'not-checked',
    accessProtocol: 'PACE',
    durationMs: 1800,
  };
}

export async function readChip(
  key: MrzKey,
  scenario: MockScenario,
  onStage: (stage: ReadStage) => void,
): Promise<ChipRead> {
  if (env.mockHardware) {
    return mockRead(key, scenario, onStage);
  }
  if (!PassportReader) {
    throw new Error('Passport reader unavailable on this device.');
  }

  const subscription = PassportReader.addListener('onProgress', ({ stage }) =>
    onStage(stage),
  );
  try {
    const result = await PassportReader.readPassport({
      ...key,
      cscaPem: CSCA_TRUST_STORE,
    });
    return {
      documentNumber: result.documentNumber,
      issuingState: result.issuingState,
      surname: result.surname,
      givenNames: result.givenNames,
      nationality: result.nationality,
      dateOfBirth: result.dateOfBirth,
      dateOfExpiry: result.dateOfExpiry,
      portrait: result.portrait,
      signature: result.signature.status,
      clone: toCloneStatus(result.activeAuth),
      accessProtocol: result.accessProtocol,
      durationMs: result.durationMs,
    };
  } finally {
    subscription.remove();
  }
}

export function cancelChipRead() {
  PassportReader?.cancel();
}
