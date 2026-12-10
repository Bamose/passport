import { execFileSync } from 'node:child_process';

execFileSync('pnpm', ['exec', 'drizzle-kit', 'introspect'], {
  stdio: 'inherit',
});
