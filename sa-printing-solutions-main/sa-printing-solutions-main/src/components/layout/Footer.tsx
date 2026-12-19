'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Mail, Phone, MapPin, Instagram, Printer, Send, Clock } from 'lucide-react';
import { getSettings, BusinessSettings } from '@/lib/db';
import { initialSettings } from '@/lib/seedData';

export default function Footer() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);
  const [currentYear, setCurrentYear] = useState('2026');
  const [settings, setSettings] = useState<BusinessSettings>(initialSettings);
  const [logoText1, setLogoText1] = useState('SA PRINTING');
  const [logoText2, setLogoText2] = useState('SOLUTIONS');
  const [logoImage, setLogoImage] = useState('');
  const pathname = usePathname();

  useEffect(() => {
    setCurrentYear(new Date().getFullYear().toString());
    
    async function loadSettings() {
      const s = await getSettings();
      if (s) {
        setSettings(s);
        setLogoImage(s.logo || '');
        if (s.name) {
          const words = s.name.split(' ');
          if (words.length > 1) {
            setLogoText1(words.slice(0, -1).join(' '));
            setLogoText2(words.slice(-1).join(' '));
          } else {
            setLogoText1(s.name);
            setLogoText2('');
          }
        }
      }
    }
    loadSettings();
  }, []);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setSubscribed(true);
    setEmail('');
    setTimeout(() => {
      setSubscribed(false);
    }, 4000);
  };

  const isAdminPath = pathname.startsWith('/admin');

  if (isAdminPath) {
    return null; // Suppressed on admin workspace
  }

  return (
    <footer className="bg-[#050505] border-t border-white/5 relative overflow-hidden">
      {/* Decorative gradient overlay */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-brand-blue/5 rounded-full filter blur-[100px] pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-brand-orange/5 rounded-full filter blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 py-16 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          {/* Brand Info */}
          <div className="flex flex-col space-y-4">
            <Link href="/" className="flex items-center space-x-2.5 group">
              {logoImage ? (
                <div className="h-9 w-auto flex items-center overflow-hidden">
                  <img src={logoImage} alt="SA Printing Logo" className="h-8 w-auto object-contain transition-transform duration-500 group-hover:scale-105" />
                </div>
              ) : (
                <>
                  <div className="w-9 h-9 rounded-lg bg-gradient-to-tr from-brand-blue to-brand-orange p-[1px] flex items-center justify-center">
                    <div className="inset-0 w-full h-full bg-black rounded-[7px] flex items-center justify-center">
                      <Printer className="w-4 h-4 text-white" />
                    </div>
                  </div>
                  <div className="flex flex-col">
                    <span className="font-display font-black text-base tracking-wider text-white">
                      {logoText1}
                    </span>
                    {logoText2 && (
                      <span className="text-[9px] tracking-[0.2em] text-brand-orange-light font-bold leading-none">
                        {logoText2}
                      </span>
                    )}
                  </div>
                </>
              )}
            </Link>
            <p className="text-white/60 text-xs leading-relaxed max-w-xs">
              {settings.tagline || 'Print Your Memories in Style. High-quality personalized prints, custom t-shirts, mugs, keychains, and corporate gifts.'}
            </p>
            <div className="flex items-center space-x-4 pt-2">
              <a
                href={`https://instagram.com/${settings.instagram || 'sa_printing_solutions_mbl'}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center text-white/60 hover:text-white hover:bg-white/10 transition-colors"
                aria-label="Instagram Profile"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href={`https://wa.me/${settings.whatsapp || '9113263942'}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center text-white/60 hover:text-white hover:bg-white/10 transition-colors"
                aria-label="WhatsApp Chat"
              >
                {/* Custom Inline SVG for WhatsApp */}
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                  <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946C.06 5.348 5.397.01 12.008.01c3.202.001 6.212 1.246 8.477 3.514 2.266 2.268 3.507 5.28 3.505 8.484-.004 6.657-5.34 11.997-11.953 11.997-2.005-.001-3.973-.502-5.724-1.457L0 24zm6.59-4.846c1.6.95 3.188 1.449 4.625 1.451 5.403.002 9.803-4.394 9.806-9.794.002-2.618-1.01-5.078-2.854-6.927C16.38 2.036 13.924 1.016 11.997 1.016 6.597 1.016 2.2 5.414 2.197 10.814c0 1.547.412 3.056 1.192 4.407L2.435 19.8l4.212-1.106z"/>
                </svg>
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="flex flex-col space-y-4">
            <h4 className="text-white font-semibold text-sm uppercase tracking-wider">Navigation</h4>
            <div className="grid grid-cols-2 gap-2 text-xs text-white/60">
              <Link href="/" className="hover:text-white transition-colors py-1">Home</Link>
              <Link href="/services" className="hover:text-white transition-colors py-1">Services</Link>
              <Link href="/products" className="hover:text-white transition-colors py-1">Products</Link>
              <Link href="/gallery" className="hover:text-white transition-colors py-1">Gallery</Link>
              <Link href="/about" className="hover:text-white transition-colors py-1">About</Link>
              <Link href="/contact" className="hover:text-white transition-colors py-1">Contact</Link>
            </div>
          </div>

          {/* Contact Details */}
          <div className="flex flex-col space-y-4 text-xs text-white/60">
            <h4 className="text-white font-semibold text-sm uppercase tracking-wider">Contact Us</h4>
            <div className="flex items-start space-x-2.5">
              <MapPin className="w-4 h-4 text-brand-orange-light shrink-0 mt-0.5" />
              <span>{settings.address || 'Basaveshwar Circle, Near Bus Stand, Muddebihal, Karnataka - 586212'}</span>
            </div>
            <div className="flex items-center space-x-2.5">
              <Phone className="w-4 h-4 text-brand-blue-light shrink-0" />
              <div className="flex flex-col">
                {settings.phone1 && <a href={`tel:${settings.phone1}`} className="hover:text-white transition-colors">{settings.phone1}</a>}
                {settings.phone2 && <a href={`tel:${settings.phone2}`} className="hover:text-white transition-colors">{settings.phone2}</a>}
              </div>
            </div>
            <div className="flex items-center space-x-2.5">
              <Mail className="w-4 h-4 text-brand-orange-light shrink-0" />
              <a href={`mailto:${settings.email || 'saprintingsolutions.mbl@gmail.com'}`} className="hover:text-white transition-colors break-all">
                {settings.email || 'saprintingsolutions.mbl@gmail.com'}
              </a>
            </div>
            <div className="flex items-start space-x-2.5">
              <Clock className="w-4 h-4 text-brand-blue-light shrink-0 mt-0.5" />
              <div>
                <p>Mon - Sat: {settings.businessHours?.weekdays || '09:30 AM - 08:30 PM'}</p>
                <p>Sun: {settings.businessHours?.sunday || '10:00 AM - 02:00 PM'}</p>
              </div>
            </div>
          </div>

          {/* Newsletter */}
          <div className="flex flex-col space-y-4">
            <h4 className="text-white font-semibold text-sm uppercase tracking-wider">Newsletter</h4>
            <p className="text-white/60 text-xs leading-relaxed">
              Subscribe to get notified about seasonal discount coupons, new gift products, and event offers!
            </p>
            <form onSubmit={handleSubscribe} className="flex relative">
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Your email address"
                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-xs text-white placeholder-white/40 focus:outline-none focus:border-brand-blue-light transition-colors pr-10"
                suppressHydrationWarning={true}
              />
              <button
                type="submit"
                className="absolute right-1 top-1 bottom-1 px-3 bg-gradient-to-r from-brand-blue to-brand-orange hover:opacity-90 text-white rounded-lg flex items-center justify-center transition-opacity"
                aria-label="Subscribe"
              >
                <Send className="w-3.5 h-3.5" />
              </button>
            </form>
            {subscribed && (
              <p className="text-brand-orange-light text-[10px] font-semibold animate-pulse">
                ✓ Thank you for subscribing! Check your inbox soon.
              </p>
            )}
          </div>
        </div>

        <div className="border-t border-white/5 mt-16 pt-8 flex flex-col md:flex-row items-center justify-between text-xs text-white/40">
          <p>© {currentYear} {settings.name || 'SA Printing Solutions'}. All Rights Reserved.</p>
          <div className="flex items-center space-x-6 mt-4 md:mt-0">
            <Link href="/privacy" className="hover:text-white transition-colors">Privacy Policy</Link>
            <Link href="/terms" className="hover:text-white transition-colors">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
