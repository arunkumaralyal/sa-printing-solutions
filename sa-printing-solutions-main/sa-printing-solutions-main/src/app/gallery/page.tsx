'use client';

import React, { useState, useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Maximize2, X, ChevronLeft, ChevronRight, Sparkles, Image as ImageIcon } from 'lucide-react';
import { getResolvedGalleryItems, getCategories, ResolvedGalleryItem, Category } from '@/lib/db';

export default function Gallery() {
  const [items, setItems] = useState<ResolvedGalleryItem[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);

  useEffect(() => {
    async function loadData() {
      const resolvedItems = await getResolvedGalleryItems();
      setItems(resolvedItems);

      const categoryData = await getCategories();
      setCategories(categoryData);
    }
    loadData();
  }, []);

  const filteredItems = useMemo(() => {
    return selectedCategory === 'all' 
      ? items 
      : items.filter((item) => item.product.category === selectedCategory);
  }, [items, selectedCategory]);

  const openLightbox = (id: string) => {
    const idx = filteredItems.findIndex((item) => item.id === id);
    if (idx !== -1) {
      setLightboxIdx(idx);
    }
  };

  const closeLightbox = () => {
    setLightboxIdx(null);
  };

  const nextSlide = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (lightboxIdx !== null) {
      setLightboxIdx((lightboxIdx + 1) % filteredItems.length);
    }
  };

  const prevSlide = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (lightboxIdx !== null) {
      setLightboxIdx((lightboxIdx - 1 + filteredItems.length) % filteredItems.length);
    }
  };

  return (
    <div className="relative pt-32 pb-24 bg-black min-h-screen overflow-hidden">
      {/* Background elements */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-brand-blue/5 rounded-full filter blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-brand-orange/5 rounded-full filter blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* Header */}
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center space-x-2 px-3 py-1 bg-white/5 border border-white/10 rounded-full mb-4"
          >
            <Sparkles className="w-3.5 h-3.5 text-brand-orange-light animate-pulse" />
            <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-white/80">SA Showcases</span>
          </motion.div>
          
          <h1 className="font-display font-black text-4xl md:text-6xl uppercase tracking-tight text-white mb-4">
            Inspiration Gallery
          </h1>
          <p className="text-white/60 text-xs md:text-sm max-w-lg mx-auto">
            Take a look at custom designs we printed recently. Hover over items to see print details, or expand to view fullscreen.
          </p>
        </div>

        {/* Filter Pills */}
        <div className="flex items-center justify-center space-x-2 overflow-x-auto pb-8 scrollbar-none">
          <button
            onClick={() => setSelectedCategory('all')}
            className={`px-5 py-2 rounded-full text-xs font-bold uppercase tracking-wider transition-all duration-300 border shrink-0 ${
              selectedCategory === 'all'
                ? 'bg-white text-black border-white'
                : 'bg-white/5 text-white/60 border-white/5 hover:border-white/10 hover:text-white'
            }`}
          >
            Show All
          </button>
          {categories.map((cat) => (
            <button
              key={cat.slug}
              onClick={() => setSelectedCategory(cat.slug)}
              className={`px-5 py-2 rounded-full text-xs font-bold uppercase tracking-wider transition-all duration-300 border shrink-0 ${
                selectedCategory === cat.slug
                  ? 'bg-white text-black border-white'
                  : 'bg-white/5 text-white/60 border-white/5 hover:border-white/10 hover:text-white'
              }`}
            >
              {cat.name}
            </button>
          ))}
        </div>

        {/* Masonry Columns Layout */}
        {filteredItems.length === 0 ? (
          <div className="text-center py-24 glass rounded-3xl border border-white/5 max-w-2xl mx-auto">
            <ImageIcon className="w-12 h-12 text-white/20 mx-auto mb-4 animate-bounce" />
            <p className="text-white/60 text-sm">No items in the gallery yet for this category.</p>
          </div>
        ) : (
          <motion.div 
            className="columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6"
          >
            {filteredItems.map((item) => (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.4 }}
                onClick={() => openLightbox(item.id)}
                key={item.id}
                data-cursor="view"
                className="break-inside-avoid relative rounded-2xl overflow-hidden glass border border-white/5 group cursor-pointer hover:border-white/15 hover:shadow-2xl transition-all duration-300 accelerate-gpu"
              >
                {/* Image — directly from product (single source of truth) */}
                <img
                  src={item.product.images[0]}
                  alt={item.product.name}
                  className="w-full h-auto object-cover transition-transform duration-750 group-hover:scale-105"
                  loading="lazy"
                  decoding="async"
                />

                {/* Overlays */}
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                
                {/* Hover Details overlay — data from product */}
                <div className="absolute inset-0 p-6 flex flex-col justify-end opacity-0 group-hover:opacity-100 translate-y-4 group-hover:translate-y-0 transition-all duration-300">
                  <span className="text-[9px] font-bold uppercase tracking-widest text-brand-orange-light">
                    {item.product.category.replace('-', ' ')}
                  </span>
                  <h3 className="font-display font-semibold text-sm text-white mt-1">
                    {item.product.name}
                  </h3>
                  <p className="text-white/60 text-xs mt-1.5 line-clamp-2 leading-relaxed">
                    {item.showcaseNote || item.product.description}
                  </p>
                  <div className="mt-4 flex items-center justify-between text-white/40 text-[10px] font-bold uppercase tracking-wider">
                    <span>₹{item.product.price}</span>
                    <Maximize2 className="w-3.5 h-3.5" />
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        )}
      </div>

      {/* --- LIGHTBOX FULLSCREEN SLIDESHOW OVERLAY --- */}
      <AnimatePresence>
        {lightboxIdx !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeLightbox}
            className="fixed inset-0 z-50 bg-black/95 backdrop-blur-md flex flex-col items-center justify-center p-4"
          >
            {/* Top Info Bar — data from product */}
            <div className="absolute top-6 left-6 right-6 flex items-center justify-between z-30 select-none">
              <div className="flex flex-col text-left">
                <span className="text-[10px] font-bold uppercase tracking-widest text-brand-orange-light">
                  {filteredItems[lightboxIdx].product.category.replace('-', ' ')}
                </span>
                <span className="text-white font-semibold text-sm mt-1">{filteredItems[lightboxIdx].product.name}</span>
              </div>
              
              {/* Close Widget */}
              <button
                onClick={closeLightbox}
                className="w-10 h-10 rounded-full bg-white/5 border border-white/10 hover:border-white/20 text-white flex items-center justify-center hover:bg-white/10 transition-all"
                aria-label="Close fullscreen"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Slider container */}
            <div className="relative w-full max-w-4xl max-h-[70vh] aspect-[4/3] flex items-center justify-center z-10">
              {/* Image Frame — from product */}
              <motion.img
                key={lightboxIdx}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.3 }}
                src={filteredItems[lightboxIdx].product.images[0]}
                alt=""
                className="max-w-full max-h-full object-contain rounded-xl border border-white/5 shadow-2xl"
                onClick={(e) => e.stopPropagation()}
              />

              {/* Prev Arrow */}
              <button
                onClick={prevSlide}
                className="absolute left-4 w-12 h-12 rounded-full bg-black/60 border border-white/10 hover:border-white/20 text-white flex items-center justify-center hover:bg-black/90 transition-all z-20"
                aria-label="Previous Slide"
              >
                <ChevronLeft className="w-6 h-6" />
              </button>

              {/* Next Arrow */}
              <button
                onClick={nextSlide}
                className="absolute right-4 w-12 h-12 rounded-full bg-black/60 border border-white/10 hover:border-white/20 text-white flex items-center justify-center hover:bg-black/90 transition-all z-20"
                aria-label="Next Slide"
              >
                <ChevronRight className="w-6 h-6" />
              </button>
            </div>

            {/* Bottom description bar — from product or showcase note */}
            <div className="absolute bottom-8 left-6 right-6 text-center select-none z-20">
              <p className="text-white/60 text-xs md:text-sm max-w-xl mx-auto mb-4 font-sans">
                {filteredItems[lightboxIdx].showcaseNote || filteredItems[lightboxIdx].product.description}
              </p>
              <span className="text-[10px] font-mono text-white/30 tracking-widest font-bold">
                {lightboxIdx + 1} / {filteredItems.length}
              </span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
