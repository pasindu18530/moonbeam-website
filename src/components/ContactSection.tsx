import { useState, type FormEvent } from 'react';
import { motion } from 'framer-motion';
import { Check, Copy, MapPin, Phone, Truck } from 'lucide-react';
import {
  WHATSAPP_INTL_DISPLAY,
  WHATSAPP_LOCAL_DISPLAY,
  buildWhatsAppUrl,
} from '@/data/moonbeam';
import { SectionHeading } from './SectionHeading';
import { WhatsAppIcon } from './WhatsAppIcon';

const INQUIRY_ITEMS = [
  'Birthday Cakes',
  'Delicious Homemade Brownies',
  'Traditional Sri Lankan Wedding Rich Cake',
  'Love Cake',
  'Dates Cake',
  'Classic Homemade Cakes (Butter / Chocolate / Coffee / Marble)',
  'Special Treats (Cupcakes / Swiss Rolls / Banana / Yule Log)',
  'Pineapple Gateau',
  'Savoury Treats (Rolls / Cutlets / Patties / Sandwiches)',
  'Freshly Baked Cookies',
  'Mirror Deco Creations',
  'Custom Assortment / Other',
];

export function ContactSection() {
  const [selectedProduct, setSelectedProduct] = useState(INQUIRY_ITEMS[0]);
  const [fulfillment, setFulfillment] = useState<'delivery' | 'collection'>(
    'delivery'
  );
  const [notes, setNotes] = useState('');
  const [copied, setCopied] = useState(false);

  const handleCopyNumber = async () => {
    try {
      await navigator.clipboard.writeText(WHATSAPP_INTL_DISPLAY);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      // Clipboard API may be unavailable in restricted contexts
    }
  };

  const handleOrderSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const fulfillmentLabel =
      fulfillment === 'delivery'
        ? 'Delivery around Kelaniya'
        : 'Collection from nearby collection point';
    const messageLines = [
      `Hello MOONBEAM!`,
      `I would like to inquire about ordering: ${selectedProduct}.`,
      `Preferred option: ${fulfillmentLabel}.`,
    ];
    if (notes.trim()) {
      messageLines.push(`Details / Notes: ${notes.trim()}`);
    }
    const url = buildWhatsAppUrl(messageLines.join('\n'));
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  return (
    <section id="contact" className="bg-ivory py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Contact Us"
          title="Order & Inquiries"
          subtitle="We would love to hear from you! For orders and inquiries, reach out directly on WhatsApp or prepare your custom order message below."
        />

        <div className="mt-12 grid gap-8 lg:grid-cols-12">
          {/* Direct Contact Details */}
          <motion.div
            initial={{ opacity: 0.9 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true, amount: 0.05 }}
            transition={{ duration: 0.35 }}
            className="flex flex-col justify-between rounded-3xl border border-gold/30 bg-cream/65 p-7 sm:p-9 lg:col-span-5"
          >
            <div>
              <span className="text-xs font-semibold tracking-[0.2em] text-gold-dark uppercase">
                MOONBEAM Kelaniya
              </span>
              <h3 className="mt-2 font-serif text-3xl font-semibold text-chocolate">
                Let’s Sweeten Your Moment
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-taupe">
                We would love to hear from you! For orders, custom cake
                designs, Mirror Deco inquiries, and delivery details, connect
                with us directly on WhatsApp.
              </p>

              <div className="mt-8 space-y-5">
                <div className="flex items-start gap-4 rounded-2xl border border-gold/25 bg-white/85 p-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-whatsapp/12 text-whatsapp">
                    <Phone className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="text-xs font-semibold tracking-wider text-taupe uppercase">
                      WhatsApp
                    </p>
                    <p className="mt-0.5 text-lg font-semibold text-chocolate">
                      {WHATSAPP_INTL_DISPLAY}
                    </p>
                    <p className="text-xs text-taupe">
                      Local: {WHATSAPP_LOCAL_DISPLAY}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={handleCopyNumber}
                    aria-label="Copy WhatsApp phone number"
                    className="inline-flex items-center gap-1 rounded-full border border-gold/30 bg-ivory px-3 py-1.5 text-xs font-medium text-chocolate transition hover:bg-cream cursor-pointer"
                  >
                    {copied ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-whatsapp" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>

                <div className="flex items-start gap-4 rounded-2xl border border-gold/25 bg-white/85 p-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-cream text-gold-dark">
                    <MapPin className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold tracking-wider text-taupe uppercase">
                      Location
                    </p>
                    <p className="mt-0.5 text-base font-semibold text-chocolate">
                      Kelaniya, Sri Lanka
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4 rounded-2xl border border-gold/25 bg-white/85 p-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-cream text-gold-dark">
                    <Truck className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold tracking-wider text-taupe uppercase">
                      Delivery &amp; Collection
                    </p>
                    <p className="mt-0.5 text-sm leading-relaxed text-cocoa">
                      Available around Kelaniya. Collection can also be
                      arranged.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-8 border-t border-gold/25 pt-6">
              <a
                href={buildWhatsAppUrl(
                  'Hello MOONBEAM! I would like to place an order or ask a question.'
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="flex w-full items-center justify-center gap-2.5 rounded-full bg-whatsapp px-6 py-3.5 text-sm font-semibold text-white shadow-md transition hover:bg-whatsapp-dark"
              >
                <WhatsAppIcon className="h-4 w-4" />
                <span>Chat Directly on WhatsApp</span>
              </a>
              <p className="mt-3 text-center font-serif text-base italic text-taupe">
                MOONBEAM – Baked with Love!
              </p>
            </div>
          </motion.div>

          {/* Interactive WhatsApp Order Composer */}
          <motion.div
            initial={{ opacity: 0.9 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true, amount: 0.05 }}
            transition={{ duration: 0.35, delay: 0.05 }}
            className="rounded-3xl border border-gold/30 bg-white/95 p-7 shadow-[0_14px_45px_-20px_rgba(43,26,18,0.14)] sm:p-9 lg:col-span-7"
          >
            <span className="text-xs font-semibold tracking-[0.2em] text-gold-dark uppercase">
              Quick WhatsApp Composer
            </span>
            <h3 className="mt-2 font-serif text-3xl font-semibold text-chocolate">
              Compose Your Order Inquiry
            </h3>
            <p className="mt-2 text-sm text-taupe">
              Select the creation you’re interested in and we’ll open WhatsApp
              with your message pre-filled and ready to send.
            </p>

            <form onSubmit={handleOrderSubmit} className="mt-7 space-y-6">
              <div>
                <label
                  htmlFor="moonbeam-product-select"
                  className="block text-xs font-semibold tracking-wider text-cocoa uppercase"
                >
                  Select Product or Creation
                </label>
                <select
                  id="moonbeam-product-select"
                  value={selectedProduct}
                  onChange={(e) => setSelectedProduct(e.target.value)}
                  className="mt-2 w-full rounded-xl border border-gold/35 bg-ivory px-4 py-3 text-sm font-medium text-chocolate transition focus:border-gold focus:outline-none"
                >
                  {INQUIRY_ITEMS.map((item) => (
                    <option key={item} value={item}>
                      {item}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <span className="block text-xs font-semibold tracking-wider text-cocoa uppercase">
                  Delivery or Collection Preference
                </span>
                <div className="mt-2 grid gap-3 sm:grid-cols-2">
                  <button
                    type="button"
                    onClick={() => setFulfillment('delivery')}
                    className={`rounded-xl border px-4 py-3 text-left text-sm font-medium transition cursor-pointer ${
                      fulfillment === 'delivery'
                        ? 'border-chocolate bg-chocolate text-ivory shadow-sm'
                        : 'border-gold/30 bg-ivory text-cocoa hover:border-gold'
                    }`}
                  >
                    <span className="block font-semibold">
                      Delivery around Kelaniya
                    </span>
                    <span
                      className={`mt-0.5 block text-xs ${
                        fulfillment === 'delivery'
                          ? 'text-ivory/80'
                          : 'text-taupe'
                      }`}
                    >
                      Ask for delivery details &amp; charges
                    </span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setFulfillment('collection')}
                    className={`rounded-xl border px-4 py-3 text-left text-sm font-medium transition cursor-pointer ${
                      fulfillment === 'collection'
                        ? 'border-chocolate bg-chocolate text-ivory shadow-sm'
                        : 'border-gold/30 bg-ivory text-cocoa hover:border-gold'
                    }`}
                  >
                    <span className="block font-semibold">
                      Collection Arrangement
                    </span>
                    <span
                      className={`mt-0.5 block text-xs ${
                        fulfillment === 'collection'
                          ? 'text-ivory/80'
                          : 'text-taupe'
                      }`}
                    >
                      Collect from a nearby collection point
                    </span>
                  </button>
                </div>
              </div>

              <div>
                <label
                  htmlFor="moonbeam-order-notes"
                  className="block text-xs font-semibold tracking-wider text-cocoa uppercase"
                >
                  Occasion, Flavour, or Custom Notes (Optional)
                </label>
                <textarea
                  id="moonbeam-order-notes"
                  rows={4}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="E.g. Birthday date, preferred cake flavour, quantity of brownies or savoury treats, or Mirror Deco inquiry..."
                  className="mt-2 w-full rounded-xl border border-gold/35 bg-ivory px-4 py-3 text-sm text-chocolate placeholder:text-taupe/60 transition focus:border-gold focus:outline-none"
                />
              </div>

              <button
                type="submit"
                className="flex w-full items-center justify-center gap-2.5 rounded-full bg-chocolate px-7 py-4 text-sm font-semibold text-ivory shadow-md transition-all duration-300 hover:bg-whatsapp hover:shadow-lg cursor-pointer"
              >
                <WhatsAppIcon className="h-4 w-4" />
                <span>Send Inquiry via WhatsApp</span>
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
