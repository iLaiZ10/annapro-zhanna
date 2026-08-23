import React, { useEffect, useState, useRef } from 'react';
import { motion, useInView } from 'framer-motion';

const STATS = [
  { number: 18, suffix: '', text: 'שנות פיקוד וניהול' },
  { number: 600, suffix: '', text: 'ימי מילואים' },
  { number: 4, suffix: '', text: 'התמחויות' },
  { number: 360, suffix: '°', text: 'מעטפת עסקית' },
];

function Counter({ from = 0, to, duration = 2 }: { from?: number, to: number, duration?: number }) {
  const [count, setCount] = useState(from);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });

  useEffect(() => {
    if (!isInView) return;
    
    let startTime: number;
    let animationFrame: number;

    const updateCounter = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / (duration * 1000), 1);
      
      // easeOutExpo
      const easeProgress = progress === 1 ? 1 : 1 - Math.pow(2, -10 * progress);
      
      setCount(Math.floor(easeProgress * (to - from) + from));

      if (progress < 1) {
        animationFrame = requestAnimationFrame(updateCounter);
      }
    };

    animationFrame = requestAnimationFrame(updateCounter);

    return () => cancelAnimationFrame(animationFrame);
  }, [to, from, duration, isInView]);

  return <span ref={ref}>{count}</span>;
}

export default function Numbers() {
  return (
    <section className="py-24 bg-brand-cream text-brand-black border-y border-gray-200 overflow-hidden">
      <div className="container mx-auto px-4 md:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12">
          {STATS.map((stat, idx) => (
            <motion.div 
              key={idx} 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: idx * 0.1 }}
              className="text-center flex flex-col items-center"
            >
              <span className="text-6xl md:text-8xl font-black mb-4 relative inline-block">
                <Counter to={stat.number} />{stat.suffix}
                <motion.span 
                  initial={{ scaleX: 0 }}
                  whileInView={{ scaleX: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: 0.5 + idx * 0.1 }}
                  className="absolute bottom-2 left-0 right-0 h-4 bg-brand-yellow -z-10 transform -skew-x-12 origin-left"
                ></motion.span>
              </span>
              <span className="text-lg md:text-xl font-bold text-gray-700 uppercase tracking-wide">
                {stat.text}
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
