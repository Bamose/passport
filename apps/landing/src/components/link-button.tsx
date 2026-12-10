import { buttonVariants } from '@mesob/ui/components/button';
import { cn } from '@mesob/ui/lib/utils';
import type { ReactNode } from 'react';

type LinkButtonProps = {
  href: string;
  children: ReactNode;
  variant?: 'default' | 'outline';
  size?: 'sm' | 'lg';
  className?: string;
};

export function LinkButton({
  href,
  children,
  variant = 'default',
  size = 'lg',
  className = '',
}: LinkButtonProps) {
  return (
    <a
      className={cn(buttonVariants({ variant, size }), 'gap-2', className)}
      href={href}
    >
      {children}
    </a>
  );
}
