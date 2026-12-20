import React from 'react';
import { motion } from 'framer-motion';
import { CAFE_INFO } from '../data/cafeData';

export default function PhilosophySection() {
  return (
    <section
      id="story"
      className="relative border-t border-[#D5C2A5]/10 bg-[#211914] py-24 sm:py-32 px-6"
    >
      <div className="mx-auto max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7 }}
          className="space-y-8 text-center"
        >
          <p className="text-[11px] uppercase tracking-[0.32em] text-[#87966B]">
            Our Philosophy
          </p>
          <h2 className="font-serif text-4xl sm:text-5xl md:text-6xl font-normal leading-tight text-[#F5EFE6]">
            Crafted for the quiet ritual of slow living.
          </h2>
          <p className="mx-auto max-w-2xl text-sm sm:text-base leading-relaxed text-[#D5C2A5]/80">
            {CAFE_INFO.origin} Every bowl is hand-whisked to order with a traditional bamboo
            chasen, honoring centuries of Japanese tea mastery while embracing modern,
            unhurried minimalism.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
