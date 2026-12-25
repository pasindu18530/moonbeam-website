import { motion } from 'framer-motion';
import { Award, Heart, Sparkles, Utensils } from 'lucide-react';
import { WHY_CHOOSE_ITEMS, type ValuePillar } from '@/data/moonbeam';
import { SectionHeading } from './SectionHeading';

const ICON_MAP: Record<ValuePillar['iconName'], typeof Heart> = {
  Heart,
  Sparkles,
  Award,
  Utensils,
};

export function WhyChooseUs() {
  return (
    <section className="bg-chocolate py-16 text-ivory sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Our Promise"
          title="Why Choose MOONBEAM"
          subtitle="Quality, creativity and happiness in every creation—crafted at home in Kelaniya with genuine care."
          light
        />

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {WHY_CHOOSE_ITEMS.map((pillar, idx) => {
            const Icon = ICON_MAP[pillar.iconName];
            return (
              <motion.div
                key={pillar.title}
                initial={{ opacity: 0.9 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true, amount: 0.05 }}
                transition={{ duration: 0.35, delay: idx * 0.05 }}
                className="rounded-3xl border border-gold/25 bg-espresso/45 p-6 transition-colors duration-300 hover:border-gold/55 hover:bg-espresso/65"
              >
                <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl border border-gold/35 bg-gold/15 text-gold-light">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </div>
                <h3 className="mt-5 font-serif text-2xl font-semibold text-ivory">
                  {pillar.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-ivory/80">
                  {pillar.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
