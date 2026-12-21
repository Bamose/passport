import {
  IconArrowUpRight,
  IconDeviceMobile,
  IconFileText,
  IconLayoutDashboard,
  IconStack2,
} from '@tabler/icons-react';
import { type ReactNode, useState } from 'react';
import { LinkButton } from '@/components/link-button';
import { Section } from '@/components/section';
import { supervisorUrl } from '@/lib/env';
import { useDemoRecords } from './demo-records';
import {
  DevicesView,
  ModelsView,
  OverviewView,
  RecordsTable,
} from './supervisor-views';

const TABS = [
  { id: 'overview', label: 'Overview', icon: IconLayoutDashboard },
  { id: 'records', label: 'Decision records', icon: IconFileText },
  { id: 'devices', label: 'Device access', icon: IconDeviceMobile },
  { id: 'models', label: 'Models and policies', icon: IconStack2 },
] as const;

type TabId = (typeof TABS)[number]['id'];

const POINTS = [
  'Overrides grouped by reason show a weak threshold or a bad capture station.',
  'Every record names the engine, policy and trust store versions behind it.',
  'Suspend a lost phone at once. Simulated engine versions can never be approved.',
];

export function SupervisorSection() {
  const [tab, setTab] = useState<TabId>('overview');
  const { records } = useDemoRecords();

  const views: Record<TabId, ReactNode> = {
    overview: <OverviewView records={records} />,
    records: <RecordsTable records={records} />,
    devices: <DevicesView />,
    models: <ModelsView />,
  };

  return (
    <Section
      eyebrow="Supervisor workspace"
      id="supervisors"
      lead="Inspection teams review outcomes, manage device access and know which rules produced each result. Decisions you record in the officer demo appear here."
      title="See what happened after the check."
    >
      <div className="grid gap-8 lg:grid-cols-[0.75fr_1.25fr] lg:gap-12">
        <div className="flex flex-col gap-6">
          <ul className="space-y-4">
            {POINTS.map((point) => (
              <li
                className="border-primary/50 border-l-2 pl-4 text-muted-foreground leading-relaxed"
                key={point}
              >
                {point}
              </li>
            ))}
          </ul>
          <div>
            <LinkButton href={supervisorUrl} variant="outline">
              Open product console
              <IconArrowUpRight aria-hidden="true" size={16} />
            </LinkButton>
          </div>
        </div>
        <div className="min-w-0 overflow-hidden rounded-3xl border border-border bg-card">
          <div className="flex items-center gap-2 border-border border-b px-4 py-3">
            {['#e5a69a', '#ecd39a', '#a9d8b3'].map((color) => (
              <span
                aria-hidden="true"
                className="size-2.5 rounded-full"
                key={color}
                style={{ background: color }}
              />
            ))}
            <span className="ml-2 truncate font-mono text-[11px] text-muted-foreground">
              console.passguard / session preview
            </span>
          </div>
          <div className="no-scrollbar flex gap-1 overflow-x-auto border-border border-b px-2 py-2 sm:px-3">
            {TABS.map((item) => (
              <button
                aria-pressed={tab === item.id}
                className={`inline-flex shrink-0 items-center gap-1.5 rounded-lg px-3 py-2 text-sm transition-colors ${tab === item.id ? 'bg-accent font-medium text-accent-foreground' : 'text-muted-foreground hover:text-foreground'}`}
                key={item.id}
                onClick={() => setTab(item.id)}
                type="button"
              >
                <item.icon aria-hidden="true" size={15} />
                {item.label}
              </button>
            ))}
          </div>
          <div className="min-h-[18rem] p-4 sm:p-6" key={tab}>
            <div className="animate-rise">{views[tab]}</div>
          </div>
          <p className="border-border border-t px-4 py-3 text-muted-foreground text-xs sm:px-6">
            Interactive illustration with session data only. No live inspection
            data or admin access.
          </p>
        </div>
      </div>
    </Section>
  );
}
