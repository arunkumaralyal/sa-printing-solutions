'use client';

import React, { useEffect, useState } from 'react';
import { Phone, X, Sparkles } from 'lucide-react';
import { getOffers, Offer } from '@/lib/db';

export default function FloatingWidgets() {
  const [activeOffer, setActiveOffer] = useState<Offer | null>(null);
  const [bannerClosed, setBannerClosed] = useState(false);
  const [timeRemaining, setTimeRemaining] = useState('');

  useEffect(() => {
    async function loadOffers() {
      const offers = await getOffers();
      const active = offers.find((o) => o.enabled && o.bannerText);
      if (active) {
        setActiveOffer(active);
      }
    }
    loadOffers();
  }, []);

  // Countdown timer calculation
  useEffect(() => {
    if (!activeOffer || !activeOffer.countdownTimer || !activeOffer.expiryDate) return;

    const timer = setInterval(() => {
      const diff = new Date(activeOffer.expiryDate).getTime() - Date.now();
      if (diff <= 0) {
        setTimeRemaining('Offer Expired');
        clearInterval(timer);
        return;
      }

      const days = Math.floor(diff / (1000 * 60 * 60 * 24));
      const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
      const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
      const seconds = Math.floor((diff % (1000 * 60)) / 1000);

      setTimeRemaining(`${days}d ${hours}h ${minutes}m ${seconds}s`);
    }, 1000);

    return () => clearInterval(timer);
  }, [activeOffer]);

  return (
    <>
      {/* Top Banner Offer Notification */}
      {activeOffer && !bannerClosed && (
        <div className="bg-gradient-to-r from-brand-blue to-brand-orange text-white text-xs py-2 px-6 flex items-center justify-between fixed top-0 left-0 right-0 z-[100] font-sans shadow-md border-b border-white/10 select-none animate-pulse-slow">
          <div className="flex items-center space-x-2 mx-auto">
            <Sparkles className="w-3.5 h-3.5 text-brand-orange-light shrink-0" />
            <span className="font-semibold tracking-wider text-center">{activeOffer.bannerText}</span>
            {activeOffer.countdownTimer && timeRemaining && (
              <span className="ml-3 px-2 py-0.5 bg-black/30 rounded text-[10px] font-mono tracking-widest font-bold border border-white/10 shrink-0">
                ENDS IN: {timeRemaining}
              </span>
            )}
          </div>
          <button
            onClick={() => setBannerClosed(true)}
            className="text-white/80 hover:text-white transition-colors absolute right-4 focus:outline-none"
            aria-label="Close Announcement"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      )}

      {/* Adjust page space based on banner presence */}
      {activeOffer && !bannerClosed && <div className="h-9" />}

      {/* Floating Call CTA Widget */}
      <a
        href="tel:9113263942"
        className="fixed bottom-6 left-6 z-40 w-12 h-12 bg-white/10 backdrop-blur-md border border-white/10 text-white rounded-full flex items-center justify-center shadow-lg transition-transform duration-300 hover:scale-110 active:scale-95 group"
        aria-label="Call Customer Support"
      >
        <Phone className="w-5 h-5 text-white transition-transform duration-300 group-hover:rotate-12" />
        <span className="absolute left-14 whitespace-nowrap bg-black/80 backdrop-blur-sm border border-white/10 text-white text-[10px] font-bold tracking-widest uppercase py-1.5 px-3 rounded-lg opacity-0 translate-x-[-10px] transition-all duration-300 group-hover:opacity-100 group-hover:translate-x-0 pointer-events-none">
          Call Now
        </span>
      </a>

      {/* Floating WhatsApp CTA Widget */}
      <a
        href="https://wa.me/9113263942?text=Hello%20SA%20Printing%20Solutions!%20I%20visited%20your%20website%20and%20would%20like%20to%20know%20more%20about%20your%20personalized%20printing%20services."
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 z-40 w-12 h-12 liquid-glass-whatsapp text-white rounded-full flex items-center justify-center shadow-lg group"
        aria-label="Chat on WhatsApp"
      >
        <svg className="w-6 h-6 fill-current text-white" viewBox="0 0 24 24">
          <path d="M12.031 6.172c-3.181 0-5.767 2.586-5.768 5.766-.001 1.298.431 2.5 1.157 3.473l-.756 2.761 2.829-.741a5.727 5.727 0 0 0 2.538.583c3.182 0 5.768-2.586 5.768-5.766.001-3.18-2.586-5.766-5.768-5.766zm3.426 8.21c-.147.415-.852.795-1.176.844-.31.047-.704.093-1.892-.399-1.503-.624-2.457-2.155-2.531-2.254-.075-.099-.597-.796-.597-1.517 0-.722.378-1.077.513-1.225.135-.147.294-.184.393-.184.098 0 .196.001.282.005.093.004.218-.035.341.263.127.307.433 1.054.47 1.129.037.075.061.162.012.261-.049.098-.073.16-.147.247-.074.086-.156.191-.223.258-.074.074-.151.155-.065.303.086.147.382.63.82 1.021.564.503 1.039.658 1.186.732.147.074.233.061.282-.012.049-.074.218-.258.276-.347.058-.089.117-.074.196-.046.079.03.504.238.943.456.44.218.733.328.782.412.049.083.049.48-.098.895z" />
          <path d="M12.004 0C5.378 0 0 5.378 0 12.004c0 2.115.55 4.1 1.514 5.836L0 24l6.336-1.662c1.737.962 3.722 1.512 5.837 1.512 6.626 0 12.004-5.378 12.004-12.004C23.978 5.378 18.63 0 12.004 0zm.027 22.008c-1.854 0-3.673-.497-5.263-1.439l-.377-.224-3.916 1.027 1.045-3.816-.246-.39a9.932 9.932 0 0 1-1.523-5.228C1.305 5.922 5.932 1.295 12.031 1.295c6.1 0 10.727 4.627 10.727 10.727 0 6.099-4.627 10.726-10.727 10.726z" />
        </svg>
        <span className="absolute right-14 whitespace-nowrap bg-black/80 backdrop-blur-sm border border-white/10 text-white text-[10px] font-bold tracking-widest uppercase py-1.5 px-3 rounded-lg opacity-0 translate-x-[10px] transition-all duration-300 group-hover:opacity-100 group-hover:translate-x-0 pointer-events-none">
          WhatsApp Us
        </span>
      </a>
    </>
  );
}
