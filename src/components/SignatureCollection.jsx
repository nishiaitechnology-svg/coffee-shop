import React from 'react';
import { motion } from 'framer-motion';
import { SIGNATURE_DRINKS, scrollToSection } from '../data/cafeData';

export default function SignatureCollection({ activeDrinkId, onSelectDrink }) {
  return (
    <section
      id="menu"
      className="relative border-t border-[#D5C2A5]/10 bg-[#100D0B] py-24 sm:py-32 px-6"
    >
      <div className="mx-auto max-w-7xl">
        <div className="mb-14 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <p className="text-[11px] uppercase tracking-[0.32em] text-[#87966B]">
              Signature Collection
            </p>
            <h2 className="mt-2 font-serif text-4xl sm:text-5xl text-[#F5EFE6]">
              Four Signature Pours
            </h2>
          </div>
          <p className="max-w-sm text-xs sm:text-sm text-[#D5C2A5]/70">
            Select any pour to preview its flavour profile and ingredients in our tasting bar.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {SIGNATURE_DRINKS.map((drink, idx) => {
            const isSelected = drink.id === activeDrinkId;
            return (
              <motion.article
                key={drink.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, delay: idx * 0.08 }}
                onClick={() => {
                  onSelectDrink(drink.id);
                  scrollToSection('home');
                }}
                className={`group cursor-pointer rounded-2xl border p-6 transition-all duration-300 ${
                  isSelected
                    ? 'border-[#87966B] bg-[#211914]'
                    : 'border-[#D5C2A5]/12 bg-[#211914]/55 hover:border-[#D5C2A5]/35 hover:bg-[#211914]'
                }`}
              >
                <div className="mb-6 flex h-44 items-center justify-center rounded-xl bg-[#100906] overflow-hidden">
                  <img
                    src={drink.image}
                    alt={drink.name}
                    className="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
                  />
                </div>

                <div className="flex items-baseline justify-between gap-2">
                  <h3 className="font-serif text-xl text-[#F5EFE6]">{drink.name}</h3>
                  <span className="text-sm font-medium text-[#87966B]">{drink.price}</span>
                </div>
                <p className="mt-2 text-xs leading-relaxed text-[#D5C2A5]/75">
                  {drink.description}
                </p>

                <div className="mt-4 flex flex-wrap gap-1.5">
                  {drink.tastingNotes.map((note) => (
                    <span
                      key={note}
                      className="rounded-full border border-[#D5C2A5]/15 px-2.5 py-0.5 text-[10px] tracking-wider text-[#D5C2A5]/75"
                    >
                      {note}
                    </span>
                  ))}
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
