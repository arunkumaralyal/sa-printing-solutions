'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { 
  History, 
  Eye, 
  Target, 
  Cpu, 
  Sparkles, 
  PenTool, 
  Printer, 
  Flame, 
  Truck, 
  CheckCircle 
} from 'lucide-react';

export default function About() {
  const steps = [
    {
      step: '01',
      title: 'Digital Designing',
      desc: 'Our design experts draft, align, and optimize print templates in high-definition to match fabric dimensions or mug curves.',
      icon: PenTool,
    },
    {
      step: '02',
      title: 'Precision Printing',
      desc: 'We execute prints using specialized wide-format sublimation printers and digital-to-film (DTF) transfer systems.',
      icon: Printer,
    },
    {
      step: '03',
      title: 'Thermal Curing',
      desc: 'Products are cured under industrial heat presses at precise pressure and temperature to infuse colors deep into materials.',
      icon: Flame,
    },
    {
      step: '04',
      title: 'Quality Delivery',
      desc: 'Each print is washed, scratch-tested, and custom-packaged before secure distribution to our clients.',
      icon: Truck,
    },
  ];

  const milestones = [
    {
      year: '2023',
      title: 'Company Foundation',
      desc: 'SA Printing Solutions was established in Muddebihal, Karnataka, with a single mug press machine and a vision to offer premium custom gifts locally.',
    },
    {
      year: '2024',
      title: 'Apparel Expansion',
      desc: 'Acquired automated heat presses and DTF transfer systems, expanding operations to custom T-Shirts, team jersey prints, and corporate branding.',
    },
    {
      year: '2025',
      title: 'Corporate Partnerships',
      desc: 'Partnered with schools, sports clubs, and business firms across the district, supplying bulk printing orders at competitive rates.',
    },
    {
      year: '2026',
      title: 'Going Digital',
      desc: 'Launched our high-end digital showroom and admin dashboard to handle orders efficiently and provide instant WhatsApp customization previews.',
    },
  ];

  return (
    <div className="relative pt-32 pb-24 bg-black overflow-hidden">
      {/* Glow overlays */}
      <div className="absolute top-1/4 left-0 w-80 h-80 bg-brand-blue/5 rounded-full filter blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-0 w-80 h-80 bg-brand-orange/5 rounded-full filter blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center space-x-2 px-3 py-1 bg-white/5 border border-white/10 rounded-full mb-4"
          >
            <Sparkles className="w-3.5 h-3.5 text-brand-orange-light shrink-0" />
            <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-white/80">SA Legacy</span>
          </motion.div>
          
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-display font-black text-4xl md:text-6xl uppercase tracking-tight text-white mb-6"
          >
            Our Story & Process
          </motion.h1>
          
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-white/60 text-sm md:text-base leading-relaxed"
          >
            We are a premium customization studio based in Muddebihal. By matching high-resolution craftsmanship with state-of-the-art machinery, we help you freeze memories into beautiful keepsakes.
          </motion.p>
        </div>

        {/* 1. Brand Story Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-24">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="space-y-6"
          >
            <h2 className="font-display font-black text-2xl md:text-4xl text-white uppercase tracking-tight">
              Print Your Memories in Style
            </h2>
            <p className="text-white/60 text-xs md:text-sm leading-relaxed font-sans">
              At SA Printing Solutions, we believe that gifts shouldn't be generic. Every birthday mug, corporate keychain, event cap, or team jersey represents a unique memory, brand value, or personal connection.
            </p>
            <p className="text-white/60 text-xs md:text-sm leading-relaxed font-sans">
              Located in Muddebihal, Karnataka, our production lab has grown into a district hub for personalized merchandise. We work tirelessly with client vector sheets, design slogans, and photo collages to ensure what gets printed matches your vision exactly.
            </p>
            <div className="grid grid-cols-2 gap-6 pt-4">
              <div className="flex items-start space-x-3">
                <div className="w-8 h-8 rounded-lg bg-brand-blue/10 border border-brand-blue/20 flex items-center justify-center text-brand-blue-light shrink-0">
                  <CheckCircle className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="font-bold text-white text-xs uppercase tracking-wide">Vibrant Color</h4>
                  <p className="text-white/40 text-[10px] mt-0.5">High-fidelity color saturation mapping.</p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <div className="w-8 h-8 rounded-lg bg-brand-orange/10 border border-brand-orange/20 flex items-center justify-center text-brand-orange-light shrink-0">
                  <CheckCircle className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="font-bold text-white text-xs uppercase tracking-wide">Durability</h4>
                  <p className="text-white/40 text-[10px] mt-0.5">Tested for cracking and wash cycles.</p>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative rounded-3xl overflow-hidden aspect-[4/3] border border-white/10 group accelerate-gpu"
          >
            <img
              src="https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=800&auto=format&fit=crop&q=80&fm=webp"
              alt="SA Custom Workshop"
              className="w-full h-full object-cover transition-transform duration-750 group-hover:scale-105"
              loading="lazy"
              decoding="async"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
            <div className="absolute bottom-6 left-6 right-6 flex items-center justify-between">
              <div>
                <h4 className="text-white font-bold text-sm">Muddebihal Facility</h4>
                <p className="text-white/40 text-[10px] uppercase tracking-widest font-semibold mt-0.5">Karnataka, IN</p>
              </div>
              <Cpu className="w-6 h-6 text-brand-orange-light" />
            </div>
          </motion.div>
        </div>

        {/* 2. Mission & Vision Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-24">
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="glass-premium rounded-3xl p-8 md:p-12 border border-white/5 relative overflow-hidden"
          >
            <div className="w-12 h-12 rounded-2xl bg-brand-blue/10 border border-brand-blue/20 flex items-center justify-center text-brand-blue-light mb-6">
              <Eye className="w-5 h-5" />
            </div>
            <h3 className="font-display font-black text-xl md:text-2xl text-white uppercase tracking-tight mb-4">
              Our Vision
            </h3>
            <p className="text-white/60 text-xs md:text-sm leading-relaxed font-sans">
              To be Karnataka's most trusted customized printing brand, recognized for combining premium aesthetic layout design, high-fidelity materials, and ultra-vibrant colors that capture our clients' life milestones.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="glass-premium rounded-3xl p-8 md:p-12 border border-white/5 relative overflow-hidden"
          >
            <div className="w-12 h-12 rounded-2xl bg-brand-orange/10 border border-brand-orange/20 flex items-center justify-center text-brand-orange-light mb-6">
              <Target className="w-5 h-5" />
            </div>
            <h3 className="font-display font-black text-xl md:text-2xl text-white uppercase tracking-tight mb-4">
              Our Mission
            </h3>
            <p className="text-white/60 text-xs md:text-sm leading-relaxed font-sans">
              To deliver premium customized clothing, photo gifts, and corporate accessories that exceed expectations. We commit to prompt communication, fast district shipping, and personalized care for every order.
            </p>
          </motion.div>
        </div>

        {/* 3. The Printing Process flow */}
        <div className="mb-24">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="font-display font-black text-3xl uppercase tracking-tight text-white mb-2">
              Our Printing Process
            </h2>
            <p className="text-white/60 text-xs">How we transform your custom concepts into physical products.</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {steps.map((step, idx) => {
              const Icon = step.icon;
              return (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: idx * 0.05 }}
                  key={step.step}
                  className="glass rounded-2xl p-6 border border-white/5 hover:border-white/10 transition-all flex flex-col justify-between h-64"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-2xl font-black text-brand-orange-light">{step.step}</span>
                    <Icon className="w-5 h-5 text-white/40" />
                  </div>
                  <div>
                    <h4 className="font-display font-bold text-white text-base mb-2">{step.title}</h4>
                    <p className="text-white/50 text-[11px] leading-relaxed font-sans">
                      {step.desc}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* 4. Timeline milestones */}
        <div>
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="font-display font-black text-3xl uppercase tracking-tight text-white mb-2">
              Our Landmarks
            </h2>
            <p className="text-white/60 text-xs">Timeline of our evolution in Muddebihal.</p>
          </div>

          <div className="relative border-l border-white/10 max-w-3xl mx-auto pl-6 md:pl-10 space-y-12">
            {milestones.map((milestone, idx) => (
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                key={milestone.year}
                className="relative"
              >
                {/* timeline bullet dot */}
                <div className="absolute -left-[31px] md:-left-[47px] top-1.5 w-4 h-4 rounded-full bg-brand-orange-light border border-black shadow" />
                
                <span className="font-display font-black text-xl text-brand-orange-light tracking-wide block">
                  {milestone.year}
                </span>
                <h4 className="font-display font-bold text-white text-base mt-1 mb-2">
                  {milestone.title}
                </h4>
                <p className="text-white/50 text-xs leading-relaxed font-sans">
                  {milestone.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
