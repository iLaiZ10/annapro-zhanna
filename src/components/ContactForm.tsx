import React, { useState } from 'react';

export default function ContactForm() {
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // TODO: Connect to CRM/Backend
    setIsSubmitted(true);
  };

  return (
    <section id="contact" className="py-24 bg-brand-black text-brand-white">
      <div className="container mx-auto px-4 md:px-8 max-w-5xl">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20">
          
          <div>
            <h2 className="text-4xl md:text-5xl font-black mb-6 leading-tight">
              החלום שלך לא צריך עוד זמן.<br/>
              <span className="text-brand-yellow">הוא צריך תוכנית.</span>
            </h2>
            <p className="text-lg md:text-xl text-brand-gray leading-relaxed mb-8">
              השאירי פרטים לשיחת אבחון קצרה. נבין איפה את נמצאת, מה את רוצה לבנות והאם המעטפת של ז׳אנה מתאימה לשלב שלך.
            </p>
          </div>

          <div className="bg-brand-cream text-brand-black p-8 md:p-10 shadow-2xl">
            {isSubmitted ? (
              <div className="h-full flex flex-col items-center justify-center text-center py-12">
                <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mb-6">
                  <span className="text-green-600 text-4xl">✓</span>
                </div>
                <h3 className="text-2xl font-black mb-2">הפרטים התקבלו בהצלחה</h3>
                <p className="text-gray-600">ניצור איתך קשר בהקדם לתיאום שיחת האבחון.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <div>
                    <label htmlFor="fullName" className="block text-sm font-bold mb-2">שם מלא *</label>
                    <input type="text" id="fullName" required className="w-full bg-white border border-gray-300 p-3 focus:outline-none focus:border-brand-black focus:ring-1 focus:ring-brand-black" />
                  </div>
                  <div>
                    <label htmlFor="phone" className="block text-sm font-bold mb-2">טלפון *</label>
                    <input type="tel" id="phone" required dir="ltr" className="w-full bg-white border border-gray-300 p-3 text-right focus:outline-none focus:border-brand-black focus:ring-1 focus:ring-brand-black" />
                  </div>
                </div>

                <div>
                  <label htmlFor="email" className="block text-sm font-bold mb-2">אימייל</label>
                  <input type="email" id="email" dir="ltr" className="w-full bg-white border border-gray-300 p-3 text-right focus:outline-none focus:border-brand-black focus:ring-1 focus:ring-brand-black" />
                </div>

                <div>
                  <label htmlFor="currentStatus" className="block text-sm font-bold mb-2">מה את עושה היום?</label>
                  <input type="text" id="currentStatus" className="w-full bg-white border border-gray-300 p-3 focus:outline-none focus:border-brand-black focus:ring-1 focus:ring-brand-black" />
                </div>

                <div>
                  <label className="block text-sm font-bold mb-2">האם כבר יש לך עסק?</label>
                  <div className="flex gap-4">
                    <label className="flex items-center">
                      <input type="radio" name="hasBusiness" value="yes" className="mr-2 ml-2 text-brand-black focus:ring-brand-black" />
                      כן
                    </label>
                    <label className="flex items-center">
                      <input type="radio" name="hasBusiness" value="no" className="mr-2 ml-2 text-brand-black focus:ring-brand-black" />
                      לא
                    </label>
                  </div>
                </div>

                <div>
                  <label htmlFor="goal" className="block text-sm font-bold mb-2">מה היית רוצה להשיג בחצי השנה הקרובה?</label>
                  <textarea id="goal" rows={2} className="w-full bg-white border border-gray-300 p-3 focus:outline-none focus:border-brand-black focus:ring-1 focus:ring-brand-black"></textarea>
                </div>

                <div>
                  <label htmlFor="obstacle" className="block text-sm font-bold mb-2">מה הדבר העיקרי שעוצר אותך כרגע?</label>
                  <textarea id="obstacle" rows={2} className="w-full bg-white border border-gray-300 p-3 focus:outline-none focus:border-brand-black focus:ring-1 focus:ring-brand-black"></textarea>
                </div>

                <div className="flex items-start pt-2">
                  <input type="checkbox" id="privacy" required className="mt-1 mr-2 ml-2 text-brand-black focus:ring-brand-black" />
                  <label htmlFor="privacy" className="text-xs text-gray-500">
                    אני מאשרת את מדיניות הפרטיות ואת קבלת הפנייה.
                  </label>
                </div>

                <button type="submit" className="w-full bg-brand-black text-brand-yellow py-4 font-black text-xl hover:bg-brand-yellow hover:text-brand-black transition-colors uppercase mt-4">
                  אני רוצה לבדוק התאמה
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
