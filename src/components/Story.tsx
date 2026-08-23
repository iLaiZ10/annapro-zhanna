import React from 'react';

export default function Story() {
  return (
    <section id="story" className="py-24 bg-brand-white text-brand-black overflow-hidden">
      <div className="container mx-auto px-4 md:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          
          <div className="order-2 lg:order-1 relative">
             <div className="absolute -inset-4 bg-brand-yellow/10 transform rotate-3"></div>
             <div className="relative aspect-[4/5] shadow-2xl overflow-hidden">
                <img src="/zhanna-1.jpg" alt="ז׳אנה פיקובסקי" className="w-full h-full object-cover" />
             </div>
          </div>

          <div className="order-1 lg:order-2">
            <h2 className="text-3xl md:text-5xl font-black leading-tight mb-8">
              ממערכות שבהן אין מקום לסיסמאות —
              <br/>
              <span className="text-brand-yellow drop-shadow-md">לעסקים שחייבים לעבוד במציאות.</span>
            </h2>
            
            <div className="space-y-6 text-lg text-gray-700 leading-relaxed mb-10">
              <p>
                במשך 18 שנים ז׳אנה פיקובסקי שירתה בתפקידי פיקוד, ניהול, מטה ומחקר בחיל הרפואה. שם היא למדה שמערכת מורכבת לא מתנהלת על הבטחות. היא דורשת אבחון מדויק, תוכנית פעולה, ניהול אנשים ואחריות לתוצאה.
              </p>
              <p>
                אחרי משברים ושינויים משמעותיים בחייה, ז׳אנה בחרה לבנות את עצמה מחדש ולהפוך את הידע והניסיון שלה לשליחות חדשה: לעזור לנשים להפוך את היכולת שלהן לעצמאות, הכנסה ועסק אמיתי.
              </p>
            </div>

            <div className="bg-brand-cream p-8 border-r-8 border-brand-yellow mb-10">
              <p className="text-2xl font-black italic">
                ״אני לא רוצה שתצאי מהתהליך עם מחברת מלאה.<br/>
                אני רוצה שתצאי עם עסק שעובד.״
              </p>
            </div>

            <button className="bg-brand-black text-brand-white px-8 py-4 font-bold hover:bg-brand-yellow hover:text-brand-black transition-colors uppercase">
              הסיפור המלא של ז׳אנה
            </button>
          </div>

        </div>
      </div>
    </section>
  );
}
