import React from 'react';

const STEPS = [
  {
    num: '01',
    title: 'אבחון',
    desc: 'מבינים איפה את נמצאת, מה מעכב אותך ומה נכון לבנות.'
  },
  {
    num: '02',
    title: 'אסטרטגיה',
    desc: 'מגדירים קהל, הצעה, תמחור, מסרים, שיווק ותהליך מכירה.'
  },
  {
    num: '03',
    title: 'ביצוע',
    desc: 'מקימים את התשתיות ומוציאים את העסק לשטח בצורה מסודרת.'
  },
  {
    num: '04',
    title: 'מדידה וצמיחה',
    desc: 'בודקים נתונים, משפרים את המערכת ומגדילים את מה שעובד.'
  }
];

export default function Methodology() {
  return (
    <section id="methodology" className="py-24 bg-brand-cream text-brand-black">
      <div className="container mx-auto px-4 md:px-8">
        <div className="mb-16">
          <h2 className="text-4xl md:text-5xl font-black mb-4">
            מערכת אחת. ארבעה שלבים.<br/>
            מטרה אחת: <span className="relative inline-block px-2"><span className="relative z-10">עסק שעובד.</span><span className="absolute bottom-1 left-0 right-0 h-3 bg-brand-yellow z-0"></span></span>
          </h2>
        </div>

        <div className="relative">
          {/* Desktop Timeline Line */}
          <div className="hidden lg:block absolute top-12 left-0 right-0 h-1 bg-gray-200">
             <div className="absolute top-0 right-0 h-full bg-brand-yellow w-1/4"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8">
            {STEPS.map((step, idx) => (
              <div key={idx} className="relative z-10">
                {/* Number Circle */}
                <div className="w-24 h-24 bg-brand-white border-4 border-brand-cream shadow-xl rounded-full flex items-center justify-center text-3xl font-black mb-8 lg:mx-auto">
                  {step.num}
                </div>
                
                <div className="lg:text-center pr-6 lg:pr-0 border-r-4 lg:border-r-0 border-brand-yellow">
                  <h3 className="text-2xl font-bold mb-4">{step.title}</h3>
                  <p className="text-gray-700 leading-relaxed text-lg">
                    {step.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
