import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, MapPin } from 'lucide-react';
import {
  NAV_ITEMS,
  WHATSAPP_LOCAL_DISPLAY,
  buildWhatsAppUrl,
} from '@/data/moonbeam';
import { cn } from '@/lib/utils';
import { WhatsAppIcon } from './WhatsAppIcon';

export function Navbar() {
  const [activeId, setActiveId] = useState<string>('home');
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const sectionIds = NAV_ITEMS.map((item) => item.id);
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visible.length > 0) {
          setActiveId(visible[0].target.id);
        }
      },
      {
        rootMargin: '-25% 0px -55% 0px',
        threshold: [0.1, 0.35, 0.6],
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const handleNavClick = (id: string) => {
    setActiveId(id);
    setMobileOpen(false);
  };

  return (
    <header
      className={cn(
        'fixed inset-x-0 top-0 z-40 transition-all duration-300',
        scrolled
          ? 'border-b border-gold/20 bg-ivory/95 py-2.5 shadow-[0_8px_30px_-14px_rgba(43,26,18,0.14)] backdrop-blur-lg'
          : 'bg-ivory/85 py-3.5 backdrop-blur-md'
      )}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        {/* Brand Identity */}
        <a
          href="#home"
          onClick={() => handleNavClick('home')}
          className="group flex items-center gap-3 focus-visible:outline-none"
        >
          <div className="relative h-11 w-11 shrink-0 overflow-hidden rounded-full border border-gold/35 bg-white p-0.5 shadow-sm transition-transform duration-300 group-hover:scale-105">
            <img
              src="/images/hero/moonbeam-logo.webp"
              alt=""
              className="h-full w-full rounded-full object-cover"
              width={44}
              height={44}
            />
          </div>
          <div className="flex flex-col">
            <span className="font-serif text-xl font-bold tracking-[0.14em] text-chocolate sm:text-2xl">
              MOONBEAM
            </span>
            <span className="hidden items-center gap-1 text-[11px] font-medium tracking-wide text-taupe sm:flex">
              <MapPin className="h-3 w-3 text-gold-dark" aria-hidden="true" />
              Kelaniya, Sri Lanka
            </span>
          </div>
        </a>

        {/* Desktop Navigation */}
        <nav aria-label="Primary Navigation" className="hidden items-center gap-1 lg:flex">
          {NAV_ITEMS.map((item) => {
            const isActive = activeId === item.id;
            return (
              <a
                key={item.id}
                href={item.href}
                onClick={() => handleNavClick(item.id)}
                className={cn(
                  'relative rounded-full px-4 py-2 text-sm font-medium transition-colors duration-200',
                  isActive ? 'text-chocolate' : 'text-taupe hover:text-chocolate'
                )}
              >
                {item.label}
                {isActive && (
                  <motion.span
                    layoutId="nav-active-pill"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    className="absolute inset-x-3 -bottom-0.5 h-0.5 rounded-full bg-gold"
                    aria-hidden="true"
                  />
                )}
              </a>
            );
          })}
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-2.5">
          <a
            href={buildWhatsAppUrl(
              'Hello MOONBEAM! I would like to place an order.'
            )}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden items-center gap-2 rounded-full bg-chocolate px-5 py-2.5 text-sm font-semibold text-ivory shadow-sm transition-all duration-300 hover:bg-cocoa hover:shadow-md sm:inline-flex"
          >
            <WhatsAppIcon className="h-4 w-4 text-gold-light" />
            <span>Order Now</span>
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-chocolate/15 bg-cream/70 text-chocolate transition-colors hover:bg-cream lg:hidden cursor-pointer"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation-drawer"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-navigation-drawer"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25, ease: 'easeInOut' }}
            className="overflow-hidden border-t border-gold/20 bg-ivory/98 shadow-xl backdrop-blur-lg lg:hidden"
          >
            <nav
              aria-label="Mobile Navigation"
              className="mx-auto flex max-w-7xl flex-col gap-1 px-4 py-4 sm:px-6"
            >
              {NAV_ITEMS.map((item) => {
                const isActive = activeId === item.id;
                return (
                  <a
                    key={item.id}
                    href={item.href}
                    onClick={() => handleNavClick(item.id)}
                    className={cn(
                      'flex items-center justify-between rounded-xl px-4 py-3 text-base font-medium transition-colors',
                      isActive
                        ? 'bg-cream text-chocolate font-semibold'
                        : 'text-taupe hover:bg-cream/60 hover:text-chocolate'
                    )}
                  >
                    <span>{item.label}</span>
                    {isActive && (
                      <span
                        className="h-2 w-2 rounded-full bg-gold"
                        aria-hidden="true"
                      />
                    )}
                  </a>
                );
              })}

              <div className="mt-3 border-t border-gold/20 pt-4">
                <a
                  href={buildWhatsAppUrl(
                    'Hello MOONBEAM! I would like to inquire about placing an order.'
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setMobileOpen(false)}
                  className="flex w-full items-center justify-center gap-2 rounded-full bg-whatsapp px-5 py-3 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-whatsapp-dark"
                >
                  <WhatsAppIcon className="h-4 w-4" />
                  <span>Order via WhatsApp ({WHATSAPP_LOCAL_DISPLAY})</span>
                </a>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
