'use client';

import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { MessageSquare, ShieldCheck, CheckCircle2, Flame, Sparkles, ImageIcon } from 'lucide-react';
import { getCategories, getProducts, Category, Product } from '@/lib/db';

// Custom parameters to embellish each service details
const serviceDetails: Record<string, {
  startingPrice: number;
  materials: string[];
  features: string[];
  leadTime: string;
}> = {
  't-shirts': {
    startingPrice: 349,
    materials: ['100% Bio-washed Cotton', 'Polyester dry-fit', 'Oversized blanks'],
    features: ['DTF Printing with stretch resist', 'High breathability', 'Zero crack print guarantee'],
    leadTime: '2-4 Business Days',
  },
  'mugs': {
    startingPrice: 199,
    materials: ['Premium AAA Grade Ceramic', 'Heat-sensitive polymer coatings'],
    features: ['Dishwasher & microwave safe', 'Full wrap vibrant sublimation', 'Hidden-to-revealed image magic'],
    leadTime: '1-2 Business Days',
  },
  'keychains': {
    startingPrice: 99,
    materials: ['Crystal Acrylic (4mm)', 'Polished Alloy Metal', 'Premium Hardwood'],
    features: ['Precision laser cut', 'Dual-sided high-definition prints', 'Scratchproof protective coating'],
    leadTime: '2-3 Business Days',
  },
  'bottles': {
    startingPrice: 499,
    materials: ['304 Food-Grade Stainless Steel', 'Lightweight Sports Aluminum'],
    features: ['Vacuum insulated (24h cold/12h hot)', 'Leak-proof loop cap', 'Laser engraved names or full wrap print'],
    leadTime: '2-4 Business Days',
  },
  'caps': {
    startingPrice: 249,
    materials: ['Heavy Brushed Cotton Twill', 'Breathable Poly-Mesh backing'],
    features: ['Structured 6-panel profile', 'Premium embroidery stitches', 'Adjustable brass clasp buckle'],
    leadTime: '3-5 Business Days',
  },
  'plates': {
    startingPrice: 399,
    materials: ['Gloss Glazed Ceramic', 'Included acrylic display stands'],
    features: ['Decorative border options', 'Vibrant sublimation detail', 'Ideal for awards or home decor'],
    leadTime: '2-3 Business Days',
  },
  'corporate': {
    startingPrice: 999,
    materials: ['Synthetic Leather journal cover', 'Aluminum pens & cardholders'],
    features: ['Customized branding suites', 'Individually embossed names', 'Premium presentation box packages'],
    leadTime: '5-7 Business Days',
  },
  'bulk': {
    startingPrice: 149,
    materials: ['Promotional cotton t-shirts', 'Promotional keychains/pins'],
    features: ['Tier-based volume discount pricing', 'Fast-turnaround processing', 'Dedicated business account rep'],
    leadTime: '5-10 Business Days',
  },
};

export default function Services() {
  const [categories, setCategories] = useState<(Category & { image: string })[]>([]);

  useEffect(() => {
    async function loadData() {
      const allProducts = await getProducts();
      const allCategories = await getCategories();
      
      const resolved = allCategories.map(cat => {
        const matchingProduct = allProducts.find(p => p.category === cat.slug && p.visible && p.images.length > 0);
        return {
          ...cat,
          image: matchingProduct?.images[0] || 'https://images.unsplash.com/photo-1521572267360-ee0c2909d518?w=800&auto=format&fit=crop&q=80'
        };
      });

      setCategories(resolved);
    }
    loadData();
  }, []);

  return (
    <div className="relative pt-32 pb-24 bg-black overflow-hidden">
      {/* Dynamic Background Glowing Spheres */}
      <div className="absolute top-1/4 left-0 w-80 h-80 bg-brand-blue/5 rounded-full filter blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/3 right-0 w-80 h-80 bg-brand-orange/5 rounded-full filter blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center space-x-2 px-3 py-1 bg-white/5 border border-white/10 rounded-full mb-4"
          >
            <Sparkles className="w-3.5 h-3.5 text-brand-orange-light shrink-0" />
            <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-white/80">SA Custom Studio</span>
          </motion.div>
          
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-display font-black text-4xl md:text-6xl uppercase tracking-tight text-white mb-6"
          >
            Our Printing Services
          </motion.h1>
          
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-white/60 text-sm md:text-base leading-relaxed"
          >
            We combine high-end sublimation, digital-to-film transfers, and precision engravings to create personalized items that will wow you. Discover our services below.
          </motion.p>
        </div>

        {/* Services List (Alternating Rows) */}
        <div className="space-y-16">
          {categories.map((service, idx) => {
            const details = serviceDetails[service.slug] || {
              startingPrice: 299,
              materials: ['Premium Materials'],
              features: ['Custom Printing'],
              leadTime: '3-4 Business Days',
            };
            const isEven = idx % 2 === 0;

            return (
              <motion.div
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-100px' }}
                transition={{ duration: 0.8 }}
                key={service.slug}
                className="glass rounded-3xl overflow-hidden border border-white/5 flex flex-col lg:flex-row min-h-[420px]"
              >
                {/* Image Section */}
                <div 
                  className={`lg:w-1/2 relative min-h-[300px] overflow-hidden accelerate-gpu flex items-center justify-center ${
                    isEven ? 'lg:order-first' : 'lg:order-last'
                  }`}
                >
                  {service.image ? (
                    <img
                      src={service.image}
                      alt={service.name}
                      className="absolute inset-0 w-full h-full object-cover transition-transform duration-750 hover:scale-105"
                      loading="lazy"
                      decoding="async"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center bg-white/[0.01]">
                      <ImageIcon className="w-12 h-12 text-white/10" />
                    </div>
                  )}
                  {/* Subtle vignette layer */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/10" />
                </div>

                {/* Details Section */}
                <div className="lg:w-1/2 p-8 md:p-12 flex flex-col justify-between bg-gradient-to-br from-white/[0.01] to-transparent">
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <h2 className="font-display font-bold text-xl md:text-3xl text-white tracking-tight">
                        {service.name}
                      </h2>
                      <div className="flex flex-col items-end shrink-0">
                        <span className="text-[10px] uppercase font-bold text-white/40 tracking-widest leading-none">Starting from</span>
                        <span className="font-display font-black text-xl md:text-2xl text-brand-orange-light mt-1">₹{details.startingPrice}</span>
                      </div>
                    </div>

                    <p className="text-white/60 text-xs md:text-sm leading-relaxed mb-6 font-sans">
                      {service.description}
                    </p>

                    {/* Bullet Info */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-8 text-xs">
                      <div>
                        <h4 className="font-bold text-white uppercase tracking-wider mb-2 flex items-center gap-1.5">
                          <Flame className="w-3.5 h-3.5 text-brand-orange" />
                          Materials Used
                        </h4>
                        <ul className="space-y-1.5 text-white/50">
                          {details.materials.map((mat, i) => (
                            <li key={i} className="flex items-center gap-1.5">
                              <CheckCircle2 className="w-3 h-3 text-brand-blue-light shrink-0" />
                              {mat}
                            </li>
                          ))}
                        </ul>
                      </div>
                      <div>
                        <h4 className="font-bold text-white uppercase tracking-wider mb-2 flex items-center gap-1.5">
                          <ShieldCheck className="w-3.5 h-3.5 text-brand-blue-light" />
                          Premium Quality
                        </h4>
                        <ul className="space-y-1.5 text-white/50">
                          {details.features.map((feat, i) => (
                            <li key={i} className="flex items-center gap-1.5">
                              <CheckCircle2 className="w-3 h-3 text-brand-orange-light shrink-0" />
                              {feat}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="border-t border-white/5 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs">
                    <span className="text-white/40 font-semibold tracking-wide">
                      Lead Time: <strong className="text-white">{details.leadTime}</strong>
                    </span>
                    <a
                      href={`https://wa.me/9113263942?text=Hello%20SA%20Printing%20Solutions!%20I%20am%20interested%20in%20your%20${encodeURIComponent(service.name)}%20printing%20service.`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full sm:w-auto px-6 py-3 bg-white/5 hover:bg-white text-black hover:text-black hover:bg-white text-white rounded-full text-center transition-all duration-300 font-bold uppercase tracking-wider flex items-center justify-center gap-2 group"
                    >
                      <svg className="w-4 h-4 fill-current text-brand-orange-light group-hover:text-black transition-colors shrink-0" viewBox="0 0 24 24">
                        <path d="M12.031 6.172c-3.181 0-5.767 2.586-5.768 5.766-.001 1.298.431 2.5 1.157 3.473l-.756 2.761 2.829-.741a5.727 5.727 0 0 0 2.538.583c3.182 0 5.768-2.586 5.768-5.766.001-3.18-2.586-5.766-5.768-5.766zm3.426 8.21c-.147.415-.852.795-1.176.844-.31.047-.704.093-1.892-.399-1.503-.624-2.457-2.155-2.531-2.254-.075-.099-.597-.796-.597-1.517 0-.722.378-1.077.513-1.225.135-.147.294-.184.393-.184.098 0 .196.001.282.005.093.004.218-.035.341.263.127.307.433 1.054.47 1.129.037.075.061.162.012.261-.049.098-.073.16-.147.247-.074.086-.156.191-.223.258-.074.074-.151.155-.065.303.086.147.382.63.82 1.021.564.503 1.039.658 1.186.732.147.074.233.061.282-.012.049-.074.218-.258.276-.347.058-.089.117-.074.196-.046.079.03.504.238.943.456.44.218.733.328.782.412.049.083.049.48-.098.895z" />
                        <path d="M12.004 0C5.378 0 0 5.378 0 12.004c0 2.115.55 4.1 1.514 5.836L0 24l6.336-1.662c1.737.962 3.722 1.512 5.837 1.512 6.626 0 12.004-5.378 12.004-12.004C23.978 5.378 18.63 0 12.004 0zm.027 22.008c-1.854 0-3.673-.497-5.263-1.439l-.377-.224-3.916 1.027 1.045-3.816-.246-.39a9.932 9.932 0 0 1-1.523-5.228C1.305 5.922 5.932 1.295 12.031 1.295c6.1 0 10.727 4.627 10.727 10.727 0 6.099-4.627 10.726-10.727 10.726z" />
                      </svg>
                      Inquire on WhatsApp
                    </a>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
