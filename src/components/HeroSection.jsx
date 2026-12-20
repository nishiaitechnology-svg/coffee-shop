import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { SIGNATURE_DRINKS, scrollToSection } from '../data/cafeData';

export default function HeroSection({ activeDrinkId, onSelectDrink }) {
  const activeDrink =
    SIGNATURE_DRINKS.find((d) => d.id === activeDrinkId) || SIGNATURE_DRINKS[0];

  return (
    <section
      id="home"
      className="relative flex min-h-screen flex-col justify-center overflow-hidden pt-24 pb-16 transition-all duration-700"
      style={{ background: activeDrink.gradientBg }}
    >
      {/* Oversized subtle background typography */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-14 flex items-center justify-center overflow-hidden select-none"
      >
        <span className="font-serif text-[24vw] sm:text-[19vw] font-normal tracking-tight text-[#D6C3A5]/[0.055] leading-none">
          Matcha
        </span>
      </div>

      {/* Smooth radial spotlight behind main drink */}
      <motion.div
        key={`spotlight-${activeDrink.id}`}
        initial={{ opacity: 0.4, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8 }}
        className="pointer-events-none absolute left-1/2 top-1/2 h-[460px] w-[460px] -translate-x-1/2 -translate-y-1/2 rounded-full blur-[110px] opacity-25"
        style={{ backgroundColor: activeDrink.accentColor }}
      />

      <div className="relative z-10 mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-10 px-6 lg:grid-cols-12">
        {/* Left: Editorial Copy & CTAs */}
        <div className="lg:col-span-5 space-y-6 text-center lg:text-left">
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-[11px] font-medium uppercase tracking-[0.32em]"
            style={{ color: activeDrink.accentColor }}
          >
            Uji Ceremonial Matcha Bar
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="font-serif text-5xl sm:text-6xl xl:text-7xl font-normal leading-[0.98] tracking-tight text-[#F5EFE6]"
          >
            A MOMENT OF MATCHA.
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="mx-auto lg:mx-0 max-w-md text-sm sm:text-base leading-relaxed text-[#D6C3A5]/80"
          >
            Slow down. Sip deeper. Experience the art of matcha.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="flex flex-wrap items-center justify-center lg:justify-start gap-4 pt-2"
          >
            <button
              type="button"
              onClick={() => scrollToSection('menu')}
              className="rounded-full bg-[#9BAA78] px-7 py-3 text-[11px] font-semibold tracking-[0.22em] text-[#100906] hover:bg-[#adbc8c] transition-colors shadow-lg shadow-black/30"
            >
              EXPLORE THE MENU
            </button>
            <button
              type="button"
              onClick={() => scrollToSection('story')}
              className="rounded-full border border-[#D6C3A5]/30 px-7 py-3 text-[11px] font-medium tracking-[0.22em] text-[#D6C3A5] hover:border-[#D6C3A5] hover:text-[#F5EFE6] transition-colors"
            >
              OUR STORY
            </button>
          </motion.div>
        </div>

        {/* Center: Seamless Iced Matcha Product Photography */}
        <div className="relative flex flex-col items-center justify-center lg:col-span-4 py-4">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeDrink.id}
              initial={{ opacity: 0, y: 18, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -16, scale: 0.96 }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              className="relative z-10 flex flex-col items-center"
            >
              <div className="relative h-80 w-72 sm:h-[460px] sm:w-[360px]">
                <img
                  src={activeDrink.image}
                  alt={activeDrink.name}
                  className="h-full w-full object-contain mix-blend-lighten brightness-95 contrast-125 saturate-125"
                  style={{
                    maskImage: 'radial-gradient(ellipse 52% 66% at 50% 50%, black 35%, transparent 82%)',
                    WebkitMaskImage: 'radial-gradient(ellipse 52% 66% at 50% 50%, black 35%, transparent 82%)',
                  }}
                />
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Right: NOW POURING Product Card */}
        <div className="lg:col-span-3 space-y-5">
          <div className="rounded-2xl border border-[#D6C3A5]/15 bg-[#21130F]/75 p-5 shadow-2xl backdrop-blur-md">
            <div className="flex items-baseline justify-between">
              <span className="text-[10px] uppercase tracking-[0.24em] text-[#D6C3A5]/60">
                Now Pouring
              </span>
              <span className="font-serif text-xl text-[#F5EFE6]">{activeDrink.price}</span>
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={activeDrink.id}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.25 }}
                className="mt-2 space-y-2"
              >
                <h2 className="font-serif text-2xl text-[#F5EFE6]">{activeDrink.name}</h2>
                <p className="text-xs leading-relaxed text-[#D6C3A5]/75">
                  {activeDrink.description}
                </p>
              </motion.div>
            </AnimatePresence>

            <div className="mt-5 grid grid-cols-2 gap-2">
              {SIGNATURE_DRINKS.map((drink) => {
                const isActive = drink.id === activeDrink.id;
                return (
                  <button
                    key={drink.id}
                    type="button"
                    onClick={() => onSelectDrink(drink.id)}
                    className={`rounded-xl border px-3 py-2 text-left text-[11px] transition-all ${
                      isActive
                        ? 'border-[#9BAA78] bg-[#9BAA78]/20 text-[#F5EFE6]'
                        : 'border-[#D6C3A5]/12 bg-[#100906]/50 text-[#D6C3A5]/70 hover:border-[#D6C3A5]/35 hover:text-[#F5EFE6]'
                    }`}
                  >
                    {drink.shortName}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
