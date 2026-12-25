import { motion } from 'framer-motion';
import { MapPin, PackageCheck, Truck } from 'lucide-react';
import { DELIVERY_INFO, buildWhatsAppUrl } from '@/data/moonbeam';
import { SectionHeading } from './SectionHeading';
import { WhatsAppIcon } from './WhatsAppIcon';

const DELIVERY_ICONS = [Truck, PackageCheck, WhatsAppIcon];

export function DeliverySection() {
  return (
    <section className="bg-cream/65 py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Delivery Information"
          title={DELIVERY_INFO.heading}
          subtitle="MOONBEAM offers delivery around Kelaniya, with flexible collection also available."
        />

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {DELIVERY_INFO.details.map((item, idx) => {
            const Icon = DELIVERY_ICONS[idx] ?? Truck;
            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0.9 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true, amount: 0.05 }}
                transition={{ duration: 0.35, delay: idx * 0.05 }}
                className="flex flex-col justify-between rounded-3xl border border-gold/25 bg-white/90 p-7 shadow-[0_10px_32px_-16px_rgba(43,26,18,0.12)]"
              >
                <div>
                  <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl border border-gold/30 bg-cream text-gold-dark">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <h3 className="mt-5 font-serif text-2xl font-semibold text-chocolate">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-taupe">
                    {item.body}
                  </p>
                </div>

                {idx === 2 && (
                  <a
                    href={buildWhatsAppUrl(
                      'Hello MOONBEAM! Could you please share delivery details and charges around Kelaniya?'
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-6 inline-flex items-center gap-2 self-start text-sm font-semibold text-whatsapp underline decoration-whatsapp/40 underline-offset-4 hover:text-whatsapp-dark"
                  >
                    <span>Ask about delivery on WhatsApp →</span>
                  </a>
                )}
              </motion.div>
            );
          })}
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-4 rounded-3xl border border-gold/30 bg-ivory p-6 text-center shadow-sm sm:flex-row sm:px-8 sm:text-left">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-cream text-gold-dark">
              <MapPin className="h-5 w-5" aria-hidden="true" />
            </div>
            <div>
              <p className="font-serif text-xl font-semibold text-chocolate">
                Serving {DELIVERY_INFO.location}
              </p>
              <p className="text-sm text-taupe">{DELIVERY_INFO.closing}</p>
            </div>
          </div>
          <a
            href={buildWhatsAppUrl(
              'Hello MOONBEAM! I would like to arrange delivery or collection in Kelaniya.'
            )}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex shrink-0 items-center gap-2 rounded-full bg-chocolate px-6 py-3 text-sm font-semibold text-ivory transition hover:bg-cocoa"
          >
            <WhatsAppIcon className="h-4 w-4 text-gold-light" />
            <span>Check Availability</span>
          </a>
        </div>
      </div>
    </section>
  );
}
