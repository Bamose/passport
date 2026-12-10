import { Link } from '@tanstack/react-router';
import { ThemeSwitch } from '@/components/theme-switch';
import { apiUrl } from '@/lib/openapi-client';

const navLinkClass =
  'rounded-md px-3 py-1.5 text-sm font-medium text-muted-foreground hover:bg-muted hover:text-foreground';

const activeProps = { className: 'bg-muted text-foreground' };

export function ShellHeader() {
  return (
    <header className="border-b">
      <div className="mx-auto flex max-w-6xl items-center gap-6 px-4 py-3">
        <span className="font-semibold">Photo Check · Supervisor</span>
        <nav className="flex gap-1">
          <Link
            activeProps={activeProps}
            className={navLinkClass}
            to="/dashboard"
          >
            Dashboard
          </Link>
          <Link activeProps={activeProps} className={navLinkClass} to="/checks">
            Checks
          </Link>
        </nav>
        <a
          className={`${navLinkClass} ml-auto`}
          href={`${apiUrl}/api/docs`}
          rel="noreferrer"
          target="_blank"
        >
          API docs
        </a>
        <ThemeSwitch />
      </div>
    </header>
  );
}
