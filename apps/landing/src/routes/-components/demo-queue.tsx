import { DEMO_CASES } from './demo-data';

export function caseRef(index: number) {
  return `SPC-${String(index + 1).padStart(4, '0')}`;
}

type DemoQueueProps = {
  selected: number;
  done: number[];
  onSelect: (index: number) => void;
};

export function DemoQueue({ selected, done, onSelect }: DemoQueueProps) {
  const open = DEMO_CASES.length - done.length;

  return (
    <aside className="min-w-0 border-border border-b bg-muted/40 lg:border-r lg:border-b-0">
      <div className="flex items-center justify-between px-4 pt-4 pb-3 sm:px-5">
        <p className="font-semibold text-sm">Inspection queue</p>
        <span className="rounded-md bg-background px-2 py-0.5 font-mono text-[11px] text-muted-foreground">
          {open} open
        </span>
      </div>
      <ul className="no-scrollbar flex gap-2 overflow-x-auto px-4 pb-4 sm:px-5 lg:flex-col lg:gap-0 lg:overflow-visible lg:px-0 lg:pb-2">
        {DEMO_CASES.map((item, index) => {
          const active = index === selected;
          const finished = done.includes(index);
          return (
            <li className="shrink-0 lg:shrink" key={item.name}>
              <button
                aria-current={active ? 'true' : undefined}
                className={`relative flex w-full items-center gap-3 rounded-lg border px-3 py-2 text-left transition-colors lg:rounded-none lg:border-0 lg:px-5 lg:py-3 ${active ? 'border-primary bg-background lg:bg-accent' : 'border-border bg-background hover:bg-accent/60 lg:bg-transparent'}`}
                onClick={() => onSelect(index)}
                type="button"
              >
                {active ? (
                  <span
                    aria-hidden="true"
                    className="absolute inset-y-0 left-0 hidden w-[3px] bg-primary lg:block"
                  />
                ) : null}
                <span className="min-w-0 flex-1">
                  <span className="block font-mono text-[10px] text-muted-foreground tracking-[0.08em]">
                    {caseRef(index)}
                  </span>
                  <span className="block whitespace-nowrap font-medium text-sm lg:truncate">
                    {item.name}
                  </span>
                </span>
                <span
                  className={`hidden rounded px-1.5 py-0.5 font-medium text-[10px] lg:inline ${finished ? 'bg-clear/12 text-clear' : 'bg-background text-muted-foreground'}`}
                >
                  {finished ? 'Done' : 'Open'}
                </span>
              </button>
            </li>
          );
        })}
      </ul>
      <p className="hidden px-5 pt-2 pb-5 text-muted-foreground text-xs leading-relaxed lg:block">
        Every case is fictional. Recorded decisions stay in this page session
        and appear in the supervisor workspace.
      </p>
    </aside>
  );
}
