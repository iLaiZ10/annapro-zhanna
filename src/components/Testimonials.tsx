import React from 'react';

export default function Testimonials() {
  return (
    <section id="testimonials" className="py-24 bg-brand-cream text-brand-black">
      <div className="container mx-auto px-4 md:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-black mb-6">
            לא הבטחות.<br/>
            תהליכים שאפשר לראות.
          </h2>
          <div className="w-16 h-2 bg-brand-yellow mx-auto"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {/* Placeholders for actual testimonials */}
          {[1, 2, 3].map((item) => (
            <div key={item} className="bg-brand-white p-8 border border-gray-200 shadow-sm hover:shadow-xl transition-shadow flex flex-col justify-center items-center text-center min-h-[300px]">
              <div className="w-20 h-20 bg-gray-200 rounded-full mb-6 flex items-center justify-center border-2 border-brand-yellow">
                <span className="text-gray-400 text-xs">תמונה</span>
              </div>
              <p className="font-bold text-gray-500 mb-2">כאן יוצג סיפור לקוחה מאומת</p>
              <div className="text-sm text-gray-400 mt-4 space-y-1">
                <p>שם ותחום</p>
                <p>נקודת הפתיחה</p>
                <p>התוצאה</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
