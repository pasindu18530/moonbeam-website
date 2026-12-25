import { MapPin, Phone } from 'lucide-react';
import {
  NAV_ITEMS,
  WHATSAPP_INTL_DISPLAY,
  buildWhatsAppUrl,
} from '@/data/moonbeam';
import { WhatsAppIcon } from './WhatsAppIcon';

export function Footer() {
  return (
    <footer className="border-t border-gold/25 bg-espresso text-ivory">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-12">
          {/* Brand */}
          <div className="md:col-span-5">
            <div className="flex items-center gap-3.5">
              <div className="h-14 w-14 shrink-0 overflow-hidden rounded-full border border-gold/40 bg-white p-0.5">
                <img
                  src="/images/hero/moonbeam-logo.webp"
                  alt="MOONBEAM Logo"
                  loading="lazy"
                  className="h-full w-full rounded-full object-cover"
                  width={56}
                  height={56}
                />
              </div>
              <div>
                <p className="font-serif text-2xl font-bold tracking-[0.16em] text-ivory">
                  MOONBEAM
                </p>
                <p className="text-xs tracking-wider text-gold-light uppercase">
                  Baked with Love!
                </p>
              </div>
            </div>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-ivory/75">
              We create delicious homemade cakes, brownies and sweet treats with
              love and care. We also offer beautiful Mirror Deco creations to
              make your special moments even more memorable.
            </p>
          </div>

          {/* Quick Links */}
          <div className="md:col-span-3">
            <h3 className="font-serif text-lg font-semibold text-gold-light">
              Explore
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {NAV_ITEMS.map((item) => (
                <li key={item.id}>
                  <a
                    href={item.href}
                    className="text-ivory/80 transition hover:text-gold-light"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact & Delivery */}
          <div className="md:col-span-4">
            <h3 className="font-serif text-lg font-semibold text-gold-light">
              Orders &amp; Delivery
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-ivory/80">
              <li className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 shrink-0 text-gold-light" aria-hidden="true" />
                <a
                  href={buildWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white hover:underline"
                >
                  WhatsApp: {WHATSAPP_INTL_DISPLAY}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <MapPin className="h-4 w-4 shrink-0 text-gold-light" aria-hidden="true" />
                <span>Kelaniya, Sri Lanka</span>
              </li>
              <li className="text-xs leading-relaxed text-ivory/65">
                Delivery available around Kelaniya. Collection from a nearby
                collection point can also be arranged.
              </li>
            </ul>

            <a
              href={buildWhatsAppUrl(
                'Hello MOONBEAM! I would like to place an order.'
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-flex items-center gap-2 rounded-full bg-whatsapp px-5 py-2.5 text-xs font-semibold text-white transition hover:bg-whatsapp-dark"
            >
              <WhatsAppIcon className="h-4 w-4" />
              <span>Order on WhatsApp</span>
            </a>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-6 pb-16 text-xs text-ivory/75 sm:flex-row sm:pb-0 sm:pr-52">
          <p>© {new Date().getFullYear()} MOONBEAM. All rights reserved.</p>
          <p>Quality, creativity and happiness in every creation.</p>
        </div>
      </div>
    </footer>
  );
}
