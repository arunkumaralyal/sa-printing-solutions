'use client';

import React from 'react';
import { Scale, Sparkles } from 'lucide-react';

export default function Terms() {
  return (
    <div className="relative pt-32 pb-24 bg-black overflow-hidden min-h-screen">
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-brand-orange/5 rounded-full filter blur-[120px] pointer-events-none" />

      <div className="max-w-4xl mx-auto px-6 relative z-10">
        <div className="text-center mb-12">
          <div className="inline-flex items-center space-x-2 px-3 py-1 bg-white/5 border border-white/10 rounded-full mb-4">
            <Scale className="w-3.5 h-3.5 text-brand-blue-light" />
            <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-white/80">Agreement terms</span>
          </div>
          <h1 className="font-display font-black text-4xl uppercase tracking-tight text-white mt-2">
            Terms of Service
          </h1>
          <p className="text-white/40 text-xs mt-2">Last Updated: July 07, 2026</p>
        </div>

        <div className="glass rounded-3xl p-8 md:p-12 border border-white/5 space-y-8 text-xs md:text-sm text-white/60 leading-relaxed font-sans">
          <section className="space-y-3">
            <h2 className="text-white font-display font-bold text-base uppercase tracking-wider">1. Order Confirmations & Payments</h2>
            <p>
              Custom orders (personalized mugs, keychains, and t-shirts) require design validation and payment verification on WhatsApp before print execution begins. For bulk orders, an upfront advance deposit is mandatory.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-white font-display font-bold text-base uppercase tracking-wider">2. Printing Disclaimers</h2>
            <p>
              Due to print transfers and dye sublimation, slight variations in color tone and alignment compared to vector drafts on screens may occur. We aim to keep prints within a +/- 5% margin of target scales.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-white font-display font-bold text-base uppercase tracking-wider">3. Return & Refund Policy</h2>
            <p>
              Because customized print items are tailored exclusively to individual specifications, SA Printing Solutions does not support returns or order cancellations after materials have been printed, unless there is a physical damage on delivery.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-white font-display font-bold text-base uppercase tracking-wider">4. User Submitted Graphics</h2>
            <p>
              Customers assume full legal liability for copyright/trademark claims arising from graphic vectors or photos they upload or share on WhatsApp for printing. We process files on good faith of authorization.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
