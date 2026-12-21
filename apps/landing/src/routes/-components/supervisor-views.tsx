import type { ReactNode } from 'react';
import { SignalPill, type SignalTone } from '@/components/signal';
import type { DemoRecord } from './demo-records';

const DEVICES: [string, string, SignalTone, string][] = [
  ['Specimen phone A', 'Officer', 'clear', 'Active'],
  ['Review station', 'Supervisor', 'clear', 'Active'],
  ['Specimen phone B', 'Officer', 'fail', 'Suspended'],
];

const MODELS: [string, string, SignalTone, string][] = [
  ['YuNet', 'Face detection', 'review', 'Evaluation pending'],
  ['SFace', 'Face matching', 'review', 'Evaluation pending'],
  ['MiniFASNetV2', 'Liveness', 'review', 'Evaluation pending'],
  ['Issuer trust store', 'Chip authenticity', 'none', 'Empty'],
  ['Morph detection', 'Morph', 'none', 'No approved model'],
  ['Advisory policy', 'Thresholds', 'review', 'Placeholder values'],
];

function Table({ head, rows }: { head: string[]; rows: ReactNode[][] }) {
  return (
    <div className="-mx-4 overflow-x-auto px-4 sm:mx-0 sm:px-0">
      <table className="w-full min-w-[30rem] text-left text-sm">
        <thead>
          <tr className="border-border border-b text-muted-foreground text-xs">
            {head.map((cell) => (
              <th className="py-2 pr-4 font-medium" key={cell} scope="col">
                {cell}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-border">
          {rows.map((row, index) => (
            <tr key={String(index)}>
              {row.map((cell, cellIndex) => (
                <td className="py-2.5 pr-4" key={String(cellIndex)}>
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function RecordsTable({ records }: { records: DemoRecord[] }) {
  if (records.length === 0) {
    return (
      <p className="rounded-xl border border-border border-dashed p-5 text-center text-muted-foreground text-sm">
        No records yet. Complete a case in the officer demo to add one.
      </p>
    );
  }
  return (
    <Table
      head={['Case', 'Advisory', 'Officer action', 'Override reason', 'Time']}
      rows={records.map((record) => [
        record.caseName,
        <SignalPill key="a" label="Review" tone="review" />,
        record.action,
        <span className="text-muted-foreground" key="r">
          {record.reason ?? 'None'}
        </span>,
        <span className="font-mono text-xs" key="t">
          {record.time}
        </span>,
      ])}
    />
  );
}

export function OverviewView({ records }: { records: DemoRecord[] }) {
  const stats = [
    ['Checks recorded', records.length],
    [
      'Referred to secondary',
      records.filter((item) => item.action !== 'Admit').length,
    ],
    ['Overrides with reason', records.filter((item) => item.reason).length],
  ] as const;
  return (
    <div className="space-y-5">
      <dl className="grid grid-cols-3 gap-2 sm:gap-3">
        {stats.map(([label, value]) => (
          <div
            className="rounded-xl border border-border bg-background p-3 sm:p-4"
            key={label}
          >
            <dd className="font-semibold text-2xl tracking-tight sm:text-3xl">
              {value}
            </dd>
            <dt className="mt-1 text-[11px] text-muted-foreground leading-tight sm:text-xs">
              {label}
            </dt>
          </div>
        ))}
      </dl>
      <RecordsTable records={records} />
    </div>
  );
}

export function DevicesView() {
  return (
    <Table
      head={['Device', 'Role', 'Access']}
      rows={DEVICES.map(([name, role, tone, label]) => [
        name,
        role,
        <SignalPill key="s" label={label} tone={tone} />,
      ])}
    />
  );
}

export function ModelsView() {
  return (
    <Table
      head={['Component', 'Purpose', 'Status']}
      rows={MODELS.map(([name, purpose, tone, label]) => [
        <span className="font-medium" key="n">
          {name}
        </span>,
        purpose,
        <SignalPill key="s" label={label} tone={tone} />,
      ])}
    />
  );
}
