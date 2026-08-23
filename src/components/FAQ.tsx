import React, { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const FAQS = [
  {
    q: 'האם אני צריכה לעזוב את העבודה כדי להתחיל?',
    a: 'TODO: להשלים תוכן לאחר אישור לקוחה.'
  },
  {
    q: 'האם התהליך מתאים גם אם אין לי עסק?',
    a: 'TODO: להשלים תוכן לאחר אישור לקוחה.'
  },
  {
    q: 'האם ז׳אנה רק מייעצת או גם מלווה בביצוע?',
    a: 'TODO: להשלים תוכן לאחר אישור לקוחה.'
  },
  {
    q: 'כמה זמן נמשך התהליך?',
    a: 'TODO: להשלים תוכן לאחר אישור לקוחה.'
  },
  {
    q: 'האם יש השקעות נוספות מעבר לליווי?',
    a: 'TODO: להשלים תוכן לאחר אישור לקוחה.'
  },
  {
    q: 'מה קורה בשיחת האבחון?',
    a: 'TODO: להשלים תוכן לאחר אישור לקוחה.'
  },
  {
    q: 'האם התהליך מתאים לעסק שכבר פעיל?',
    a: 'TODO: להשלים תוכן לאחר אישור לקוחה.'
  },
  {
    q: 'איך נקבע איזה מסלול מתאים לי?',
    a: 'TODO: להשלים תוכן לאחר אישור לקוחה.'
  }
];

export default function FAQ() {
  const [openIdx, setOpenIdx] = useState<number | null>(null);

  const toggleFAQ = (idx: number) => {
    setOpenIdx(openIdx === idx ? null : idx);
  };

  return (
    <section id="faq" className="py-24 bg-brand-white text-brand-black">
      <div className="container mx-auto px-4 md:px-8 max-w-4xl">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-black mb-6">שאלות נפוצות</h2>
          <div className="w-16 h-2 bg-brand-yellow mx-auto"></div>
        </div>

        <div className="space-y-4">
          {FAQS.map((faq, idx) => (
            <div key={idx} className="border border-gray-200 bg-brand-white">
              <button
                className="w-full text-right px-6 py-5 flex items-center justify-between font-bold text-lg md:text-xl hover:text-brand-yellow transition-colors focus:outline-none focus:ring-2 focus:ring-brand-yellow"
                onClick={() => toggleFAQ(idx)}
                aria-expanded={openIdx === idx}
              >
                <span>{faq.q}</span>
                {openIdx === idx ? <ChevronUp className="text-brand-yellow ml-2" size={24} /> : <ChevronDown className="text-gray-400 ml-2" size={24} />}
              </button>
              <AnimatePresence>
                {openIdx === idx && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    className="overflow-hidden"
                  >
                    <div className="px-6 pb-5 pt-2 text-gray-600 bg-gray-50 border-t border-gray-100 font-medium">
                      {faq.a}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
