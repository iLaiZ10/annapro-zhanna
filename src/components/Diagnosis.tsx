import React from 'react';
import { motion } from 'framer-motion';

const PAIN_POINTS = [
  { id: '01', text: 'אני לא יודעת מאיפה להתחיל' },
  { id: '02', text: 'אני מפחדת להשקיע ולא לראות תוצאה' },
  { id: '03', text: 'כבר למדתי המון, אבל לא הצלחתי ליישם' },
  { id: '04', text: 'אני רוצה עצמאות בלי לסכן את היציבות שלי' },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.15 }
  }
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
};

export default function Diagnosis() {
  return (
    <section className="py-24 bg-brand-white text-brand-black overflow-hidden">
      <div className="container mx-auto px-4 md:px-8">
        <motion.div 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={itemVariants}
          className="max-w-3xl mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-black leading-tight mb-6">
            את לא תקועה כי חסר לך כישרון.
            <br />
            חסרה לך מערכת.
          </h2>
          <motion.div 
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="w-16 h-2 bg-brand-yellow mb-8 origin-right"
          />
          <p className="text-lg md:text-xl text-gray-700 leading-relaxed max-w-2xl">
            יש לך רעיון, ידע וניסיון. אולי אפילו כבר התחלת. אבל כשאין הצעה ברורה, תמחור, מסרים, שיווק ותהליך מכירה — כל חלק מושך לכיוון אחר.
          </p>
        </motion.div>

        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {PAIN_POINTS.map((point) => (
            <motion.div 
              key={point.id}
              variants={itemVariants}
              whileHover={{ y: -5 }}
              className="bg-brand-cream p-8 group hover:bg-brand-yellow transition-all duration-300 border border-transparent hover:border-brand-black cursor-default flex flex-col justify-between min-h-[240px] shadow-sm hover:shadow-xl"
            >
              <span className="text-5xl font-black text-gray-300 group-hover:text-brand-black transition-colors mb-8 block">
                {point.id}
              </span>
              <p className="text-xl font-bold leading-snug">
                "{point.text}"
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
