import { IconArrowDown } from '@tabler/icons-react';

const records = [
  {
    seq: 41,
    advisory: 'clear',
    decision: 'admit',
    reason: 'none',
    prev: '9f2c…a71e',
    hash: '3b08…d4c2',
  },
  {
    seq: 42,
    advisory: 'review',
    decision: 'admit',
    reason: 'DOCUMENT_INSPECTED',
    prev: '3b08…d4c2',
    hash: 'c51a…07f9',
  },
];

export function AuditChain() {
  return (
    <figure className="rounded-xl border border-border bg-card p-5">
      <p className="font-medium text-sm">What the server receives</p>
      <ol className="mt-4 space-y-2 font-mono text-xs">
        {records.map((record, index) => (
          <li key={record.seq}>
            {index > 0 ? (
              <IconArrowDown
                aria-hidden="true"
                className="mx-auto mb-2 text-muted-foreground"
                size={14}
              />
            ) : null}
            <dl className="grid grid-cols-[auto_1fr] gap-x-4 gap-y-1 rounded-lg border border-border bg-muted/50 p-3">
              <dt className="text-muted-foreground">sequence</dt>
              <dd>{record.seq}</dd>
              <dt className="text-muted-foreground">advisory</dt>
              <dd>{record.advisory}</dd>
              <dt className="text-muted-foreground">decision</dt>
              <dd>{record.decision}</dd>
              <dt className="text-muted-foreground">override</dt>
              <dd className="break-all">{record.reason}</dd>
              <dt className="text-muted-foreground">documentRef</dt>
              <dd>sha256…</dd>
              <dt className="text-muted-foreground">previous</dt>
              <dd className="text-primary">{record.prev}</dd>
              <dt className="text-muted-foreground">hash</dt>
              <dd>{record.hash}</dd>
            </dl>
          </li>
        ))}
      </ol>
      <figcaption className="mt-4 text-muted-foreground text-xs">
        Illustrative, shortened fields. No photo, name, MRZ or document number
        appears in any record.
      </figcaption>
    </figure>
  );
}
