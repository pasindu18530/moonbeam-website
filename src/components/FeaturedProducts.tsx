import { useState } from 'react';
import { motion } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import {
  SPECIAL_CREATIONS,
  buildWhatsAppUrl,
  type SpecialCreation,
} from '@/data/moonbeam';
import { SectionHeading } from './SectionHeading';
import { Badge } from './ui/badge';
import { WhatsAppIcon } from './WhatsAppIcon';

function FeaturedCard({
  item,
  index,
}: {
  item: SpecialCreation;
  index: number;
}) {
  const [slideIdx, setSlideIdx] = useState(0);
  const activeSlide = item.slides[slideIdx];

  return (
    <motion.article
      initial={{ opacity: 0.9 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true, amount: 0.05 }}
      transition={{ duration: 0.35, delay: index * 0.05 }}
      className="group flex flex-col overflow-hidden rounded-3xl border border-gold/20 bg-white/90 shadow-[0_12px_36px_-16px_rgba(43,26,18,0.12)] transition-all duration-300 hover:border-gold/45 hover:shadow-[0_18px_42px_-16px_rgba(43,26,18,0.18)]"
    >
      <div className="relative aspect-[4/4.2] w-full overflow-hidden bg-cream">
        <img
          src={activeSlide.src}
          alt={activeSlide.alt}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
        />

        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-espresso/55 to-transparent" />

        <div className="absolute left-3.5 top-3.5">
          <Badge variant="default" className="bg-ivory/95 backdrop-blur-sm">
            {item.category}
          </Badge>
        </div>

        {/* Interactive 2-Slide Switcher */}
        <div className="absolute inset-x-3.5 bottom-3 flex items-center justify-between gap-2">
          <span className="truncate rounded-full bg-espresso/75 px-3 py-1 text-[11px] font-medium text-ivory backdrop-blur-sm">
            {activeSlide.caption}
          </span>
          <div className="flex shrink-0 items-center gap-1">
            <button
              type="button"
              onClick={() => setSlideIdx((prev) => (prev === 0 ? 1 : 0))}
              aria-label={`Previous photo of ${item.title}`}
              className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-ivory/90 text-chocolate shadow transition hover:bg-white cursor-pointer"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => setSlideIdx((prev) => (prev === 0 ? 1 : 0))}
              aria-label={`Next photo of ${item.title}`}
              className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-ivory/90 text-chocolate shadow transition hover:bg-white cursor-pointer"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>

      <div className="flex flex-1 flex-col justify-between p-6">
        <div>
          <h3 className="font-serif text-2xl font-semibold text-chocolate">
            {item.title}
          </h3>
          {item.subtitle && (
            <p className="mt-1 text-xs font-semibold tracking-wider text-gold-dark uppercase">
              {item.subtitle}
            </p>
          )}
          <p className="mt-3 text-sm leading-relaxed text-taupe">
            {item.description}
          </p>
        </div>

        <div className="mt-5 flex items-center justify-between gap-3 border-t border-gold/20 pt-4">
          <span className="text-xs font-medium text-taupe">
            Custom Orders via WhatsApp
          </span>
          <a
            href={buildWhatsAppUrl(item.whatsappMessage)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-full bg-chocolate px-4 py-2 text-xs font-semibold text-ivory transition-colors hover:bg-whatsapp"
          >
            <WhatsAppIcon className="h-3.5 w-3.5" />
            <span>Order</span>
          </a>
        </div>
      </div>
    </motion.article>
  );
}

export function FeaturedProducts() {
  const featured = SPECIAL_CREATIONS.filter((item) => item.featured);

  return (
    <section className="bg-ivory-dark/70 py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Signature Favorites"
          title="Featured Creations"
          subtitle="Handcrafted homemade cakes, fudgy brownies, and beloved Sri Lankan traditional specialties prepared with care for every celebration."
        />

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {featured.map((item, idx) => (
            <FeaturedCard key={item.id} item={item} index={idx} />
          ))}
        </div>
      </div>
    </section>
  );
}
