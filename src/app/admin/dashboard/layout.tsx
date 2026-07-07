'use client';

import React, { useEffect, useState } from 'react';
import { useRouter, usePathname } from 'next/navigation';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Printer, 
  LayoutDashboard, 
  ShoppingBag, 
  FolderKanban, 
  Image as ImageIcon, 
  Tag, 
  Star, 
  Settings, 
  LogOut, 
  Menu, 
  X,
  UserCheck
} from 'lucide-react';
import { getSettings } from '@/lib/db';

const menuItems = [
  { name: 'Overview', href: '/admin/dashboard', icon: LayoutDashboard },
  { name: 'Products', href: '/admin/dashboard/products', icon: ShoppingBag },
  { name: 'Categories', href: '/admin/dashboard/categories', icon: FolderKanban },
  { name: 'Gallery Showcase', href: '/admin/dashboard/gallery', icon: ImageIcon },
  { name: 'Offer Coupons', href: '/admin/dashboard/offers', icon: Tag },
  { name: 'Reviews Moderation', href: '/admin/dashboard/reviews', icon: Star },
  { name: 'System Settings', href: '/admin/dashboard/settings', icon: Settings },
];

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  
  const [authenticated, setAuthenticated] = useState(false);
  const [logoText, setLogoText] = useState('SA STUDIO');
  const [logoImage, setLogoImage] = useState('');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Authenticate session on mount
  useEffect(() => {
    if (typeof window !== 'undefined') {
      const isLoggedIn = localStorage.getItem('sa_admin_logged_in');
      if (isLoggedIn !== 'true') {
        router.push('/admin/login');
      } else {
        setAuthenticated(true);
      }
    }

    async function loadLogo() {
      const s = await getSettings();
      if (s) {
        setLogoImage(s.logo || '');
        if (s.name) {
          const words = s.name.split(' ');
          setLogoText(words[0] + (words[1] ? ' ' + words[1] : ''));
        }
      }
    }
    loadLogo();
  }, [router]);

  const handleLogout = () => {
    localStorage.removeItem('sa_admin_logged_in');
    router.push('/admin/login');
  };

  if (!authenticated) {
    // Show a premium dark screen during auth checks
    return (
      <div className="min-h-screen bg-[#020204] flex items-center justify-center">
        <div className="flex flex-col items-center">
          <div className="animate-spin rounded-full h-8 w-8 border-t-2 border-brand-orange-light mb-4" />
          <span className="text-white/40 text-xs font-semibold uppercase tracking-wider">Verifying Session...</span>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#020204] text-white flex">
      {/* 1. DESKTOP SIDEBAR PANELS */}
      <aside className="hidden lg:flex flex-col w-64 border-r border-white/5 shrink-0 bg-[#060608] py-8 px-6 justify-between select-none">
        <div className="space-y-10">
          {/* Logo Header */}
          <Link href="/" className="flex items-center space-x-2.5 group">
            {logoImage ? (
              <div className="h-8 w-auto flex items-center overflow-hidden">
                <img src={logoImage} alt="SA Printing Logo" className="h-7 w-auto object-contain animate-pulse-slow" />
              </div>
            ) : (
              <>
                <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-brand-blue to-brand-orange p-[1px] flex items-center justify-center">
                  <div className="w-full h-full bg-black rounded-[10px] flex items-center justify-center">
                    <Printer className="w-4 h-4 text-white" />
                  </div>
                </div>
                <div className="flex flex-col">
                  <span className="font-display font-black text-sm tracking-wider text-white uppercase">{logoText}</span>
                  <span className="text-[8px] tracking-[0.2em] text-brand-orange-light font-bold leading-none">DASHBOARD</span>
                </div>
              </>
            )}
          </Link>

          {/* Navigation Links */}
          <nav className="flex flex-col space-y-1">
            {menuItems.map((item) => {
              const isActive = pathname === item.href;
              const Icon = item.icon;

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`flex items-center space-x-3 px-4 py-3 rounded-xl text-xs font-bold uppercase tracking-wider transition-all ${
                    isActive 
                      ? 'bg-gradient-to-r from-brand-blue/20 to-brand-orange/20 text-white border-l-2 border-brand-orange-light' 
                      : 'text-white/55 hover:text-white hover:bg-white/[0.02]'
                  }`}
                >
                  <Icon className={`w-4.5 h-4.5 shrink-0 ${isActive ? 'text-brand-orange-light' : 'text-white/45'}`} />
                  <span>{item.name}</span>
                </Link>
              );
            })}
          </nav>
        </div>

        {/* Footer / Logout */}
        <div className="space-y-4 pt-6 border-t border-white/5">
          <div className="flex items-center space-x-2 px-4 py-1 text-white/40 text-[10px] font-semibold tracking-wider">
            <UserCheck className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
            <span>OWNER MODE</span>
          </div>
          <button
            onClick={handleLogout}
            className="w-full flex items-center space-x-3 px-4 py-3 rounded-xl text-xs font-bold uppercase tracking-wider text-red-400 hover:bg-red-500/10 hover:text-red-300 transition-colors"
          >
            <LogOut className="w-4.5 h-4.5 shrink-0" />
            <span>Sign Out</span>
          </button>
        </div>
      </aside>

      {/* 2. DYNAMIC WORKSPACE BODY CONTENT */}
      <div className="flex-grow flex flex-col min-w-0">
        {/* Mobile Header Bar */}
        <header className="lg:hidden h-16 border-b border-white/5 bg-[#060608]/90 backdrop-blur px-6 flex items-center justify-between sticky top-0 z-30 select-none">
          <Link href="/" className="flex items-center space-x-2">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-brand-blue to-brand-orange p-[1px] flex items-center justify-center">
              <div className="w-full h-full bg-black rounded-[7px] flex items-center justify-center">
                <Printer className="w-3.5 h-3.5 text-white" />
              </div>
            </div>
            <span className="font-display font-black text-xs tracking-wider text-white">SA DASHBOARD</span>
          </Link>

          <button
            onClick={() => setMobileMenuOpen(true)}
            className="text-white hover:text-brand-orange-light transition-colors"
            aria-label="Open sidebar menu"
          >
            <Menu className="w-6 h-6" />
          </button>
        </header>

        {/* Inner Content Area */}
        <main className="flex-grow p-6 md:p-10 overflow-y-auto">
          {children}
        </main>
      </div>

      {/* 3. MOBILE MENU SIDEBAR OVERLAY */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-40 bg-black/80 backdrop-blur-sm lg:hidden"
            onClick={() => setMobileMenuOpen(false)}
          >
            {/* Slide-out Panel container */}
            <motion.div
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              onClick={(e) => e.stopPropagation()}
              className="w-72 max-w-[80vw] h-full bg-[#060608] border-r border-white/5 py-8 px-6 flex flex-col justify-between"
            >
              <div className="space-y-8">
                {/* Mobile Sidebar Close */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <Printer className="w-4 h-4 text-brand-orange-light" />
                    <span className="font-display font-black text-xs text-white">SA STUDIO</span>
                  </div>
                  <button onClick={() => setMobileMenuOpen(false)} className="text-white/60 hover:text-white">
                    <X className="w-5 h-5" />
                  </button>
                </div>

                {/* Mobile Links */}
                <nav className="flex flex-col space-y-1">
                  {menuItems.map((item) => {
                    const isActive = pathname === item.href;
                    const Icon = item.icon;

                    return (
                      <Link
                        key={item.href}
                        href={item.href}
                        onClick={() => setMobileMenuOpen(false)}
                        className={`flex items-center space-x-3 px-4 py-3.5 rounded-xl text-xs font-bold uppercase tracking-wider transition-colors ${
                          isActive 
                            ? 'bg-gradient-to-r from-brand-blue/20 to-brand-orange/20 text-white border-l-2 border-brand-orange-light' 
                            : 'text-white/55 hover:text-white hover:bg-white/[0.02]'
                        }`}
                      >
                        <Icon className="w-4.5 h-4.5 text-white/45" />
                        <span>{item.name}</span>
                      </Link>
                    );
                  })}
                </nav>
              </div>

              {/* Logout/Footer */}
              <div className="space-y-4 pt-6 border-t border-white/5">
                <button
                  onClick={handleLogout}
                  className="w-full flex items-center space-x-3 px-4 py-3 rounded-xl text-xs font-bold uppercase tracking-wider text-red-400 hover:bg-red-500/10 transition-colors"
                >
                  <LogOut className="w-4.5 h-4.5 shrink-0" />
                  <span>Sign Out</span>
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
