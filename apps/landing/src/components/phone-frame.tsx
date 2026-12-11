import { IconAntennaBars5, IconBattery3, IconWifi } from '@tabler/icons-react';
import type { ReactNode } from 'react';

function StatusBar() {
  return (
    <div className="relative hidden h-9 items-center sm:flex justify-between px-6 pt-1 font-medium text-[11px] text-foreground">
      <span>9:41</span>
      <span
        aria-hidden="true"
        className="absolute top-2.5 left-1/2 size-3 -translate-x-1/2 rounded-full bg-neutral-900"
      />
      <span className="flex items-center gap-1">
        <IconAntennaBars5 aria-hidden="true" size={13} />
        <IconWifi aria-hidden="true" size={13} />
        <IconBattery3 aria-hidden="true" size={15} />
      </span>
    </div>
  );
}

export function PhoneFrame({ children }: { children: ReactNode }) {
  return (
    <div className="relative mx-auto w-full max-w-sm sm:w-[19.5rem]">
      <span
        aria-hidden="true"
        className="absolute top-28 hidden sm:block -right-[3px] h-14 w-[3px] rounded-r bg-neutral-700"
      />
      <span
        aria-hidden="true"
        className="absolute top-48 hidden sm:block -right-[3px] h-9 w-[3px] rounded-r bg-neutral-700"
      />
      <div className="rounded-xl border border-border sm:rounded-[2.75rem] sm:border-0 sm:bg-neutral-900 sm:p-[9px] sm:shadow-[0_40px_80px_-40px_rgb(15_23_42/0.45)] sm:ring-1 sm:ring-neutral-700">
        <div className="flex flex-col overflow-hidden rounded-xl bg-background pt-2 text-foreground sm:aspect-[9/19.5] sm:rounded-[2.25rem] sm:pt-0">
          <StatusBar />
          {children}
          <div className="hidden h-5 shrink-0 items-center justify-center sm:flex">
            <span className="h-1 w-24 rounded-full bg-foreground/80" />
          </div>
        </div>
      </div>
    </div>
  );
}
