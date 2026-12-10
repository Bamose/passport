import {
  type CheckListItem,
  checkListItemSchema,
  needsOverrideReason,
} from '@photo-check/contracts';

import type { CheckListRow } from './check-list-query';

export const toIso = (value: string) => new Date(value).toISOString();

export function toCheckListItem(row: CheckListRow): CheckListItem {
  return checkListItemSchema.parse({
    ...row,
    startedAt: toIso(row.startedAt),
    receivedAt: toIso(row.receivedAt),
    durationMs: row.durationMs ?? 0,
    overridden:
      row.advisory !== null &&
      needsOverrideReason(
        row.advisory as CheckListItem['advisory'],
        row.outcome as CheckListItem['outcome'],
      ),
  });
}
