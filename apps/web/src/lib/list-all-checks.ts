import type { CheckListItem } from '@photo-check/contracts';
import { errorMessage } from './error-message';
import { apiClient } from './openapi-client';

const PAGE_SIZE = 200;

async function listPage(offset: number) {
  const { data, error } = await apiClient.GET('/api/checks', {
    params: { query: { limit: PAGE_SIZE, offset } },
  });
  if (!data) {
    throw new Error(errorMessage(error));
  }
  return data;
}

async function readAll() {
  const first = await listPage(0);
  const items: CheckListItem[] = [...first.items];
  while (items.length < first.total) {
    const page = await listPage(items.length);
    if (page.total !== first.total || page.items.length === 0) {
      return null;
    }
    items.push(...page.items);
  }
  const unique = new Set(items.map((item) => item.id)).size;
  return unique === first.total ? items : null;
}

export async function listAllChecks(): Promise<CheckListItem[]> {
  for (let attempt = 0; attempt < 3; attempt += 1) {
    const items = await readAll();
    if (items) {
      return items;
    }
  }
  throw new Error(
    'Records changed while loading statistics. Please try again.',
  );
}
