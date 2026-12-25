import { motion } from 'framer-motion';
import { ArrowDownRight, MapPin, Sparkles } from 'lucide-react';
import {
  WHATSAPP_INTL_DISPLAY,
  buildWhatsAppUrl,
} from '@/data/moonbeam';
import { WhatsAppIcon } from './WhatsAppIcon';

export function HeroSection() {
  return (
    <section
      id="home"
      className="relative overflow-hidden bg-ivory pt-28 pb-16 sm:pt-32 sm:pb-24 lg:pt-36 lg:pb-28"
    >
      {/* Warm Editorial Backdrop Accents */}
      <div
        className="pointer-events-none absolute -top-24 right-0 h-[420px] w-[420px] rounded-full bg-cream/80 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute bottom-0 -left-24 h-[360px] w-[360px] rounded-full bg-beige/45 blur-3xl"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left Editorial Column */}
          <motion.div
            initial={false}
            animate={{ opacity: 1, y: 0 }}
            className="lg:col-span-6"
          >
            <div className="inline-flex items-center gap-2 rounded-full border border-gold/35 bg-cream/85 px-4 py-1.5 text-xs font-semibold tracking-[0.18em] text-cocoa uppercase">
              <Sparkles className="h-3.5 w-3.5 text-gold-dark" aria-hidden="true" />
              <span>Kelaniya, Sri Lanka • Homemade Bakery</span>
            </div>

            <h1 className="mt-6 font-serif text-4xl font-semibold leading-[1.08] tracking-tight text-chocolate sm:text-5xl lg:text-6xl">
              Welcome to{' '}
              <span className="italic font-semibold text-gold-dark">
                Moonbeam
              </span>
            </h1>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-cocoa/90 sm:text-lg">
              We create delicious homemade cakes, brownies and sweet treats with
              love and care. We also offer beautiful Mirror Deco creations to
              make your special moments even more memorable.
            </p>

            <p className="mt-4 inline-flex items-center gap-2 font-serif text-lg italic text-taupe sm:text-xl">
              <span className="h-px w-6 bg-gold" aria-hidden="true" />
              Quality, creativity and happiness in every creation.
            </p>

            <div className="mt-8 flex flex-col gap-3.5 sm:flex-row sm:items-center">
              <a
                href={buildWhatsAppUrl(
                  'Hello MOONBEAM! I would like to order homemade cakes or sweet treats.'
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2.5 rounded-full bg-whatsapp px-7 py-3.5 text-sm font-semibold text-white shadow-md transition-all duration-300 hover:bg-whatsapp-dark hover:shadow-lg active:scale-[0.98]"
              >
                <WhatsAppIcon className="h-4 w-4" />
                <span>Order on WhatsApp</span>
              </a>

              <a
                href="#products"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-chocolate/25 bg-white/75 px-7 py-3.5 text-sm font-semibold text-chocolate transition-all duration-300 hover:border-gold hover:bg-cream"
              >
                <span>Explore Creations</span>
                <ArrowDownRight className="h-4 w-4 text-gold-dark" aria-hidden="true" />
              </a>
            </div>

            {/* Authentic Metadata Strip */}
            <dl className="mt-10 grid grid-cols-1 gap-4 border-t border-gold/25 pt-6 sm:grid-cols-3">
              <div>
                <dt className="text-[11px] font-semibold tracking-[0.16em] text-taupe uppercase">
                  Specialty
                </dt>
                <dd className="mt-1 text-sm font-medium text-chocolate">
                  Homemade Cakes &amp; Savoury
                </dd>
              </div>
              <div>
                <dt className="text-[11px] font-semibold tracking-[0.16em] text-taupe uppercase">
                  Location
                </dt>
                <dd className="mt-1 flex items-center gap-1.5 text-sm font-medium text-chocolate">
                  <MapPin className="h-3.5 w-3.5 shrink-0 text-gold-dark" aria-hidden="true" />
                  <span>Around Kelaniya</span>
                </dd>
              </div>
              <div>
                <dt className="text-[11px] font-semibold tracking-[0.16em] text-taupe uppercase">
                  WhatsApp Orders
                </dt>
                <dd className="mt-1 text-sm font-medium text-chocolate">
                  <a
                    href={buildWhatsAppUrl()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="underline decoration-gold/60 underline-offset-4 hover:text-gold-dark"
                  >
                    {WHATSAPP_INTL_DISPLAY}
                  </a>
                </dd>
              </div>
            </dl>
          </motion.div>

          {/* Right Authentic Bakery Showcase Mosaic */}
          <motion.div
            initial={false}
            animate={{ opacity: 1, y: 0 }}
            className="relative lg:col-span-6"
          >
            <div className="grid grid-cols-12 gap-3 sm:gap-4">
              {/* Primary Tall Portrait Frame */}
              <div className="col-span-7 overflow-hidden rounded-3xl border border-gold/25 bg-cream shadow-lg">
                <img
                  src="/images/gallery/birthday-cake-eighteen-floral.webp"
                  alt="Custom pink floral and butterfly 18th birthday cake handcrafted by MOONBEAM"
                  className="h-full max-h-[420px] w-full object-cover transition-transform duration-700 hover:scale-[1.03]"
                  loading="eager"
                  fetchPriority="high"
                  width={960}
                  height={1280}
                />
              </div>

              {/* Right Stacked Authentic Creations */}
              <div className="col-span-5 flex flex-col gap-3 sm:gap-4">
                <div className="overflow-hidden rounded-3xl border border-gold/25 bg-cream shadow-md">
                  <img
                    src="/images/products/dates-cake-sliced.webp"
                    alt="Moist homemade Dates Cake garnished with cashew nuts"
                    className="aspect-[5/4] w-full object-cover transition-transform duration-700 hover:scale-[1.03]"
                    loading="eager"
                    width={1200}
                    height={960}
                  />
                </div>
                <div className="overflow-hidden rounded-3xl border border-gold/25 bg-cream shadow-md">
                  <img
                    src="/images/gallery/brownies-moonbeam-gift-boxes.webp"
                    alt="Homemade brownies packaged in MOONBEAM signature gift boxes"
                    className="aspect-[4/4.3] w-full object-cover transition-transform duration-700 hover:scale-[1.03]"
                    loading="eager"
                    width={900}
                    height={1200}
                  />
                </div>
              </div>
            </div>

            {/* Authentic Crest Floating Stamp */}
            <div className="mt-4 flex items-center gap-3.5 rounded-2xl border border-gold/30 bg-white/95 p-3 shadow-lg backdrop-blur-md sm:absolute sm:-bottom-5 sm:left-6 sm:mt-0 sm:max-w-xs">
              <img
                src="/images/hero/moonbeam-logo.webp"
                alt="Official MOONBEAM crest"
                className="h-14 w-14 shrink-0 rounded-xl border border-gold/20 object-cover"
                width={56}
                height={56}
              />
              <div>
                <p className="font-serif text-base font-semibold text-chocolate">
                  MOONBEAM – Baked with Love!
                </p>
                <p className="text-xs text-taupe">
                  Made with love, baked with Care
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
