import { asc, desc, eq } from 'drizzle-orm';

import { dbAdmin } from '@/db';
import { modelVersionsInPhotoCheck, usersInPhotoCheck } from '@/db/schema';
import { userName } from '@/routes/shared/user-name';

export const listModelVersions = async (id?: string) =>
  await dbAdmin(async (db) => {
    const rows = await db
      .select({
        model: modelVersionsInPhotoCheck,
        approver: {
          subject: usersInPhotoCheck.subject,
          meta: usersInPhotoCheck.meta,
        },
      })
      .from(modelVersionsInPhotoCheck)
      .leftJoin(
        usersInPhotoCheck,
        eq(usersInPhotoCheck.id, modelVersionsInPhotoCheck.approvedBy),
      )
      .where(id ? eq(modelVersionsInPhotoCheck.id, id) : undefined)
      .orderBy(
        desc(modelVersionsInPhotoCheck.createdAt),
        asc(modelVersionsInPhotoCheck.purpose),
      );
    return rows.map(({ model, approver }) => ({
      id: model.id,
      modelName: model.modelName,
      version: model.version,
      purpose: model.purpose as 'face_match' | 'liveness' | 'morph' | 'quality',
      artifactSha256: model.artifactSha256,
      simulated: model.simulated,
      approvedAt: model.approvedAt,
      approvedBy: userName(approver),
      createdAt: model.createdAt,
    }));
  });
