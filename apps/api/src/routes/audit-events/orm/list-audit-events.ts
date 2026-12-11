import { desc, eq } from 'drizzle-orm';

import { dbAdmin } from '@/db';
import { auditEventsInPhotoCheck, usersInPhotoCheck } from '@/db/schema';
import { metaValue } from '@/routes/shared/meta-value';
import { userName } from '@/routes/shared/user-name';
import type { ListAuditEventsQuery } from '../audit-events.schema';

export const listAuditEvents = async ({
  deviceId,
  limit,
  offset,
}: ListAuditEventsQuery) =>
  await dbAdmin(async (db) => {
    const where = deviceId
      ? eq(auditEventsInPhotoCheck.deviceId, deviceId)
      : undefined;
    const [rows, total] = await Promise.all([
      db
        .select({
          event: auditEventsInPhotoCheck,
          actor: {
            subject: usersInPhotoCheck.subject,
            meta: usersInPhotoCheck.meta,
          },
        })
        .from(auditEventsInPhotoCheck)
        .innerJoin(
          usersInPhotoCheck,
          eq(usersInPhotoCheck.id, auditEventsInPhotoCheck.actorId),
        )
        .where(where)
        .orderBy(
          desc(auditEventsInPhotoCheck.receivedAt),
          desc(auditEventsInPhotoCheck.sequenceNo),
        )
        .limit(limit)
        .offset(offset),
      db.$count(auditEventsInPhotoCheck, where),
    ]);
    return {
      total,
      items: rows.map(({ event, actor }) => ({
        id: event.id,
        deviceId: event.deviceId,
        sequenceNo: event.sequenceNo,
        eventType: event.eventType,
        checkId: event.checkId,
        actor: userName(actor) ?? actor.subject,
        occurredAt: event.occurredAt,
        receivedAt: event.receivedAt,
        eventHash: event.eventHash,
        chainContinuous:
          metaValue<string | null>(event.meta, 'clientPreviousHash', null) ===
          event.previousHash,
      })),
    };
  });
