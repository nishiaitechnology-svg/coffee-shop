import React from 'react';
import { motion } from 'framer-motion';

const RITUAL_STEPS = [
  {
    step: '01',
    title: 'Stone-Milled Tencha',
    detail: 'Shade-grown Uji leaves ground slowly on granite wheels to preserve vibrant chlorophyll and sweet umami.',
  },
  {
    step: '02',
    title: '80-Prong Bamboo Whisk',
    detail: 'Whisked briskly in a handcrafted ceramic chawan until a fine, jade-green microfoam emerges.',
  },
  {
    step: '03',
    title: 'Crystal Ice & Pour',
    detail: 'Poured gently over hand-carved crystal ice and chilled organic milk for a clean, layered finish.',
  },
];

export default function MatchaRitual() {
  return (
    <section
      id="ritual"
      className="relative border-t border-[#D5C2A5]/10 bg-[#30231D]/45 py-24 sm:py-32 px-6"
    >
      <div className="mx-auto max-w-7xl">
        <div className="mb-14 max-w-2xl">
          <p className="text-[11px] uppercase tracking-[0.32em] text-[#87966B]">
            The Matcha Ritual
          </p>
          <h2 className="mt-2 font-serif text-4xl sm:text-5xl text-[#F5EFE6]">
            Precision in every whisk.
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
          {RITUAL_STEPS.map((item, idx) => (
            <motion.div
              key={item.step}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="rounded-2xl border border-[#D5C2A5]/12 bg-[#100D0B]/70 p-7"
            >
              <span className="font-serif text-3xl text-[#87966B]">{item.step}</span>
              <h3 className="mt-4 font-serif text-2xl text-[#F5EFE6]">{item.title}</h3>
              <p className="mt-3 text-xs sm:text-sm leading-relaxed text-[#D5C2A5]/75">
                {item.detail}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
