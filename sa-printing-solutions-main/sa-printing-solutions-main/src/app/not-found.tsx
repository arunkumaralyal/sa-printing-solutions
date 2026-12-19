'use client';

import React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Printer, Home, ArrowLeft } from 'lucide-react';

export default function NotFound() {
  return (
    <div className="relative min-h-screen bg-black flex items-center justify-center overflow-hidden px-6">
      {/* Dynamic light spheres */}
      <div className="absolute top-1/3 left-1/3 w-80 h-80 bg-brand-blue/5 rounded-full filter blur-[100px] pointer-events-none" />
      <div className="absolute bottom-1/3 right-1/3 w-80 h-80 bg-brand-orange/5 rounded-full filter blur-[100px] pointer-events-none" />

      <div className="max-w-md mx-auto text-center relative z-10">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6 }}
          className="glass-premium rounded-3xl p-12 border border-white/10 flex flex-col items-center"
        >
          {/* Animated Printer Icon */}
          <div className="w-16 h-16 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center text-brand-orange-light mb-8 animate-bounce">
            <Printer className="w-7 h-7" />
          </div>

          <h1 className="font-display font-black text-6xl text-white tracking-wider mb-2">
            404
          </h1>
          <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-brand-orange-light mb-4">
            Print Template Missing
          </span>
          <p className="text-white/50 text-xs md:text-sm leading-relaxed mb-8">
            The page you are looking for has been moved, archived, or does not exist. Let's redirect you back to safety.
          </p>

          <Link
            href="/"
            className="w-full py-3.5 bg-gradient-to-r from-brand-blue to-brand-orange hover:opacity-95 text-white rounded-xl text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2 shadow-lg transition-transform hover:scale-[1.02]"
          >
            <Home className="w-4 h-4" />
            Back to Home
          </Link>
        </motion.div>
      </div>
    </div>
  );
}
