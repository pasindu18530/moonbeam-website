import { useState } from 'react';
import { motion } from 'framer-motion';
import { Check, Sparkles } from 'lucide-react';
import {
  PRODUCT_CATEGORIES,
  buildWhatsAppUrl,
  type ProductCategory,
} from '@/data/moonbeam';
import { cn } from '@/lib/utils';
import { SectionHeading } from './SectionHeading';
import { WhatsAppIcon } from './WhatsAppIcon';

export function ProductCategories() {
  const [selectedId, setSelectedId] =
    useState<ProductCategory['id']>('cakes-sweet');
  const activeCategory =
    PRODUCT_CATEGORIES.find((c) => c.id === selectedId) ??
    PRODUCT_CATEGORIES[0];

  return (
    <section id="products" className="bg-ivory py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Our Products"
          title="Crafted for Every Occasion"
          subtitle="Explore our complete menu of homemade cakes, sweet treats, savoury favourites, and Mirror Deco creations. Select any item to inquire directly via WhatsApp."
        />

        {/* Interactive Category Tabs */}
        <div
          role="tablist"
          aria-label="Product Categories"
          className="mt-10 flex flex-wrap items-center justify-center gap-2.5 sm:gap-3"
        >
          {PRODUCT_CATEGORIES.map((category) => {
            const isSelected = category.id === selectedId;
            return (
              <button
                key={category.id}
                role="tab"
                aria-selected={isSelected}
                aria-controls={`panel-${category.id}`}
                id={`tab-${category.id}`}
                type="button"
                onClick={() => setSelectedId(category.id)}
                className={cn(
                  'rounded-full border px-5 py-2.5 text-sm font-semibold transition-all duration-300 cursor-pointer',
                  isSelected
                    ? 'border-chocolate bg-chocolate text-ivory shadow-md'
                    : 'border-gold/30 bg-cream/70 text-cocoa hover:border-gold hover:bg-cream'
                )}
              >
                {category.title}
              </button>
            );
          })}
        </div>

        {/* Active Category Showcase Panel */}
        <motion.div
          key={activeCategory.id}
          id={`panel-${activeCategory.id}`}
          role="tabpanel"
          aria-labelledby={`tab-${activeCategory.id}`}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35 }}
          className="mt-10 overflow-hidden rounded-3xl border border-gold/25 bg-cream/55 shadow-[0_14px_45px_-20px_rgba(43,26,18,0.14)]"
        >
          <div className="grid items-stretch lg:grid-cols-12">
            {/* Editorial Visual */}
            <div className="relative min-h-[260px] overflow-hidden bg-beige/60 lg:col-span-5">
              <img
                src={activeCategory.accentImage}
                alt={activeCategory.accentAlt}
                loading="lazy"
                className="h-full max-h-[460px] w-full object-cover"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-espresso/60 via-transparent to-transparent lg:bg-gradient-to-r lg:from-transparent lg:to-espresso/10" />
              <div className="absolute bottom-4 left-4 right-4 rounded-2xl border border-white/20 bg-espresso/75 p-4 text-ivory backdrop-blur-md">
                <p className="text-[11px] font-semibold tracking-[0.2em] text-gold-light uppercase">
                  {activeCategory.tagline}
                </p>
                <p className="mt-1 font-serif text-xl font-semibold">
                  {activeCategory.title}
                </p>
              </div>
            </div>

            {/* Menu List */}
            <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-7 lg:p-10">
              <div>
                <h3 className="font-serif text-2xl font-semibold text-chocolate sm:text-3xl">
                  {activeCategory.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-taupe sm:text-base">
                  {activeCategory.description}
                </p>

                <div className="mt-6 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                  {activeCategory.items.map((item) => (
                    <a
                      key={item}
                      href={buildWhatsAppUrl(
                        `Hello MOONBEAM! I would like to inquire about ordering ${item}.`
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex items-center justify-between rounded-xl border border-gold/20 bg-white/85 px-4 py-3 text-sm font-medium text-chocolate transition-all duration-200 hover:border-gold hover:bg-white hover:shadow-sm"
                    >
                      <span className="flex items-center gap-2.5">
                        <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-cream text-gold-dark">
                          <Check className="h-3 w-3" aria-hidden="true" />
                        </span>
                        <span>{item}</span>
                      </span>
                      <span className="text-[11px] font-semibold text-whatsapp transition-colors group-hover:text-whatsapp-dark">
                        Order →
                      </span>
                    </a>
                  ))}

                  {activeCategory.moreLabel && (
                    <a
                      href={buildWhatsAppUrl(activeCategory.whatsappPrompt)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-between rounded-xl border border-dashed border-gold/50 bg-ivory/80 px-4 py-3 text-sm font-medium text-cocoa transition-colors hover:border-gold hover:bg-white"
                    >
                      <span className="flex items-center gap-2.5">
                        <Sparkles
                          className="h-4 w-4 text-gold-dark"
                          aria-hidden="true"
                        />
                        <span>{activeCategory.moreLabel}</span>
                      </span>
                      <span className="text-[11px] font-semibold text-gold-dark">
                        Ask Us →
                      </span>
                    </a>
                  )}
                </div>
              </div>

              <div className="mt-8 flex flex-col items-start justify-between gap-4 border-t border-gold/25 pt-6 sm:flex-row sm:items-center">
                <p className="text-xs leading-relaxed text-taupe">
                  Freshly prepared to order in Kelaniya. Tap any item or chat on
                  WhatsApp for custom flavours, sizes, and availability.
                </p>
                <a
                  href={buildWhatsAppUrl(activeCategory.whatsappPrompt)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex shrink-0 items-center gap-2 rounded-full bg-whatsapp px-6 py-3 text-sm font-semibold text-white shadow-sm transition-all hover:bg-whatsapp-dark hover:shadow-md"
                >
                  <WhatsAppIcon className="h-4 w-4" />
                  <span>Inquire on WhatsApp</span>
                </a>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Quick Dual Summary Cards below Tabs for Immediate Overview */}
        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {PRODUCT_CATEGORIES.map((category) => (
            <div
              key={category.id}
              className={cn(
                'flex flex-col justify-between rounded-2xl border p-5 transition-all',
                category.id === selectedId
                  ? 'border-gold bg-cream/60 shadow-sm'
                  : 'border-gold/20 bg-white/70 hover:border-gold/45'
              )}
            >
              <div>
                <p className="text-[11px] font-semibold tracking-[0.18em] text-gold-dark uppercase">
                  {category.tagline}
                </p>
                <h4 className="mt-1 font-serif text-xl font-semibold text-chocolate">
                  {category.title}
                </h4>
                <p className="mt-2 text-xs leading-relaxed text-taupe">
                  {category.items.slice(0, 6).join(' • ')}
                  {category.items.length > 6 ? ' & more' : ''}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setSelectedId(category.id)}
                className="mt-4 self-start text-xs font-semibold text-chocolate underline decoration-gold/70 underline-offset-4 hover:text-gold-dark cursor-pointer"
              >
                View Full {category.title} Menu
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
