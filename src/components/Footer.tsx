import React from 'react';

export default function Footer() {
  return (
    <footer className="bg-brand-black text-brand-gray border-t border-white/10 py-12">
      <div className="container mx-auto px-4 md:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          
          <div className="col-span-1 md:col-span-2">
            <h4 className="text-2xl font-black text-brand-white mb-2">ז׳אנה פיקובסקי</h4>
            <p className="text-sm font-medium mb-6">פיתוח עסקי מבוסס תוצאות</p>
            <p className="text-sm text-gray-500 max-w-sm">
              מעטפת פיתוח עסקי לנשים שרוצות להפוך ידע, ניסיון או חלום לעסק בנוי, משווק ומכניס.
            </p>
          </div>

          <div>
            <h5 className="text-brand-white font-bold mb-4 uppercase tracking-wider text-sm">ניווט מהיר</h5>
            <ul className="space-y-2 text-sm">
              <li><a href="#home" className="hover:text-brand-yellow transition-colors">הבית</a></li>
              <li><a href="#methodology" className="hover:text-brand-yellow transition-colors">השיטה</a></li>
              <li><a href="#tracks" className="hover:text-brand-yellow transition-colors">המסלולים</a></li>
              <li><a href="#story" className="hover:text-brand-yellow transition-colors">הסיפור שלי</a></li>
              <li><a href="#faq" className="hover:text-brand-yellow transition-colors">שאלות נפוצות</a></li>
            </ul>
          </div>

          <div>
            <h5 className="text-brand-white font-bold mb-4 uppercase tracking-wider text-sm">יצירת קשר</h5>
            <ul className="space-y-2 text-sm">
              {/* TODO: Update with real links */}
              <li><a href="#" className="hover:text-brand-yellow transition-colors">אינסטגרם</a></li>
              <li><a href="#" className="hover:text-brand-yellow transition-colors">פייסבוק</a></li>
              <li><a href="#" className="hover:text-brand-yellow transition-colors">וואטסאפ</a></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center text-xs text-gray-500 space-y-4 md:space-y-0">
          <p>© {new Date().getFullYear()} ז׳אנה פיקובסקי. כל הזכויות שמורות.</p>
          <div className="flex gap-4">
            <a href="#" className="hover:text-white transition-colors">מדיניות פרטיות</a>
            <a href="#" className="hover:text-white transition-colors">תנאי שימוש</a>
            <a href="#" className="hover:text-white transition-colors">הצהרת נגישות</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
