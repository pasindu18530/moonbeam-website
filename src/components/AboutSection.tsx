import { motion } from 'framer-motion';
import { Heart } from 'lucide-react';
import { ABOUT_CONTENT, buildWhatsAppUrl } from '@/data/moonbeam';
import { SectionHeading } from './SectionHeading';
import { WhatsAppIcon } from './WhatsAppIcon';

export function AboutSection() {
  return (
    <section id="about" className="bg-ivory-dark/75 py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          {/* Authentic Brand Imagery Composition */}
          <motion.div
            initial={{ opacity: 0.9 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true, amount: 0.05 }}
            transition={{ duration: 0.4 }}
            className="lg:col-span-6"
          >
            <div className="relative grid grid-cols-12 gap-4">
              <div className="col-span-7 overflow-hidden rounded-3xl border border-gold/25 bg-white shadow-md">
                <img
                  src="/images/gallery/wedding-cake-favor-boxes.webp"
                  alt="MOONBEAM personalized Sri Lankan wedding cake gift boxes and crimson satin favor boxes"
                  loading="lazy"
                  className="aspect-[4/4.5] w-full object-cover"
                />
              </div>
              <div className="col-span-5 flex flex-col justify-between gap-4">
                <div className="overflow-hidden rounded-3xl border border-gold/25 bg-white p-3 shadow-sm">
                  <img
                    src="/images/hero/moonbeam-logo.webp"
                    alt="Official MOONBEAM botanical wreath logo with phone number 076 227 6197"
                    loading="lazy"
                    className="aspect-square w-full rounded-2xl object-contain"
                  />
                </div>
                <div className="overflow-hidden rounded-3xl border border-gold/25 bg-cream shadow-md">
                  <img
                    src="/images/products/love-cake-tea-slice.webp"
                    alt="Homemade traditional Sri Lankan Love Cake slices served on white porcelain"
                    loading="lazy"
                    className="aspect-[4/3.6] w-full object-cover"
                  />
                </div>
              </div>
            </div>
          </motion.div>

          {/* Storytelling Column */}
          <motion.div
            initial={{ opacity: 0.9 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true, amount: 0.05 }}
            transition={{ duration: 0.4 }}
            className="lg:col-span-6"
          >
            <SectionHeading
              eyebrow="About Us"
              title={ABOUT_CONTENT.heading}
              align="left"
            />

            <p className="mt-6 font-serif text-2xl font-semibold italic text-gold-dark">
              {ABOUT_CONTENT.greeting}
            </p>

            <div className="mt-4 space-y-4 text-base leading-relaxed text-cocoa/90">
              {ABOUT_CONTENT.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>

            <div className="mt-6 inline-flex items-center gap-2.5 rounded-2xl border border-gold/30 bg-cream/80 px-5 py-3">
              <Heart
                className="h-4 w-4 shrink-0 fill-crimson text-crimson"
                aria-hidden="true"
              />
              <span className="font-serif text-lg font-semibold text-chocolate">
                {ABOUT_CONTENT.signature}
              </span>
            </div>

            <div className="mt-8">
              <a
                href={buildWhatsAppUrl(
                  'Hello MOONBEAM! I would love to learn more and place an order.'
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 rounded-full bg-chocolate px-7 py-3.5 text-sm font-semibold text-ivory shadow-sm transition-all hover:bg-cocoa hover:shadow-md"
              >
                <WhatsAppIcon className="h-4 w-4 text-gold-light" />
                <span>Chat with MOONBEAM</span>
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
