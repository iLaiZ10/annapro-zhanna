import React from 'react';

export default function MediaLogos() {
  return (
    <section className="py-12 bg-brand-white border-b border-gray-200 overflow-hidden">
      <div className="container mx-auto px-4 md:px-8 text-center">
        <h3 className="text-sm font-bold text-gray-400 uppercase tracking-widest mb-8">
          הסיפור והגישה של ז׳אנה בתקשורת
        </h3>
        <div className="flex flex-wrap justify-center items-center gap-12 md:gap-24 opacity-50 grayscale hover:grayscale-0 transition-all duration-500">
          {/* Using text for placeholders since we don't have the logos */}
          <div className="text-2xl font-black text-brand-black">מגזין את</div>
          <div className="text-2xl font-black text-brand-black">וואלה!</div>
          <div className="text-2xl font-black text-brand-black">B144</div>
        </div>
      </div>
    </section>
  );
}
