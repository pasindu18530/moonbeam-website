import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, Expand } from 'lucide-react';
import {
  GALLERY_PHOTOS,
  buildWhatsAppUrl,
  type GalleryFilter,
  type GalleryPhoto,
} from '@/data/moonbeam';
import { cn } from '@/lib/utils';
import { SectionHeading } from './SectionHeading';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from './ui/dialog';
import { WhatsAppIcon } from './WhatsAppIcon';

const GALLERY_FILTERS: GalleryFilter[] = [
  'All',
  'Cakes',
  'Brownies & Cookies',
  'Traditional',
  'Savoury',
];

export function ProductGallery() {
  const [activeFilter, setActiveFilter] = useState<GalleryFilter>('All');
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  const visiblePhotos =
    activeFilter === 'All'
      ? GALLERY_PHOTOS
      : GALLERY_PHOTOS.filter((photo) => photo.category === activeFilter);

  const selectedPhoto: GalleryPhoto | null =
    selectedIndex !== null ? (visiblePhotos[selectedIndex] ?? null) : null;

  useEffect(() => {
    if (selectedIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') {
        setSelectedIndex((prev) =>
          prev === null ? null : (prev + 1) % visiblePhotos.length
        );
      } else if (e.key === 'ArrowLeft') {
        setSelectedIndex((prev) =>
          prev === null
            ? null
            : (prev - 1 + visiblePhotos.length) % visiblePhotos.length
        );
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedIndex, visiblePhotos.length]);

  const handleFilterChange = (nextFilter: GalleryFilter) => {
    setSelectedIndex(null);
    setActiveFilter(nextFilter);
  };

  return (
    <section id="gallery" className="bg-ivory py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Product Gallery"
          title="A Closer Look at Our Creations"
          subtitle="Every photograph showcases authentic homemade cakes, brownies, Sri Lankan wedding rich cake, love cake, savoury treats, and cookies baked by MOONBEAM."
        />

        {/* Filter Pills */}
        <div
          className="mt-8 flex flex-wrap items-center justify-center gap-2"
          role="group"
          aria-label="Filter gallery photos"
        >
          {GALLERY_FILTERS.map((category) => {
            const active = activeFilter === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => handleFilterChange(category)}
                className={cn(
                  'rounded-full border px-4 py-2 text-xs font-semibold tracking-wide transition-all cursor-pointer sm:text-sm',
                  active
                    ? 'border-chocolate bg-chocolate text-ivory shadow-sm'
                    : 'border-gold/30 bg-cream/65 text-cocoa hover:border-gold hover:bg-cream'
                )}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* Responsive Gallery Grid */}
        <div className="mt-10 grid grid-cols-2 gap-3 sm:gap-5 md:grid-cols-3 lg:grid-cols-4">
          {visiblePhotos.map((photo, idx) => (
            <motion.button
              key={photo.id}
              type="button"
              initial={{ opacity: 0.9 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true, amount: 0.05 }}
              transition={{ duration: 0.3, delay: (idx % 4) * 0.03 }}
              onClick={() => setSelectedIndex(idx)}
              className="group relative aspect-[4/4.4] overflow-hidden rounded-2xl border border-gold/20 bg-cream text-left shadow-sm transition-all duration-300 hover:border-gold/55 hover:shadow-lg cursor-pointer"
            >
              <img
                src={photo.src}
                alt={photo.alt}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-espresso/80 via-espresso/15 to-transparent opacity-85 transition-opacity duration-300 sm:opacity-0 sm:group-hover:opacity-100" />
              <div className="absolute right-3 top-3 inline-flex h-8 w-8 items-center justify-center rounded-full bg-ivory/90 text-chocolate opacity-0 shadow-sm transition-all duration-300 group-hover:opacity-100">
                <Expand className="h-4 w-4" aria-hidden="true" />
              </div>
              <div className="absolute inset-x-3 bottom-3 transition-transform duration-300 sm:translate-y-1 sm:opacity-0 sm:group-hover:translate-y-0 sm:group-hover:opacity-100">
                <span className="inline-block text-[10px] font-semibold tracking-wider text-gold-light uppercase">
                  {photo.category}
                </span>
                <p className="mt-0.5 line-clamp-2 text-xs font-medium text-ivory sm:text-sm">
                  {photo.title}
                </p>
                <span className="sr-only"> — View full photo</span>
              </div>
            </motion.button>
          ))}
        </div>

        {/* Lightbox Dialog */}
        <Dialog
          open={selectedPhoto !== null}
          onOpenChange={(open) => {
            if (!open) setSelectedIndex(null);
          }}
        >
          <DialogContent className="max-w-4xl overflow-hidden bg-ivory p-4 sm:p-6">
            {selectedPhoto && (
              <div className="grid items-center gap-6 md:grid-cols-12">
                <div className="relative overflow-hidden rounded-2xl border border-gold/25 bg-cream md:col-span-7">
                  <img
                    src={selectedPhoto.src}
                    alt={selectedPhoto.alt}
                    className="max-h-[65vh] w-full object-contain bg-ivory-dark"
                  />

                  {visiblePhotos.length > 1 && (
                    <>
                      <button
                        type="button"
                        onClick={() =>
                          setSelectedIndex((prev) =>
                            prev === null
                              ? 0
                              : (prev - 1 + visiblePhotos.length) %
                                visiblePhotos.length
                          )
                        }
                        aria-label="Previous gallery photo"
                        className="absolute left-3 top-1/2 -translate-y-1/2 inline-flex h-10 w-10 items-center justify-center rounded-full bg-espresso/75 text-ivory shadow-md transition hover:bg-espresso cursor-pointer"
                      >
                        <ChevronLeft className="h-5 w-5" />
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          setSelectedIndex((prev) =>
                            prev === null
                              ? 0
                              : (prev + 1) % visiblePhotos.length
                          )
                        }
                        aria-label="Next gallery photo"
                        className="absolute right-3 top-1/2 -translate-y-1/2 inline-flex h-10 w-10 items-center justify-center rounded-full bg-espresso/75 text-ivory shadow-md transition hover:bg-espresso cursor-pointer"
                      >
                        <ChevronRight className="h-5 w-5" />
                      </button>
                    </>
                  )}
                </div>

                <div className="flex flex-col justify-between gap-4 pr-2 md:col-span-5">
                  <div>
                    <span className="text-xs font-semibold tracking-[0.2em] text-gold-dark uppercase">
                      {selectedPhoto.category}
                    </span>
                    <DialogTitle className="mt-2 font-serif text-2xl font-semibold text-chocolate">
                      {selectedPhoto.title}
                    </DialogTitle>
                    <DialogDescription className="mt-3 text-sm leading-relaxed text-taupe">
                      {selectedPhoto.alt}. Freshly prepared homemade by MOONBEAM
                      in Kelaniya, Sri Lanka.
                    </DialogDescription>
                  </div>

                  <div className="space-y-3 border-t border-gold/25 pt-4">
                    <a
                      href={buildWhatsAppUrl(selectedPhoto.whatsappMessage)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex w-full items-center justify-center gap-2 rounded-full bg-whatsapp px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-whatsapp-dark"
                    >
                      <WhatsAppIcon className="h-4 w-4" />
                      <span>Order Similar on WhatsApp</span>
                    </a>
                    <p className="text-center text-xs text-taupe">
                      Photo {(selectedIndex ?? 0) + 1} of {visiblePhotos.length}
                    </p>
                  </div>
                </div>
              </div>
            )}
          </DialogContent>
        </Dialog>
      </div>
    </section>
  );
}
