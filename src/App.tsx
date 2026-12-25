import { MotionConfig } from 'framer-motion';
import { Navbar } from '@/components/Navbar';
import { HeroSection } from '@/components/HeroSection';
import { FeaturedProducts } from '@/components/FeaturedProducts';
import { ProductCategories } from '@/components/ProductCategories';
import { SpecialCreations } from '@/components/SpecialCreations';
import { ProductGallery } from '@/components/ProductGallery';
import { AboutSection } from '@/components/AboutSection';
import { WhyChooseUs } from '@/components/WhyChooseUs';
import { DeliverySection } from '@/components/DeliverySection';
import { ContactSection } from '@/components/ContactSection';
import { Footer } from '@/components/Footer';
import { FloatingWhatsApp } from '@/components/FloatingWhatsApp';

export function App() {
  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-ivory text-chocolate">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-chocolate focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-ivory focus:shadow-lg"
        >
          Skip to main content
        </a>

        <Navbar />

        <main id="main-content">
          <HeroSection />
          <FeaturedProducts />
          <ProductCategories />
          <SpecialCreations />
          <ProductGallery />
          <AboutSection />
          <WhyChooseUs />
          <DeliverySection />
          <ContactSection />
        </main>

        <Footer />
        <FloatingWhatsApp />
      </div>
    </MotionConfig>
  );
}

export default App;
