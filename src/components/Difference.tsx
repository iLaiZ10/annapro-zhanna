import React from 'react';
import { X, Check } from 'lucide-react';
import { motion } from 'framer-motion';

export default function Difference() {
  return (
    <section className="py-24 bg-brand-black text-brand-white overflow-hidden">
      <div className="container mx-auto px-4 md:px-8">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-black mb-6">
            העסק שלך לא צריך<br/>עוד מוטיבציה.
          </h2>
          <p className="text-xl md:text-2xl text-brand-yellow font-bold">
            הוא צריך אבחון, אסטרטגיה, ביצוע ומדידה.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-12 max-w-5xl mx-auto">
          {/* Regular Consulting */}
          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.8 }}
            className="bg-brand-darkgray p-8 md:p-12 border border-white/10 group hover:border-brand-gray/30 transition-colors"
          >
            <h3 className="text-2xl font-bold mb-8 text-brand-gray border-b border-white/10 pb-4">ייעוץ רגיל</h3>
            <ul className="space-y-6">
              {[
                'עוד פגישה.',
                'עוד משימות.',
                'עוד קורס.',
                'את נשארת לבצע לבד.'
              ].map((item, idx) => (
                <li key={idx} className="flex items-start text-brand-gray text-lg">
                  <X className="text-red-500 mr-4 ml-3 shrink-0" size={24} />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Zhanna's Approach */}
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="bg-brand-yellow text-brand-black p-8 md:p-12 relative transform md:-translate-y-4 shadow-2xl hover:shadow-brand-yellow/20 hover:-translate-y-6 transition-all duration-300"
          >
            <div className="flex items-center gap-4 mb-8 border-b border-brand-black/20 pb-4">
              <img src="/zhanna-2.jpg" alt="ז׳אנה" className="w-16 h-16 rounded-full object-cover border-2 border-brand-black" />
              <h3 className="text-2xl font-black">המעטפת של ז׳אנה</h3>
            </div>
            <ul className="space-y-6">
              {[
                'אבחון של התמונה המלאה.',
                'אסטרטגיה המותאמת אלייך.',
                'ניהול וחיבור אנשי המקצוע.',
                'ליווי ביישום.',
                'מדידה ושינוי לפי התוצאות.'
              ].map((item, idx) => (
                <li key={idx} className="flex items-start text-lg font-bold">
                  <Check className="text-brand-black mr-4 ml-3 shrink-0" size={24} />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
