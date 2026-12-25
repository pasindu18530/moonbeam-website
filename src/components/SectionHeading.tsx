import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';

interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  subtitle?: string;
  align?: 'center' | 'left';
  className?: string;
  light?: boolean;
}

export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = 'center',
  className,
  light = false,
}: SectionHeadingProps) {
  return (
    <motion.div
      initial={{ opacity: 1, y: 0 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.05 }}
      transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
      className={cn(
        'max-w-2xl',
        align === 'center' ? 'mx-auto text-center' : 'text-left',
        className
      )}
    >
      <div
        className={cn(
          'inline-flex items-center gap-2.5 text-xs font-semibold tracking-[0.22em] uppercase',
          light ? 'text-gold-light' : 'text-gold-dark'
        )}
      >
        <span className="h-px w-6 bg-current opacity-60" aria-hidden="true" />
        <span>{eyebrow}</span>
        <span className="h-px w-6 bg-current opacity-60" aria-hidden="true" />
      </div>
      <h2
        className={cn(
          'mt-3 font-serif text-3xl font-semibold tracking-tight sm:text-4xl lg:text-5xl',
          light ? 'text-ivory' : 'text-chocolate'
        )}
      >
        {title}
      </h2>
      {subtitle && (
        <p
          className={cn(
            'mt-4 text-base leading-relaxed sm:text-lg',
            light ? 'text-ivory/85' : 'text-taupe'
          )}
        >
          {subtitle}
        </p>
      )}
    </motion.div>
  );
}
