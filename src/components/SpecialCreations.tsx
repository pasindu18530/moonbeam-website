import { useState } from 'react';
import { motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, Heart } from 'lucide-react';
import {
  SPECIAL_CREATIONS,
  buildWhatsAppUrl,
  type SpecialCreation,
} from '@/data/moonbeam';
import { cn } from '@/lib/utils';
import { SectionHeading } from './SectionHeading';
import { Badge } from './ui/badge';
import { WhatsAppIcon } from './WhatsAppIcon';

type CreationFilter =
  | 'All'
  | 'Cakes'
  | 'Brownies & Cookies'
  | 'Traditional'
  | 'Savoury';

const CREATION_FILTERS: CreationFilter[] = [
  'All',
  'Cakes',
  'Brownies & Cookies',
  'Traditional',
  'Savoury',
];

function CreationCarouselCard({
  creation,
  index,
}: {
  creation: SpecialCreation;
  index: number;
}) {
  const [activeSlide, setActiveSlide] = useState<0 | 1>(0);
  const current = creation.slides[activeSlide];

  const toggleSlide = () => setActiveSlide((prev) => (prev === 0 ? 1 : 0));

  return (
    <motion.article
      initial={{ opacity: 0.9 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true, amount: 0.05 }}
      transition={{ duration: 0.35, delay: (index % 3) * 0.04 }}
      className="flex flex-col overflow-hidden rounded-3xl border border-gold/25 bg-white/95 shadow-[0_12px_36px_-18px_rgba(43,26,18,0.14)] transition-all duration-300 hover:border-gold/50 hover:shadow-[0_18px_46px_-18px_rgba(43,26,18,0.2)]"
    >
      {/* 2-Slide Authentic Photo Carousel */}
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-cream">
        <img
          src={current.src}
          alt={current.alt}
          loading="lazy"
          className="h-full w-full object-cover transition-all duration-500"
        />

        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-espresso/60 to-transparent" />

        <div className="absolute left-3.5 top-3.5">
          <Badge variant="default" className="bg-ivory/95 shadow-sm">
            {creation.category}
          </Badge>
        </div>

        {/* Slide Controls */}
        <button
          type="button"
          onClick={toggleSlide}
          aria-label={`Previous image of ${creation.title}`}
          className="absolute left-3 top-1/2 -translate-y-1/2 inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/30 bg-espresso/60 text-ivory backdrop-blur-sm transition hover:bg-espresso/85 cursor-pointer"
        >
          <ChevronLeft className="h-4 w-4" />
        </button>
        <button
          type="button"
          onClick={toggleSlide}
          aria-label={`Next image of ${creation.title}`}
          className="absolute right-3 top-1/2 -translate-y-1/2 inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/30 bg-espresso/60 text-ivory backdrop-blur-sm transition hover:bg-espresso/85 cursor-pointer"
        >
          <ChevronRight className="h-4 w-4" />
        </button>

        {/* Bottom Caption & Slide Dots */}
        <div className="absolute inset-x-4 bottom-3 flex items-center justify-between gap-2">
          <span className="truncate text-xs font-medium text-ivory drop-shadow">
            {current.caption}
          </span>
          <div className="flex shrink-0 items-center" role="group" aria-label="Slide indicators">
            {[0, 1].map((dotIdx) => (
              <button
                key={dotIdx}
                type="button"
                onClick={() => setActiveSlide(dotIdx as 0 | 1)}
                aria-label={`Show slide ${dotIdx + 1} of ${creation.title}`}
                aria-pressed={activeSlide === dotIdx}
                className="flex min-h-6 min-w-6 items-center justify-center rounded-full cursor-pointer"
              >
                <span
                  className={cn(
                    'block h-2 rounded-full transition-all duration-300',
                    activeSlide === dotIdx
                      ? 'w-5 bg-gold-light'
                      : 'w-2 bg-white/65 hover:bg-white'
                  )}
                />
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="flex flex-1 flex-col justify-between p-6">
        <div>
          <h3 className="font-serif text-2xl font-semibold text-chocolate">
            {creation.title}
          </h3>
          {creation.subtitle && (
            <p className="mt-1 text-xs font-semibold tracking-wider text-gold-dark uppercase">
              {creation.subtitle}
            </p>
          )}
          <p className="mt-3 text-sm leading-relaxed text-taupe">
            {creation.description}
          </p>
        </div>

        <div className="mt-6 flex items-center justify-between gap-3 border-t border-gold/20 pt-4">
          <button
            type="button"
            onClick={toggleSlide}
            className="text-xs font-semibold text-cocoa underline decoration-gold/60 underline-offset-4 hover:text-gold-dark cursor-pointer"
          >
            View Photo {activeSlide === 0 ? '2' : '1'} of 2
          </button>

          <a
            href={buildWhatsAppUrl(creation.whatsappMessage)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-whatsapp px-4 py-2 text-xs font-semibold text-white shadow-sm transition-colors hover:bg-whatsapp-dark"
          >
            <WhatsAppIcon className="h-3.5 w-3.5" />
            <span>Order on WhatsApp</span>
          </a>
        </div>
      </div>
    </motion.article>
  );
}

export function SpecialCreations() {
  const [filter, setFilter] = useState<CreationFilter>('All');

  const filtered =
    filter === 'All'
      ? SPECIAL_CREATIONS
      : SPECIAL_CREATIONS.filter((item) => item.category === filter);

  return (
    <section className="bg-cream/55 py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Special Creations"
          title="Made with Love, Baked with Care"
          subtitle="Browse every signature creation from our kitchen—complete with both original showcase views and instant WhatsApp ordering."
        />

        <p className="mt-4 flex items-center justify-center gap-2 text-sm font-medium text-cocoa">
          <Heart className="h-4 w-4 fill-crimson text-crimson" aria-hidden="true" />
          <span>Made with love, baked with Care</span>
        </p>

        {/* Filter Bar */}
        <div
          className="mt-8 flex flex-wrap items-center justify-center gap-2"
          role="group"
          aria-label="Filter special creations"
        >
          {CREATION_FILTERS.map((category) => {
            const active = filter === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => setFilter(category)}
                className={cn(
                  'rounded-full border px-4 py-2 text-xs font-semibold tracking-wide transition-all cursor-pointer sm:text-sm',
                  active
                    ? 'border-chocolate bg-chocolate text-ivory shadow-sm'
                    : 'border-gold/30 bg-ivory text-cocoa hover:border-gold hover:bg-white'
                )}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* Creations Grid */}
        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((creation, idx) => (
            <CreationCarouselCard
              key={creation.id}
              creation={creation}
              index={idx}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
