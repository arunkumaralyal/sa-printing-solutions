'use client';

import React from 'react';
import { Shield, Sparkles } from 'lucide-react';

export default function Privacy() {
  return (
    <div className="relative pt-32 pb-24 bg-black overflow-hidden min-h-screen">
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-brand-blue/5 rounded-full filter blur-[120px] pointer-events-none" />
      
      <div className="max-w-4xl mx-auto px-6 relative z-10">
        <div className="text-center mb-12">
          <div className="inline-flex items-center space-x-2 px-3 py-1 bg-white/5 border border-white/10 rounded-full mb-4">
            <Shield className="w-3.5 h-3.5 text-brand-orange-light" />
            <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-white/80">Compliance Policy</span>
          </div>
          <h1 className="font-display font-black text-4xl uppercase tracking-tight text-white mt-2">
            Privacy Policy
          </h1>
          <p className="text-white/40 text-xs mt-2">Last Updated: July 07, 2026</p>
        </div>

        <div className="glass rounded-3xl p-8 md:p-12 border border-white/5 space-y-8 text-xs md:text-sm text-white/60 leading-relaxed font-sans">
          <section className="space-y-3">
            <h2 className="text-white font-display font-bold text-base uppercase tracking-wider">1. Information We Collect</h2>
            <p>
              SA Printing Solutions collects names, contact numbers, email addresses, and graphic design files submitted by clients for customized printing orders. All customization data remains confidential.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-white font-display font-bold text-base uppercase tracking-wider">2. How We Use Information</h2>
            <p>
              We utilize details solely to process printing operations, calculate shipping addresses, generate WhatsApp order invoices, and update settings. We do not sell or lease client database listings.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-white font-display font-bold text-base uppercase tracking-wider">3. Image Content & Copyrights</h2>
            <p>
              By uploading graphic files to SA Printing Solutions, the client confirms ownership or license of the content. We reject printing materials that contain hate speech or trademark infringements.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-white font-display font-bold text-base uppercase tracking-wider">4. Contact Information</h2>
            <p>
              If you have inquiries regarding compliance settings, please reach out to:
              <br />
              <strong className="text-white">SA PRINTING SOLUTIONS</strong>
              <br />
              Basaveshwar Circle, Near Bus Stand, Muddebihal, Karnataka
              <br />
              Phone: 9113263942 / 9008438139
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
