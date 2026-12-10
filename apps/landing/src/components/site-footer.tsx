import { Brand } from '@/components/brand';

export function SiteFooter() {
  return (
    <footer className="border-border border-t bg-background">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-6 px-4 py-10 text-muted-foreground text-sm sm:px-6 md:flex-row md:items-start md:justify-between lg:px-8">
        <div className="space-y-3">
          <Brand />
          <p className="max-w-md text-pretty">
            A demonstration prototype built in response to KAMA Challenge 03.
            Face, liveness and morph scores are simulated and labelled as such.
          </p>
        </div>
        <p className="max-w-sm text-pretty md:text-right">
          Not affiliated with or endorsed by TOPPAN Security Ethiopia or any
          government agency. Specimen data only. The officer always decides.
        </p>
      </div>
    </footer>
  );
}
