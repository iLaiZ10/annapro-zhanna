import React from 'react';

const TRACKS = [
  {
    title: 'מעטפת להקמת עסק',
    subtitle: 'לנשים שכירות או בתחילת הדרך שרוצות להפוך ידע, ניסיון או חלום לעסק אמיתי.',
    points: [
      'מודל עסקי והצעת ערך.',
      'תמחור וחבילות.',
      'מסרים ושפה שיווקית.',
      'תשתיות שיווק ומכירה.',
      'ליווי עד היציאה לשטח.'
    ],
    cta: 'בדיקת התאמה למסלול',
    highlight: true
  },
  {
    title: 'מערכת לצמיחת עסק קיים',
    subtitle: 'לבעלות עסק שכבר מוכרות, אבל רוצות יותר סדר, יציבות, רווחיות ושליטה.',
    points: [
      'מיפוי העסק.',
      'שיפור תמחור ורווחיות.',
      'בניית תהליכי שיווק ומכירה.',
      'דיוק מסרים.',
      'מערכת לצמיחה עקבית.'
    ],
    cta: 'אני רוצה לצמוח',
    highlight: false
  },
  {
    title: 'הרצאות וסדנאות',
    subtitle: 'לארגונים, צוותים וכנסים שרוצים לחזק קבלת החלטות, חוסן, מנהיגות ואחריות אישית.',
    points: [],
    cta: 'הזמנת הרצאה',
    highlight: false
  }
];

export default function Tracks() {
  return (
    <section id="tracks" className="py-24 bg-brand-white text-brand-black">
      <div className="container mx-auto px-4 md:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-4xl md:text-5xl font-black mb-6">
            לא כולן נמצאות באותו שלב.<br/>
            לכן גם הדרך לא נראית אותו דבר.
          </h2>
          <div className="w-16 h-2 bg-brand-yellow mx-auto"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto items-stretch">
          {TRACKS.map((track, idx) => (
            <div 
              key={idx} 
              className={`flex flex-col border-2 ${track.highlight ? 'border-brand-yellow relative transform md:-translate-y-4 shadow-xl' : 'border-gray-200'} p-8 bg-brand-white h-full`}
            >
              {track.highlight && (
                <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-brand-yellow px-4 py-1 text-sm font-bold uppercase tracking-wider">
                  המסלול המרכזי
                </div>
              )}
              <h3 className="text-2xl font-black mb-4">{track.title}</h3>
              <p className="text-gray-600 mb-8 font-medium">
                {track.subtitle}
              </p>
              
              {track.points.length > 0 && (
                <ul className="space-y-3 mb-8 flex-1">
                  {track.points.map((point, pIdx) => (
                    <li key={pIdx} className="flex items-start">
                      <span className="text-brand-yellow mr-2 ml-2">■</span>
                      <span className="font-medium">{point}</span>
                    </li>
                  ))}
                </ul>
              )}
              
              <div className="mt-auto pt-8">
                <button className={`w-full py-4 font-bold uppercase transition-colors ${track.highlight ? 'bg-brand-black text-brand-yellow hover:bg-brand-yellow hover:text-brand-black' : 'bg-gray-100 text-brand-black hover:bg-brand-yellow'}`}>
                  {track.cta}
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
