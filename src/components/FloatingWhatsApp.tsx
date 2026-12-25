import { motion } from 'framer-motion';
import { buildWhatsAppUrl } from '@/data/moonbeam';
import { WhatsAppIcon } from './WhatsAppIcon';

export function FloatingWhatsApp() {
  return (
    <motion.a
      href={buildWhatsAppUrl(
        'Hello MOONBEAM! I would like to inquire about placing an order.'
      )}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Order on WhatsApp — MOONBEAM"
      initial={{ opacity: 0, scale: 0.85, y: 12 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ duration: 0.45, delay: 0.5 }}
      className="group fixed bottom-5 right-5 z-40 inline-flex items-center gap-2.5 rounded-full bg-whatsapp px-4 py-3.5 text-sm font-semibold text-white shadow-[0_12px_32px_-8px_rgba(24,119,73,0.65)] transition-all duration-300 hover:bg-whatsapp-dark hover:scale-105 sm:bottom-6 sm:right-6 sm:px-5"
    >
      <WhatsAppIcon className="h-5 w-5 shrink-0" />
      <span className="hidden sm:inline">Order on WhatsApp</span>
    </motion.a>
  );
}
