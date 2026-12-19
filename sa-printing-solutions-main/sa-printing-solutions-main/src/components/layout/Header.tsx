'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Printer, ArrowUpRight } from 'lucide-react';
import { getSettings } from '@/lib/db';

const navLinks = [
  { name: 'Home', href: '/' },
  { name: 'Services', href: '/services' },
  { name: 'Products', href: '/products' },
  { name: 'Gallery', href: '/gallery' },
  { name: 'About', href: '/about' },
  { name: 'Contact', href: '/contact' },
];

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [logoText1, setLogoText1] = useState('SA PRINTING');
  const [logoText2, setLogoText2] = useState('SOLUTIONS');
  const [logoImage, setLogoImage] = useState('');
  const pathname = usePathname();

  useEffect(() => {
    async function loadLogo() {
      const s = await getSettings();
      if (s) {
        if (s.logo) {
          setLogoImage(s.logo);
        } else {
          setLogoImage('');
        }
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
    loadLogo();
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setIsOpen(false);
  }, [pathname]);

  // Disable body scroll when mobile menu is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
  }, [isOpen]);

  const isAdminPath = pathname.startsWith('/admin');

  if (isAdminPath) {
    return null; // The admin dashboard will have its own custom navigation layout
  }

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled 
          ? 'py-4 bg-black/70 backdrop-blur-md border-b border-white/5' 
          : 'py-6 bg-transparent border-b border-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center space-x-2.5 group">
          {logoImage ? (
            <div className="h-10 w-auto flex items-center overflow-hidden">
              <img src={logoImage} alt="SA Printing Logo" className="h-9 w-auto object-contain transition-transform duration-500 group-hover:scale-105" />
            </div>
          ) : (
            <>
              <div className="relative w-10 h-10 rounded-xl bg-gradient-to-tr from-brand-blue to-brand-orange p-[1px] flex items-center justify-center overflow-hidden transition-transform duration-500 group-hover:scale-105">
                <div className="absolute inset-0 bg-black rounded-[11px] flex items-center justify-center">
                  <Printer className="w-5 h-5 text-white transition-transform duration-500 group-hover:rotate-12" />
                </div>
              </div>
              <div className="flex flex-col">
                <span className="font-display font-black text-lg tracking-wider text-white select-none">
                  {logoText1}
                </span>
                {logoText2 && (
                  <span className="text-[10px] tracking-[0.2em] text-brand-orange-light font-bold select-none leading-none">
                    {logoText2}
                  </span>
                )}
              </div>
            </>
          )}
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center space-x-8">
          {navLinks.map((link) => {
            const isActive = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                className="relative text-sm font-semibold tracking-wide transition-colors duration-300 py-1 hover:text-white"
                style={{ color: isActive ? '#ffffff' : 'rgba(255,255,255,0.6)' }}
              >
                {link.name}
                {isActive && (
                  <motion.div
                    layoutId="activeNavIndicator"
                    className="absolute bottom-0 left-0 right-0 h-[2px] bg-gradient-to-r from-brand-blue-light to-brand-orange-light"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                  />
                )}
              </Link>
            );
          })}
        </nav>

        {/* CTA Buttons */}
        <div className="hidden md:flex items-center space-x-4">
          <Link
            href="/admin/dashboard"
            className="text-xs uppercase tracking-widest text-white/50 hover:text-white transition-colors duration-300 font-semibold"
          >
            Dashboard
          </Link>
          <a
            href="https://wa.me/9113263942?text=Hello%20SA%20Printing%20Solutions,%20I%20want%20to%20place%20a%20custom%20order."
            target="_blank"
            rel="noopener noreferrer"
            className="liquid-glass px-5 py-2.5 rounded-full text-xs font-bold uppercase tracking-wider text-white transition-all flex items-center gap-1 group"
          >
            Order Now
            <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>
        </div>

        {/* Mobile Toggle */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden text-white hover:text-brand-orange-light transition-colors duration-300 p-3.5 -mr-3.5"
          aria-label="Toggle Menu"
        >
          {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 top-[72px] bg-black/95 backdrop-blur-lg z-40 md:hidden flex flex-col justify-between px-8 py-12 border-t border-white/5"
          >
            <nav className="flex flex-col space-y-6">
              {navLinks.map((link, idx) => {
                const isActive = pathname === link.href;
                return (
                  <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: idx * 0.05 }}
                    key={link.href}
                  >
                    <Link
                      href={link.href}
                      className="text-2xl font-display font-semibold transition-colors duration-300"
                      style={{ color: isActive ? 'var(--color-brand-orange-light)' : '#ffffff' }}
                    >
                      {link.name}
                    </Link>
                  </motion.div>
                );
              })}
            </nav>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="flex flex-col space-y-4"
            >
              <a
                href="https://wa.me/9113263942?text=Hello%20SA%20Printing%20Solutions,%20I%20want%20to%20place%20a%20custom%20order."
                target="_blank"
                rel="noopener noreferrer"
                className="w-full text-center py-4 bg-gradient-to-r from-brand-blue to-brand-orange text-white rounded-xl text-sm font-bold uppercase tracking-wider hover:opacity-90 transition-opacity"
              >
                Order on WhatsApp
              </a>
              <Link
                href="/admin/dashboard"
                className="w-full text-center py-4 bg-white/5 text-white border border-white/10 rounded-xl text-sm font-bold uppercase tracking-wider hover:bg-white/10 transition-colors"
              >
                Owner Dashboard
              </Link>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
