import type { z } from 'zod';

import {
  type CreateCheck,
  checkFieldsSchema,
  needsOverrideReason,
} from './check';
import { evaluateCheck } from './verdict';

function matchesPolicy(record: CreateCheck) {
  const evaluation = evaluateCheck(record);
  const lightKeys = Object.keys(evaluation.lights) as Array<
    keyof typeof evaluation.lights
  >;
  return (
    evaluation.trustAnchor === record.trustAnchor &&
    evaluation.verdict === record.verdict &&
    lightKeys.every((key) => evaluation.lights[key] === record.lights[key]) &&
    evaluation.reasonCodes.join() === record.reasonCodes.join()
  );
}

function checkPolicy(record: CreateCheck, ctx: z.RefinementCtx) {
  if (!matchesPolicy(record)) {
    ctx.addIssue({
      code: 'custom',
      path: ['verdict'],
      message: 'Advisory does not match the scores under the current policy',
    });
  }
  const required = needsOverrideReason(record.verdict, record.decision);
  if (required && !record.overrideReasonCode) {
    ctx.addIssue({
      code: 'custom',
      path: ['overrideReasonCode'],
      message: 'Required when the decision differs from the advisory',
    });
  }
  if (!required && record.overrideReasonCode) {
    ctx.addIssue({
      code: 'custom',
      path: ['overrideReasonCode'],
      message: 'Only allowed when the decision differs from the advisory',
    });
  }
}

export const createCheckSchema = checkFieldsSchema.superRefine(checkPolicy);
