import { DEMO_ADMIN_SUBJECT } from '@/constants/pilot-references';
import type { Database, Transaction } from '@/db';
import { findDemoUserId } from './find-demo-user-id';

export async function findApproverId(db: Database | Transaction) {
  const id = await findDemoUserId(db, DEMO_ADMIN_SUBJECT);
  if (!id) {
    throw new Error('Reference data missing: run db:seed');
  }
  return id;
}
