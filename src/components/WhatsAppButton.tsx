import React from 'react';
import { MessageCircle } from 'lucide-react';

export default function WhatsAppButton() {
  // TODO: Update phone number when provided by client
  const phoneNumber = ''; // e.g. '972501234567'
  const message = encodeURIComponent('היי ז׳אנה, הגעתי דרך האתר ואני רוצה לבדוק האם התהליך מתאים לי.');
  const waLink = phoneNumber ? `https://wa.me/${phoneNumber}?text=${message}` : '#';

  const handleClick = (e: React.MouseEvent) => {
    if (!phoneNumber) {
      e.preventDefault();
      alert('מספר הטלפון יעודכן בקרוב.');
    }
  };

  return (
    <a
      href={waLink}
      onClick={handleClick}
      target={phoneNumber ? "_blank" : "_self"}
      rel="noopener noreferrer"
      className="fixed bottom-6 left-6 z-50 bg-[#25D366] text-white p-4 rounded-full shadow-2xl hover:scale-110 transition-transform duration-300 flex items-center justify-center focus:outline-none focus:ring-4 focus:ring-green-300"
      aria-label="דברי איתי בוואטסאפ"
    >
      <MessageCircle size={32} />
    </a>
  );
}
