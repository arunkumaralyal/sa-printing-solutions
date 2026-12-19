'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { 
  ArrowRight, 
  MessageSquare, 
  Phone, 
  Sparkles, 
  ChevronDown, 
  Star, 
  ShieldCheck, 
  Zap, 
  Clock, 
  ThumbsUp,
  ChevronLeft,
  Printer
} from 'lucide-react';
import CanvasParticles from '@/components/ui/CanvasParticles';
import { getProducts, getReviews, getCategories, Product, Review, Category } from '@/lib/db';

export default function Home() {
  const [products, setProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<(Category & { image: string })[]>([]);
  const [reviews, setReviews] = useState<Review[]>([]);
  const [activeReviewIdx, setActiveReviewIdx] = useState(0);
  const [activeFaqIdx, setActiveFaqIdx] = useState<number | null>(null);

  useEffect(() => {
    async function loadData() {
      const allProducts = await getProducts();
      setProducts(allProducts.filter(p => p.featured || p.bestSeller).slice(0, 4));
      
      const allCategories = await getCategories();
      const resolvedCategories = allCategories.map(cat => {
        const matchingProduct = allProducts.find(p => p.category === cat.slug && p.visible && p.images.length > 0);
        return {
          ...cat,
          image: matchingProduct?.images[0] || 'https://images.unsplash.com/photo-1521572267360-ee0c2909d518?w=800&auto=format&fit=crop&q=80'
        };
      });
      setCategories(resolvedCategories.slice(0, 8));

      const approvedReviews = await getReviews();
      setReviews(approvedReviews.filter(r => r.approved));
    }
    loadData();
  }, []);

  const stats = [
    { value: '15,000+', label: 'Custom Prints Shipped', icon: ThumbsUp },
    { value: '5,000+', label: 'Happy Customers', icon: Star },
    { value: '250+', label: 'Corporate Partners', icon: ShieldCheck },
    { value: '24 Hr', label: 'Inquiry Response Time', icon: Clock },
  ];

  const faqs = [
    {
      q: 'How do I place a custom order?',
      a: 'Placing an order is extremely easy! Browse our Products or Services, select a category, and click the "Order on WhatsApp" button. This will automatically open a pre-filled chat template with SA Printing Solutions owners (9113263942 / 9008438139) to share your design file and confirm details.',
    },
    {
      q: 'What image formats do you accept for custom printing?',
      a: 'We accept high-resolution formats including PNG (with transparent background), JPEG, PDF, and PSD/vector files. For t-shirt printing, transparent PNG files of 300 DPI or vector formats provide the most premium finish.',
    },
    {
      q: 'Do you accept bulk orders for college fests or corporate events?',
      a: 'Yes, we specialize in high-volume bulk printing! We cater regularly to schools, colleges, sports leagues, and local corporate businesses in Karnataka. We offer tier-based wholesale pricing depending on print complexity and quantity.',
    },
    {
      q: 'Do you ship custom printed gifts across India?',
      a: 'While our central facility is located in Muddebihal, Karnataka, we ship our premium custom-printed gifts, t-shirts, keychains, and photo mugs securely to addresses all across Karnataka and neighboring states.',
    },
  ];

  const nextReview = () => {
    setActiveReviewIdx((prev) => (prev + 1) % reviews.length);
  };

  const prevReview = () => {
    setActiveReviewIdx((prev) => (prev - 1 + reviews.length) % reviews.length);
  };

  const toggleFaq = (idx: number) => {
    setActiveFaqIdx(activeFaqIdx === idx ? null : idx);
  };

  return (
    <div className="relative overflow-hidden w-full">
      {/* 1. HERO SECTION */}
      <section className="relative h-screen min-h-[700px] flex items-center justify-center overflow-hidden">
        {/* Cinematic Animated Canvas */}
        <CanvasParticles />

        {/* Soft center spotlight backdrop */}
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-black/40 to-black pointer-events-none" />

        <div className="relative z-10 max-w-5xl mx-auto px-6 text-center mt-12">
          {/* Tagline / Subtitle Badge */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="inline-flex items-center space-x-2 px-4 py-2 rounded-full glass border border-white/10 mb-6"
          >
            <Sparkles className="w-4 h-4 text-brand-orange-light animate-pulse" />
            <span className="text-xs font-semibold uppercase tracking-[0.25em] text-white/90">
              Print Your Memories in Style
            </span>
          </motion.div>

          {/* Premium Headline */}
          <h1 className="text-5xl md:text-8xl font-display font-black tracking-tight leading-[1.05] uppercase mb-6">
            <div className="overflow-hidden block py-1">
              <motion.span
                initial={{ y: '100%' }}
                animate={{ y: 0 }}
                transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                className="block"
              >
                Print Your
              </motion.span>
            </div>
            <div className="overflow-hidden block py-1">
              <motion.span
                initial={{ y: '100%' }}
                animate={{ y: 0 }}
                transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: 0.12 }}
                className="block bg-gradient-to-r from-brand-blue-light via-white to-brand-orange-light bg-clip-text text-transparent"
              >
                Memories
              </motion.span>
            </div>
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-white/60 text-sm md:text-lg tracking-wide max-w-2xl mx-auto mb-10 leading-relaxed font-sans"
          >
            Experience high-fidelity custom printing. From personalized photo mugs and custom t-shirts to corporate branding kits, we bring your digital memories to physical life.
          </motion.p>

          {/* Action CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <a
              href="https://wa.me/9113263942?text=Hello%20SA%20Printing%20Solutions,%20I%20want%20to%20order%20a%20custom%20printed%20gift."
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto px-8 py-4 liquid-glass-brand text-white text-xs font-bold uppercase tracking-wider rounded-full flex items-center justify-center gap-2 group"
            >
              <svg className="w-4 h-4 fill-current text-white shrink-0" viewBox="0 0 24 24">
                <path d="M12.031 6.172c-3.181 0-5.767 2.586-5.768 5.766-.001 1.298.431 2.5 1.157 3.473l-.756 2.761 2.829-.741a5.727 5.727 0 0 0 2.538.583c3.182 0 5.768-2.586 5.768-5.766.001-3.18-2.586-5.766-5.768-5.766zm3.426 8.21c-.147.415-.852.795-1.176.844-.31.047-.704.093-1.892-.399-1.503-.624-2.457-2.155-2.531-2.254-.075-.099-.597-.796-.597-1.517 0-.722.378-1.077.513-1.225.135-.147.294-.184.393-.184.098 0 .196.001.282.005.093.004.218-.035.341.263.127.307.433 1.054.47 1.129.037.075.061.162.012.261-.049.098-.073.16-.147.247-.074.086-.156.191-.223.258-.074.074-.151.155-.065.303.086.147.382.63.82 1.021.564.503 1.039.658 1.186.732.147.074.233.061.282-.012.049-.074.218-.258.276-.347.058-.089.117-.074.196-.046.079.03.504.238.943.456.44.218.733.328.782.412.049.083.049.48-.098.895z" />
                <path d="M12.004 0C5.378 0 0 5.378 0 12.004c0 2.115.55 4.1 1.514 5.836L0 24l6.336-1.662c1.737.962 3.722 1.512 5.837 1.512 6.626 0 12.004-5.378 12.004-12.004C23.978 5.378 18.63 0 12.004 0zm.027 22.008c-1.854 0-3.673-.497-5.263-1.439l-.377-.224-3.916 1.027 1.045-3.816-.246-.39a9.932 9.932 0 0 1-1.523-5.228C1.305 5.922 5.932 1.295 12.031 1.295c6.1 0 10.727 4.627 10.727 10.727 0 6.099-4.627 10.726-10.727 10.726z" />
              </svg>
              Order on WhatsApp
            </a>
            <Link
              href="/products"
              className="w-full sm:w-auto px-8 py-4 liquid-glass text-white text-xs font-bold uppercase tracking-wider rounded-full flex items-center justify-center gap-1 group"
            >
              Explore Products
              <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
            <a
              href="tel:9113263942"
              className="w-full sm:w-auto px-8 py-4 liquid-glass text-white/80 text-xs font-bold uppercase tracking-wider rounded-full flex items-center justify-center gap-2"
            >
              <Phone className="w-4 h-4 text-brand-orange-light" />
              Call 9113263942
            </a>
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 1.8 }}
          className="absolute bottom-10 left-1/2 transform -translate-x-1/2 flex flex-col items-center cursor-pointer select-none opacity-60 hover:opacity-100 transition-opacity"
          onClick={() => window.scrollTo({ top: window.innerHeight, behavior: 'smooth' })}
        >
          <span className="text-[10px] uppercase tracking-[0.2em] font-bold text-white/60 mb-2">Scroll Down</span>
          <div className="w-6 h-10 border border-white/20 rounded-full flex justify-center p-1.5">
            <div className="w-1 h-2 bg-brand-orange rounded-full" />
          </div>
        </motion.div>
      </section>

      {/* 2. SERVICES PREVIEW GRID */}
      <section className="py-32 bg-black border-t border-white/5 relative z-10">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="font-display font-black text-3xl md:text-5xl uppercase tracking-tight text-white mb-4">
              Premium Services
            </h2>
            <div className="h-[2px] w-20 bg-gradient-to-r from-brand-blue to-brand-orange mx-auto mb-4" />
            <p className="text-white/60 text-sm leading-relaxed">
              Explore our curation of personalized merchandise and corporate solutions. Crafted using state-of-the-art sublimation and DTF printing techniques.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {categories.map((category, idx) => (
              <motion.div
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.05 }}
                key={category.slug}
                data-cursor="view"
                className="group relative h-96 rounded-2xl overflow-hidden glass border border-white/5 hover:border-white/20 transition-all duration-500"
              >
                {/* Image backdrop */}
                <div 
                  role="img"
                  aria-label={category.name}
                  className="absolute inset-0 bg-cover bg-center bg-no-repeat transition-transform duration-700 group-hover:scale-110"
                  style={{ backgroundImage: `url(${category.image})` }}
                />
                {/* Gradient shader overlays */}
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent group-hover:via-black/40 transition-colors duration-500" />
                <div className="absolute inset-0 bg-brand-blue/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                {/* Content */}
                <div className="absolute inset-0 p-6 flex flex-col justify-end">
                  <div className="translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                    <h3 className="font-display font-bold text-lg text-white mb-2">{category.name}</h3>
                    <p className="text-white/60 text-xs line-clamp-2 opacity-0 group-hover:opacity-100 transition-opacity duration-500 mb-4">
                      {category.description}
                    </p>
                    <Link
                      href={`/products?category=${category.slug}`}
                      className="inline-flex items-center text-xs font-bold uppercase tracking-wider text-brand-orange-light group-hover:text-white transition-colors duration-300"
                    >
                      View Items
                      <ArrowRight className="w-3.5 h-3.5 ml-1.5 transition-transform duration-300 group-hover:translate-x-1" />
                    </Link>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link
              href="/services"
              className="inline-flex items-center text-xs uppercase tracking-widest text-white/60 hover:text-white font-bold transition-colors group"
            >
              See All Printing Services
              <ArrowRight className="w-4 h-4 ml-2 transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
          </div>
        </div>
      </section>

      {/* 3. DYNAMIC METADATA STATISTICS */}
      <section className="py-20 bg-gradient-to-b from-black to-[#050505] relative z-10 border-t border-b border-white/5">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat, idx) => {
              const Icon = stat.icon;
              return (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: idx * 0.1 }}
                  key={idx}
                  className="flex flex-col items-center text-center p-6 rounded-2xl glass-premium"
                >
                  <div className="w-12 h-12 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center mb-4 text-brand-orange-light">
                    <Icon className="w-5 h-5" />
                  </div>
                  <span className="font-display font-black text-3xl md:text-5xl bg-gradient-to-r from-white to-white/60 bg-clip-text text-transparent mb-1">
                    {stat.value}
                  </span>
                  <span className="text-[10px] md:text-xs font-bold uppercase tracking-widest text-white/50">
                    {stat.label}
                  </span>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. FEATURED BEST SELLERS PROFILES */}
      <section className="py-32 bg-black relative z-10">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row items-center justify-between mb-16">
            <div>
              <h2 className="font-display font-black text-3xl md:text-5xl uppercase tracking-tight text-white mb-2">
                Best Sellers
              </h2>
              <p className="text-white/60 text-xs">Explore our catalog of popular custom merchandise.</p>
            </div>
            <Link
              href="/products"
              className="mt-4 md:mt-0 glass px-6 py-3 rounded-full text-xs font-bold uppercase tracking-wider text-white hover:bg-white hover:text-black transition-all duration-300"
            >
              Browse Catalog
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {products.map((product) => (
              <div 
                key={product.id}
                data-cursor="view"
                className="group flex flex-col rounded-2xl overflow-hidden glass border border-white/5 hover:border-white/10 transition-all duration-300"
              >
                {/* Image Box */}
                <div className="relative aspect-square overflow-hidden bg-white/[0.02] border-b border-white/5 accelerate-gpu">
                  {/* Badges */}
                  <div className="absolute top-4 left-4 z-10 flex flex-col gap-1.5">
                    {product.bestSeller && (
                      <span className="bg-brand-orange text-white text-[9px] uppercase tracking-widest font-black px-2.5 py-1 rounded-md shadow-md">
                        Best Seller
                      </span>
                    )}
                    {product.newArrival && (
                      <span className="bg-brand-blue text-white text-[9px] uppercase tracking-widest font-black px-2.5 py-1 rounded-md shadow-md">
                        New
                      </span>
                    )}
                  </div>
                  <img
                    src={product.images[0]}
                    alt={product.name}
                    className="w-full h-full object-cover transition-transform duration-750 group-hover:scale-105"
                    decoding="async"
                    loading="lazy"
                  />
                  {/* CTA Overlay */}
                  <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                    <Link
                      href={`/products?id=${product.id}`}
                      className="px-5 py-2.5 bg-white text-black text-xs font-bold uppercase tracking-wider rounded-full hover:bg-white/95 transition-colors"
                    >
                      Quick View
                    </Link>
                  </div>
                </div>

                {/* Content */}
                <div className="p-5 flex flex-col justify-between flex-grow">
                  <div>
                    <span className="text-[10px] font-bold uppercase tracking-widest text-brand-orange-light">
                      {product.category}
                    </span>
                    <h3 className="font-display font-semibold text-sm text-white mt-1 group-hover:text-brand-orange-light transition-colors line-clamp-1">
                      {product.name}
                    </h3>
                    <p className="text-white/50 text-xs mt-2 line-clamp-2 leading-relaxed">
                      {product.description}
                    </p>
                  </div>
                  <div className="flex items-center justify-between mt-5">
                    <div className="flex items-baseline space-x-2">
                      <span className="font-display font-black text-base text-white">₹{product.price}</span>
                      {product.originalPrice > product.price && (
                        <span className="text-xs text-white/40 line-through">₹{product.originalPrice}</span>
                      )}
                    </div>
                    {product.discount > 0 && (
                      <span className="text-[10px] font-bold text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded-md">
                        {product.discount}% OFF
                      </span>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. CLIENT TESTIMONIALS */}
      {reviews.length > 0 && (
        <section className="py-32 bg-[#050505] border-t border-white/5 relative z-10">
          <div className="max-w-4xl mx-auto px-6">
            <div className="text-center mb-12">
              <span className="text-xs uppercase tracking-[0.2em] font-semibold text-brand-orange-light">
                Customer Stories
              </span>
              <h2 className="font-display font-black text-3xl md:text-5xl uppercase tracking-tight text-white mt-2">
                Trusted by Thousands
              </h2>
            </div>

            <div 
              data-cursor="drag"
              className="relative glass-premium rounded-3xl p-8 md:p-16 flex flex-col items-center text-center"
            >
              {/* Quote Mark Decorative Icon */}
              <div className="w-16 h-16 rounded-full bg-white/5 flex items-center justify-center text-white/20 mb-8 border border-white/5">
                <Printer className="w-6 h-6 text-brand-orange" />
              </div>

              <div className="flex space-x-1.5 mb-6">
                {[...Array(reviews[activeReviewIdx].rating)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-brand-orange-light text-brand-orange-light shrink-0" />
                ))}
              </div>

              <p className="text-white/80 text-sm md:text-base leading-relaxed italic mb-8 max-w-2xl font-sans">
                "{reviews[activeReviewIdx].comment}"
              </p>

              <div>
                <h4 className="font-display font-bold text-white text-base">
                  {reviews[activeReviewIdx].name}
                </h4>
                {reviews[activeReviewIdx].role && (
                  <p className="text-white/40 text-xs mt-1 uppercase tracking-widest font-semibold">
                    {reviews[activeReviewIdx].role}
                  </p>
                )}
              </div>

              {/* Navigation arrows */}
              {reviews.length > 1 && (
                <div className="flex items-center space-x-4 mt-10">
                  <button
                    onClick={prevReview}
                    className="w-10 h-10 rounded-full border border-white/10 hover:border-white/30 text-white flex items-center justify-center hover:bg-white/5 transition-all"
                    aria-label="Previous Review"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <span className="text-xs text-white/40 font-mono">
                    {activeReviewIdx + 1} / {reviews.length}
                  </span>
                  <button
                    onClick={nextReview}
                    className="w-10 h-10 rounded-full border border-white/10 hover:border-white/30 text-white flex items-center justify-center hover:bg-white/5 transition-all"
                    aria-label="Next Review"
                  >
                    <ArrowRight className="w-5 h-5" />
                  </button>
                </div>
              )}
            </div>
          </div>
        </section>
      )}

      {/* 6. FAQ SECTION */}
      <section className="py-24 bg-black border-t border-white/5 relative z-10">
        <div className="max-w-4xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="font-display font-black text-3xl md:text-5xl uppercase tracking-tight text-white mb-4">
              Got Questions?
            </h2>
            <p className="text-white/60 text-xs max-w-md mx-auto">
              Everything you need to know about our customization tools, processing rates, and shipping policies.
            </p>
          </div>

          <div className="space-y-4">
            {faqs.map((faq, idx) => {
              const isOpen = activeFaqIdx === idx;
              return (
                <div
                  key={idx}
                  className="rounded-2xl glass border border-white/5 overflow-hidden transition-all duration-300"
                >
                  <button
                    onClick={() => toggleFaq(idx)}
                    className="w-full flex items-center justify-between p-6 text-left focus:outline-none"
                  >
                    <span className="font-display font-semibold text-sm md:text-base text-white">
                      {faq.q}
                    </span>
                    <ChevronDown
                      className={`w-4 h-4 text-white/55 transition-transform duration-300 shrink-0 ${
                        isOpen ? 'rotate-180 text-brand-orange-light' : ''
                      }`}
                    />
                  </button>
                  <div
                    className="transition-all duration-300 ease-in-out"
                    style={{
                      height: isOpen ? 'auto' : 0,
                      opacity: isOpen ? 1 : 0,
                      overflow: 'hidden',
                    }}
                  >
                    <div className="p-6 pt-0 text-xs md:text-sm text-white/60 leading-relaxed border-t border-white/5 bg-white/[0.005]">
                      {faq.a}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 7. PREMIUM CTA BANNER */}
      <section className="py-24 bg-[#050505] relative z-10 overflow-hidden border-t border-white/5">
        <div className="absolute top-0 right-0 w-80 h-80 bg-brand-orange/5 rounded-full filter blur-[120px] pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-80 h-80 bg-brand-blue/5 rounded-full filter blur-[120px] pointer-events-none" />

        <div className="max-w-5xl mx-auto px-6 text-center">
          <div className="glass-premium rounded-3xl p-12 md:p-20 relative overflow-hidden border border-white/10 flex flex-col items-center">
            <h2 className="font-display font-black text-3xl md:text-6xl uppercase tracking-tight text-white mb-6 leading-tight">
              Ready to Craft <br className="hidden md:block" />
              Your Next Masterpiece?
            </h2>
            <p className="text-white/60 text-sm md:text-base max-w-xl mb-10 leading-relaxed font-sans">
              Get in touch with us on WhatsApp for custom branding kits, customized photo keychains, bulk event wear, or corporate gifting packages.
            </p>
            <div className="flex flex-col sm:flex-row items-center gap-4">
              <a
                href="https://wa.me/9113263942?text=Hello%20SA%20Printing%20Solutions!%20I%20have%20a%20printing%20request."
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto px-8 py-4 bg-gradient-to-r from-brand-blue to-brand-orange text-white text-xs font-bold uppercase tracking-wider rounded-full shadow-lg hover:scale-105 active:scale-98 transition-all duration-300 flex items-center justify-center gap-2 group"
              >
                <svg className="w-4.5 h-4.5 fill-current text-white shrink-0" viewBox="0 0 24 24">
                  <path d="M12.031 6.172c-3.181 0-5.767 2.586-5.768 5.766-.001 1.298.431 2.5 1.157 3.473l-.756 2.761 2.829-.741a5.727 5.727 0 0 0 2.538.583c3.182 0 5.768-2.586 5.768-5.766.001-3.18-2.586-5.766-5.768-5.766zm3.426 8.21c-.147.415-.852.795-1.176.844-.31.047-.704.093-1.892-.399-1.503-.624-2.457-2.155-2.531-2.254-.075-.099-.597-.796-.597-1.517 0-.722.378-1.077.513-1.225.135-.147.294-.184.393-.184.098 0 .196.001.282.005.093.004.218-.035.341.263.127.307.433 1.054.47 1.129.037.075.061.162.012.261-.049.098-.073.16-.147.247-.074.086-.156.191-.223.258-.074.074-.151.155-.065.303.086.147.382.63.82 1.021.564.503 1.039.658 1.186.732.147.074.233.061.282-.012.049-.074.218-.258.276-.347.058-.089.117-.074.196-.046.079.03.504.238.943.456.44.218.733.328.782.412.049.083.049.48-.098.895z" />
                  <path d="M12.004 0C5.378 0 0 5.378 0 12.004c0 2.115.55 4.1 1.514 5.836L0 24l6.336-1.662c1.737.962 3.722 1.512 5.837 1.512 6.626 0 12.004-5.378 12.004-12.004C23.978 5.378 18.63 0 12.004 0zm.027 22.008c-1.854 0-3.673-.497-5.263-1.439l-.377-.224-3.916 1.027 1.045-3.816-.246-.39a9.932 9.932 0 0 1-1.523-5.228C1.305 5.922 5.932 1.295 12.031 1.295c6.1 0 10.727 4.627 10.727 10.727 0 6.099-4.627 10.726-10.727 10.726z" />
                </svg>
                Chat with Owner
              </a>
              <Link
                href="/contact"
                className="w-full sm:w-auto px-8 py-4 bg-white/5 hover:bg-white/10 border border-white/10 text-white text-xs font-bold uppercase tracking-wider rounded-full transition-all duration-300 flex items-center justify-center"
              >
                Get a Quote
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
