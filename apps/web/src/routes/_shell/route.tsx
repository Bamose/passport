import { createFileRoute, Outlet } from '@tanstack/react-router';
import { ShellHeader } from '@/components/shell-header';

export const Route = createFileRoute('/_shell')({
  component: ShellLayout,
});

function ShellLayout() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <ShellHeader />
      <main className="mx-auto max-w-6xl px-4 py-6">
        <Outlet />
      </main>
    </div>
  );
}
