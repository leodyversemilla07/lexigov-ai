import { cn } from '@lexigov/shared';
import { buttonVariants } from '@lexigov/ui/components/button';
import Link from 'next/link';
import type { ComponentProps } from 'react';

type ButtonLinkProps = ComponentProps<typeof Link> &
  Pick<NonNullable<Parameters<typeof buttonVariants>[0]>, 'variant' | 'size'>;

export function ButtonLink({ className, variant = 'default', size = 'default', ...props }: ButtonLinkProps) {
  return (
    <Link
      data-slot='button'
      data-variant={variant}
      data-size={size}
      className={cn(buttonVariants({ variant, size }), className)}
      {...props}
    />
  );
}
