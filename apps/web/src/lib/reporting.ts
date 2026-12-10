import type { CheckListItem } from '@photo-check/contracts';

export type ReportRow = {
  section: string;
  measure: string;
  category: string;
  value: string | number;
  denominator?: number;
  unit?: string;
  note?: string;
};

export function percentile(values: number[], p: number): number | null {
  if (!values.length) {
    return null;
  }
  const sorted = [...values].sort((a, b) => a - b);
  return sorted[Math.max(0, Math.ceil(p * sorted.length) - 1)] ?? null;
}

function groupedRows(
  section: string,
  measure: string,
  categories: readonly string[],
  records: readonly CheckListItem[],
  select: (record: CheckListItem) => string,
): ReportRow[] {
  return categories.map((category) => ({
    section,
    measure,
    category,
    value: records.filter((record) => select(record) === category).length,
    denominator: records.length,
    unit: 'checks',
  }));
}

export function buildPilotReport(
  records: readonly CheckListItem[],
  generatedAt: Date,
): ReportRow[] {
  const count = records.length;
  const rows: ReportRow[] = [
    {
      section: 'metadata',
      measure: 'report status',
      category: '',
      value: 'Prototype only',
      note: 'Records may include simulated checks. This report is not an approved pilot report.',
    },
    {
      section: 'metadata',
      measure: 'generated UTC',
      category: '',
      value: generatedAt.toISOString(),
    },
    {
      section: 'metadata',
      measure: 'coverage',
      category: '',
      value: 'Server-received completed checks',
      note: 'Device-only pending records, failed attempts and cancelled checks are excluded.',
    },
    {
      section: 'metadata',
      measure: 'detection and false-alarm rates',
      category: '',
      value: 'Unavailable',
      note: 'Attack categories, ground truth, eligible denominators and outcomes are not recorded.',
    },
    {
      section: 'metadata',
      measure: 'engine mode',
      category: '',
      value: 'Demonstration or pilot, from the registered model versions',
      note: 'A pilot mode record does not by itself establish an evaluated model or real verification.',
    },
    {
      section: 'summary',
      measure: 'completed checks',
      category: '',
      value: count,
      unit: 'checks',
    },
  ];
  for (const [label, p] of [
    ['p50', 0.5],
    ['p95', 0.95],
  ] as const) {
    const ms = percentile(
      records.map((record) => record.durationMs),
      p,
    );
    rows.push({
      section: 'timing',
      measure: 'start to result',
      category: label,
      value: ms === null ? 'Unavailable' : Number((ms / 1000).toFixed(3)),
      denominator: count,
      unit: 'seconds',
      note: 'Completed server records only; excludes acquisition failures, cancelled checks and other missing attempts.',
    });
  }
  rows.push(
    ...groupedRows(
      'reference',
      'reference type',
      ['chip', 'simulated_record', 'none'],
      records,
      (r) => r.referenceType,
    ),
    ...groupedRows(
      'reference',
      'reference trust',
      ['verified', 'unverified', 'failed', 'not_checked'],
      records,
      (r) => r.referenceTrust,
    ),
    ...groupedRows(
      'reference',
      'chip signature status',
      ['verified', 'unverified', 'failed', 'not_checked'],
      records,
      (r) => r.chipSignatureStatus,
    ),
    ...groupedRows(
      'outcomes',
      'advisory',
      ['clear', 'review'],
      records,
      (r) => r.advisory,
    ),
    ...groupedRows(
      'outcomes',
      'officer outcome',
      ['admit', 'refer'],
      records,
      (r) => r.outcome,
    ),
    ...groupedRows(
      'outcomes',
      'officer override',
      ['overridden', 'followed advisory'],
      records,
      (r) => (r.overridden ? 'overridden' : 'followed advisory'),
    ),
    ...groupedRows(
      'engine',
      'mode',
      ['demonstration', 'pilot'],
      records,
      (r) => r.mode,
    ),
  );
  const safeVersion = ({ engineVersion, id }: CheckListItem) =>
    engineVersion &&
    /^[A-Za-z0-9][A-Za-z0-9._-]{0,39}$/.test(engineVersion) &&
    engineVersion !== id
      ? engineVersion
      : '(unavailable)';
  const versions = [...new Set(records.map(safeVersion))].sort();
  rows.push(
    ...groupedRows('engine', 'engine version', versions, records, safeVersion),
  );
  rows.push({
    section: 'metadata',
    measure: 'configuration versions',
    category: '',
    value: 'Recorded per check',
    note: 'Policy and trust store versions are stored with each check; see the check detail.',
  });
  return rows;
}

function csvCell(input: string | number | undefined): string {
  let value = input === undefined ? '' : String(input);
  if (/^[\s]*[=+\-@]/.test(value)) {
    value = `'${value}`;
  }
  return `"${value.replace(/"/g, '""')}"`;
}

export function pilotReportCsv(rows: readonly ReportRow[]): string {
  const header = [
    'section',
    'measure',
    'category',
    'value',
    'denominator',
    'unit',
    'note',
  ];
  return [
    header.map(csvCell).join(','),
    ...rows.map((row) =>
      [
        row.section,
        row.measure,
        row.category,
        row.value,
        row.denominator,
        row.unit,
        row.note,
      ]
        .map(csvCell)
        .join(','),
    ),
  ].join('\r\n');
}
