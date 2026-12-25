import * as React from 'react';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '@/lib/utils';

const badgeVariants = cva(
  'inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-medium tracking-wider uppercase transition-colors',
  {
    variants: {
      variant: {
        default: 'border-gold/35 bg-cream/90 text-cocoa',
        gold: 'border-gold/50 bg-gold/15 text-gold-dark',
        dark: 'border-chocolate/20 bg-chocolate text-ivory',
        outline: 'border-chocolate/20 bg-transparent text-taupe',
      },
    },
    defaultVariants: {
      variant: 'default',
    },
  }
);

export interface BadgeProps
  extends React.HTMLAttributes<HTMLSpanElement>,
    VariantProps<typeof badgeVariants> {}

function Badge({ className, variant, ...props }: BadgeProps) {
  return <span className={cn(badgeVariants({ variant }), className)} {...props} />;
}

export { Badge, badgeVariants };
