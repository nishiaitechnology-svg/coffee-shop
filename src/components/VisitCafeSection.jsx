import React from 'react';
import { MapPin, Clock, Mail, Phone } from 'lucide-react';
import { CAFE_INFO } from '../data/cafeData';

export default function VisitCafeSection() {
  return (
    <section
      id="contact"
      className="relative border-t border-[#D5C2A5]/10 bg-[#100D0B] py-24 sm:py-28 px-6"
    >
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-12 lg:grid-cols-2 lg:items-center">
        <div className="space-y-5">
          <p className="text-[11px] uppercase tracking-[0.32em] text-[#87966B]">
            Visit Our Café
          </p>
          <h2 className="font-serif text-4xl sm:text-5xl text-[#F5EFE6]">
            Find your quiet corner in SoHo.
          </h2>
          <p className="max-w-md text-sm leading-relaxed text-[#D5C2A5]/75">
            Walk-ins are always welcome at our tasting bar. For private tea ceremonies or
            table reservations, reach out to our concierge.
          </p>
          <a
            href={`mailto:${CAFE_INFO.contact.email}`}
            className="inline-block rounded-full border border-[#87966B] bg-[#87966B]/15 px-7 py-3 text-[11px] font-medium uppercase tracking-[0.22em] text-[#F5EFE6] hover:bg-[#87966B] hover:text-[#100D0B] transition-colors"
          >
            Reserve a Tasting
          </a>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          <div className="rounded-2xl border border-[#D5C2A5]/12 bg-[#211914]/70 p-6 space-y-2">
            <MapPin className="w-4 h-4 text-[#87966B]" />
            <h3 className="font-serif text-lg text-[#F5EFE6]">Location</h3>
            <p className="text-xs leading-relaxed text-[#D5C2A5]/80">{CAFE_INFO.location}</p>
          </div>

          <div className="rounded-2xl border border-[#D5C2A5]/12 bg-[#211914]/70 p-6 space-y-2">
            <Clock className="w-4 h-4 text-[#87966B]" />
            <h3 className="font-serif text-lg text-[#F5EFE6]">Opening Hours</h3>
            <p className="text-xs leading-relaxed text-[#D5C2A5]/80">
              {CAFE_INFO.hours.weekdays}
              <br />
              {CAFE_INFO.hours.weekends}
            </p>
          </div>

          <div className="rounded-2xl border border-[#D5C2A5]/12 bg-[#211914]/70 p-6 space-y-2 sm:col-span-2">
            <div className="flex flex-wrap gap-6 text-xs text-[#D5C2A5]/80">
              <span className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-[#87966B]" />
                {CAFE_INFO.contact.email}
              </span>
              <span className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-[#87966B]" />
                {CAFE_INFO.contact.phone}
              </span>
            </div>
          </div>
        </div>
      </div>

      <footer className="mx-auto mt-20 max-w-7xl border-t border-[#D5C2A5]/10 pt-8 text-center text-[11px] tracking-[0.2em] text-[#D5C2A5]/50">
        © {new Date().getFullYear()} {CAFE_INFO.brandName}. ALL RIGHTS RESERVED.
      </footer>
    </section>
  );
}
