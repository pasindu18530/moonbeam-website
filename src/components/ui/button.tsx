import * as React from 'react';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '@/lib/utils';

const buttonVariants = cva(
  'inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full text-sm font-medium transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 cursor-pointer',
  {
    variants: {
      variant: {
        default:
          'bg-chocolate text-ivory shadow-sm hover:bg-cocoa hover:shadow-md active:scale-[0.98]',
        gold: 'bg-gold text-espresso font-semibold shadow-sm hover:bg-gold-light hover:shadow-md active:scale-[0.98]',
        whatsapp:
          'bg-whatsapp text-white font-semibold shadow-sm hover:bg-whatsapp-dark hover:shadow-md active:scale-[0.98]',
        outline:
          'border border-chocolate/25 bg-transparent text-chocolate hover:border-gold hover:bg-cream/60 active:scale-[0.98]',
        ghost:
          'text-chocolate hover:bg-cream/80 hover:text-chocolate',
      },
      size: {
        default: 'h-11 px-6 py-2.5',
        sm: 'h-9 px-4 text-xs',
        lg: 'h-12 px-8 text-base',
        icon: 'h-10 w-10',
      },
    },
    defaultVariants: {
      variant: 'default',
      size: 'default',
    },
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, ...props }, ref) => {
    return (
      <button
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        {...props}
      />
    );
  }
);
Button.displayName = 'Button';

export { Button, buttonVariants };
