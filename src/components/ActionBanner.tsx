import React from 'react';

export default function ActionBanner() {
  return (
    <section className="relative py-32 bg-brand-black text-brand-white overflow-hidden flex items-center justify-center">
      <div className="absolute inset-0 overflow-hidden">
        <img src="/zhanna-1.jpg" alt="רקע" className="w-full h-full object-cover object-center opacity-30 grayscale" />
        <div className="absolute inset-0 bg-brand-black/70 mix-blend-multiply"></div>
      </div>
      
      <div className="container mx-auto px-4 md:px-8 relative z-10 text-center">
        <h2 className="text-5xl md:text-7xl lg:text-8xl font-black uppercase tracking-tight leading-none mb-6 drop-shadow-2xl">
          ביטחון לא מגיע<br/>לפני הפעולה.
        </h2>
        <p className="text-2xl md:text-4xl text-brand-yellow font-bold mt-4 drop-shadow-lg">
          הוא נבנה בכל פעם שאת מחליטה לזוז.
        </p>
      </div>
    </section>
  );
}
