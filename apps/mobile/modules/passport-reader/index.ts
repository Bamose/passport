import { type NativeModule, requireOptionalNativeModule } from 'expo';

export type ReadStage =
  | 'waiting'
  | 'connecting'
  | 'authenticating'
  | 'reading'
  | 'verifying'
  | 'done';

export type ReadPassportOptions = {
  documentNumber: string;
  dateOfBirth: string;
  dateOfExpiry: string;
  cscaPem?: string[];
  timeoutMs?: number;
};

export type ChipReadResult = {
  documentNumber: string;
  issuingState: string;
  nationality: string;
  surname: string;
  givenNames: string;
  dateOfBirth: string;
  dateOfExpiry: string;
  sex: string;
  portrait: { base64: string; mimeType: 'image/jpeg' | 'image/jp2' } | null;
  accessProtocol: 'PACE' | 'BAC';
  signature: {
    status: 'verified' | 'signed-unanchored' | 'failed';
    hashesMatch: boolean;
    signatureValid: boolean;
    chainValid: boolean;
    digestAlgorithm: string;
    signerSubject: string | null;
  };
  activeAuth: 'not-checked' | 'not-supported';
  durationMs: number;
};

type PassportReaderEvents = {
  onProgress: (event: { stage: ReadStage }) => void;
};

declare class PassportReaderModule extends NativeModule<PassportReaderEvents> {
  isNfcAvailable(): boolean;
  isNfcEnabled(): boolean;
  readPassport(options: ReadPassportOptions): Promise<ChipReadResult>;
  cancel(): void;
}

export const PassportReader =
  requireOptionalNativeModule<PassportReaderModule>('PassportReader');
