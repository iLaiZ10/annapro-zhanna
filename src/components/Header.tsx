import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const NAV_LINKS = [
  { label: 'הבית', href: '#home' },
  { label: 'השיטה', href: '#methodology' },
  { label: 'המסלולים', href: '#tracks' },
  { label: 'הסיפור שלי', href: '#story' },
  { label: 'הצלחות', href: '#testimonials' },
  { label: 'שאלות', href: '#faq' },
  { label: 'יצירת קשר', href: '#contact' },
];

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-colors duration-300 ${isScrolled ? 'bg-brand-black text-brand-white shadow-md' : 'bg-transparent text-brand-white'}`}>
      <div className="container mx-auto px-4 md:px-8">
        <div className="flex items-center justify-between h-20 md:h-24">
          <a href="#home" className="flex items-center gap-3">
            <img src="/logo.png" alt="ז׳אנה פיקובסקי לוגו" className="h-12 md:h-16 object-contain rounded-md" />
            <div className="flex flex-col hidden sm:flex">
              <span className="text-xl md:text-2xl font-black tracking-tight">ז׳אנה פיקובסקי</span>
              <span className="text-xs md:text-sm text-brand-gray font-medium">פיתוח עסקי מבוסס תוצאות</span>
            </div>
          </a>

          <nav className="hidden lg:flex items-center gap-8">
            <ul className="flex items-center gap-6">
              {NAV_LINKS.map(link => (
                <li key={link.label}>
                  <a href={link.href} className="text-sm font-medium hover:text-brand-yellow transition-colors">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
            <a href="#contact" className="bg-brand-yellow text-brand-black px-6 py-2.5 font-bold text-sm hover:bg-brand-white transition-colors uppercase tracking-wide">
              בדיקת התאמה
            </a>
          </nav>

          <button className="lg:hidden text-current p-2" onClick={() => setIsMobileMenuOpen(true)} aria-label="Open menu">
            <Menu size={28} />
          </button>
        </div>
      </div>

      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, x: '100%' }} 
            animate={{ opacity: 1, x: 0 }} 
            exit={{ opacity: 0, x: '100%' }}
            transition={{ type: 'tween', duration: 0.3 }}
            className="fixed inset-0 bg-brand-black text-brand-white z-50 flex flex-col"
          >
            <div className="flex items-center justify-between p-6">
               <div className="flex flex-col">
                  <span className="text-xl font-black tracking-tight">ז׳אנה פיקובסקי</span>
                  <span className="text-xs text-brand-gray font-medium">פיתוח עסקי מבוסס תוצאות</span>
               </div>
               <button onClick={() => setIsMobileMenuOpen(false)} aria-label="Close menu" className="p-2">
                 <X size={28} />
               </button>
            </div>
            <nav className="flex-1 flex flex-col items-center justify-center gap-8 pb-20">
              <ul className="flex flex-col items-center gap-6">
                {NAV_LINKS.map(link => (
                  <li key={link.label}>
                    <a href={link.href} onClick={() => setIsMobileMenuOpen(false)} className="text-2xl font-bold hover:text-brand-yellow transition-colors">
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
              <a href="#contact" onClick={() => setIsMobileMenuOpen(false)} className="bg-brand-yellow text-brand-black px-8 py-3 font-bold text-lg hover:bg-brand-white transition-colors w-11/12 text-center mt-4">
                בדיקת התאמה לתהליך
              </a>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
