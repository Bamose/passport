import {
  SidebarInset,
  SidebarProvider,
  SidebarTrigger,
} from '@mesob/ui/components/sidebar';
import { createFileRoute, Outlet } from '@tanstack/react-router';
import { AccessGate } from '@/components/access-gate';
import { AppSidebar } from '@/components/app-sidebar';
import { BrandMark } from '@/components/brand-mark';

export const Route = createFileRoute('/_shell')({
  component: ShellLayout,
});

function ShellLayout() {
  return (
    <AccessGate>
      <SidebarProvider>
        <AppSidebar />
        <SidebarInset className="min-w-0 bg-background">
          <header className="flex items-center gap-2 border-b px-4 py-3 md:hidden">
            <SidebarTrigger />
            <BrandMark className="size-6" />
            <span className="font-semibold">PassGuard</span>
          </header>
          <main className="mx-auto flex w-full max-w-6xl flex-col gap-6 px-4 py-8 md:px-8">
            <Outlet />
          </main>
        </SidebarInset>
      </SidebarProvider>
    </AccessGate>
  );
}
