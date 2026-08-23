import React from 'react';
import { Check, X } from 'lucide-react';

export default function TargetAudience() {
  return (
    <section className="py-24 bg-brand-cream text-brand-black">
      <div className="container mx-auto px-4 md:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-4xl md:text-5xl font-black mb-6">
            זה לא מתאים לכל אחת.<br/>
            וזה בדיוק העניין.
          </h2>
          <div className="w-16 h-2 bg-brand-yellow mx-auto"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {/* Fit */}
          <div className="bg-brand-white p-8 md:p-12 border-t-8 border-brand-black shadow-lg">
            <h3 className="text-2xl font-bold mb-6 text-brand-black">התהליך מתאים לך אם:</h3>
            <ul className="space-y-4">
              {[
                'יש לך ידע, מקצוע או רעיון שאפשר להפוך להצעה.',
                'את מוכנה לפעול ולא רק לצבור ידע.',
                'את רוצה לבנות תשתית אמיתית.',
                'את מוכנה לקבל החלטות ולצאת מאזור הנוחות.',
                'את מחפשת מעטפת וליווי ולא פתרון קסם.'
              ].map((item, idx) => (
                <li key={idx} className="flex items-start font-medium text-gray-700">
                  <Check className="text-green-600 mr-3 ml-2 shrink-0 mt-0.5" size={20} />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Not Fit */}
          <div className="bg-brand-white p-8 md:p-12 border-t-8 border-gray-300 shadow-sm opacity-80">
            <h3 className="text-2xl font-bold mb-6 text-gray-500">התהליך פחות מתאים אם:</h3>
            <ul className="space-y-4">
              {[
                'את מחפשת הכנסה מיידית ללא השקעה ועבודה.',
                'את רוצה שמישהו יבנה הכול בלי מעורבות שלך.',
                'את מחפשת עוד קורס לצפייה בזמן הפנוי.',
                'את לא מוכנה לבדוק, לשנות וליישם.'
              ].map((item, idx) => (
                <li key={idx} className="flex items-start font-medium text-gray-500">
                  <X className="text-red-400 mr-3 ml-2 shrink-0 mt-0.5" size={20} />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-16 text-center">
          <a href="#contact" className="inline-block bg-brand-yellow text-brand-black px-12 py-5 font-black text-xl hover:bg-brand-black hover:text-brand-yellow transition-colors uppercase shadow-xl">
            בדקי אם יש התאמה
          </a>
        </div>
      </div>
    </section>
  );
}
