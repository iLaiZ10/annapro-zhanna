import React from 'react';
import { motion } from 'framer-motion';

export default function Hero() {
  return (
    <section id="home" className="relative min-h-screen bg-brand-black text-brand-white pt-24 pb-12 flex flex-col justify-center overflow-hidden">
      
      {/* Mobile Image Overlay */}
      <div className="absolute inset-0 lg:hidden overflow-hidden pointer-events-none z-0">
        {/* opacity increased, blend mode normal, position slightly adjusted */}
        <img src="/zhanna-2.jpg" alt="ז׳אנה פיקובסקי" className="w-full h-full object-cover object-top opacity-80" />
        {/* Soft gradient to ensure text readability without hiding the face */}
        <div className="absolute inset-0 bg-gradient-to-t from-brand-black via-brand-black/90 to-transparent h-full mt-auto"></div>
      </div>

      <div className="container mx-auto px-4 md:px-8 relative z-10 flex-1 flex flex-col justify-end lg:justify-center pb-8 lg:pb-0">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-8 items-center h-full pt-48 lg:pt-0">
          
          <div className="flex flex-col space-y-6 md:space-y-8 max-w-2xl">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <h1 className="text-5xl md:text-6xl lg:text-7xl font-black leading-tight drop-shadow-2xl">
                לא עוד קורס.<br/>
                בונים איתך עסק<br/>
                <span className="relative inline-block">
                  <span className="relative z-10">שעובד במציאות.</span>
                  <motion.span 
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: 1 }}
                    transition={{ duration: 0.8, delay: 0.8 }}
                    className="absolute bottom-1 left-0 right-0 h-3 bg-brand-yellow z-0 origin-right drop-shadow-none"
                  />
                </span>
              </h1>
            </motion.div>

            <motion.p 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.5 }}
              className="text-lg md:text-xl text-brand-gray/90 font-medium leading-relaxed max-w-xl drop-shadow-md bg-brand-black/20 lg:bg-transparent p-2 rounded-lg lg:p-0 backdrop-blur-sm lg:backdrop-blur-none"
            >
              מעטפת פיתוח עסקי לנשים שרוצות להפוך ידע, ניסיון או חלום למערכת עסקית שמייצרת הכנסה — בלי לעזוב הכול, להמר על הביטחון שלהן או להישאר לבד עם עוד רשימת משימות.
            </motion.p>

            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.7 }}
              className="flex flex-col sm:flex-row gap-4 pt-4"
            >
              <a href="#contact" className="bg-brand-yellow text-brand-black px-8 py-4 font-bold text-lg text-center hover:bg-brand-white transition-colors uppercase">
                בדקי אם התהליך מתאים לך
              </a>
              <a href="#methodology" className="border border-brand-white text-brand-white px-8 py-4 font-bold text-lg text-center hover:bg-white hover:text-brand-black transition-colors uppercase">
                הכירי את השיטה
              </a>
            </motion.div>
            <motion.p 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.9 }}
              className="text-sm text-brand-gray font-medium opacity-80"
            >
              שיחת אבחון ראשונית | ללא התחייבות
            </motion.p>
          </div>

          <div className="relative h-full flex justify-center lg:justify-end items-end hidden lg:flex">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 1, delay: 0.4 }}
              className="relative w-full max-w-lg aspect-[3/4]"
            >
              <div className="absolute inset-0 bg-brand-darkgray -skew-x-6 transform origin-bottom-left" />
              <div className="absolute inset-0 overflow-hidden">
                <img src="/zhanna-2.jpg" alt="ז׳אנה פיקובסקי" className="w-full h-full object-cover object-top opacity-90 grayscale hover:grayscale-0 transition-all duration-700" />
              </div>
              <div className="absolute top-1/4 -right-12 text-[10rem] font-black text-white/5 uppercase select-none pointer-events-none transform -rotate-90 origin-right">
                Zhanna
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1 }}
        className="border-t border-white/10 mt-12 bg-brand-black w-full"
      >
        <div className="container mx-auto px-4 md:px-8 py-6 flex flex-wrap justify-between items-center gap-6 text-sm md:text-base text-brand-gray font-bold">
          <div>18 שנות פיקוד וניהול</div>
          <div className="hidden md:block w-1.5 h-1.5 bg-brand-yellow rounded-full" />
          <div>600 ימי מילואים</div>
          <div className="hidden md:block w-1.5 h-1.5 bg-brand-yellow rounded-full" />
          <div>תואר שני</div>
          <div className="hidden md:block w-1.5 h-1.5 bg-brand-yellow rounded-full" />
          <div>4 התמחויות</div>
        </div>
      </motion.div>
    </section>
  );
}
