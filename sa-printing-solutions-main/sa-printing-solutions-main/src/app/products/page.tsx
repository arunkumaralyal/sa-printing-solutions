'use client';

import React, { useState, useEffect, useRef, Suspense, useMemo } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Search, 
  Heart, 
  ArrowUpDown, 
  X, 
  MessageSquare, 
  Maximize2, 
  Share2, 
  Sparkles,
  ShoppingBag,
  ArrowRight,
  Star
} from 'lucide-react';
import { getProducts, getCategories, Product, Category } from '@/lib/db';

function ProductsContent() {
  const searchParams = useSearchParams();
  const router = useRouter();

  // Data States
  const [products, setProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [wishlist, setWishlist] = useState<string[]>([]);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  // Filter States
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [sortBy, setSortBy] = useState('featured'); // 'price-asc', 'price-desc', 'newest', 'featured'

  // Modal Interactive States
  const [activeImageIdx, setActiveImageIdx] = useState(0);
  const [copiedLink, setCopiedLink] = useState(false);
  const zoomContainerRef = useRef<HTMLDivElement>(null);
  const [zoomStyle, setZoomStyle] = useState({ display: 'none', backgroundPosition: '0% 0%' });

  // Read URL query params on mount
  useEffect(() => {
    const cat = searchParams.get('category');
    if (cat) setSelectedCategory(cat);

    const prodId = searchParams.get('id');
    if (prodId) {
      async function loadSingleProduct() {
        const list = await getProducts();
        const found = list.find((p) => p.id === prodId && p.visible);
        if (found) {
          setSelectedProduct(found);
          setActiveImageIdx(0);
        }
      }
      loadSingleProduct();
    }
  }, [searchParams]);

  // Load Initial Data
  useEffect(() => {
    async function loadData() {
      const allProducts = await getProducts();
      setProducts(allProducts.filter(p => p.visible));

      const allCategories = await getCategories();
      setCategories(allCategories);
    }
    loadData();

    // Load wishlist
    if (typeof window !== 'undefined') {
      const stored = localStorage.getItem('sa_wishlist');
      if (stored) {
        setWishlist(JSON.parse(stored));
      }
    }
  }, []);

  // Update URL on select product
  const handleProductClick = (product: Product) => {
    setSelectedProduct(product);
    setActiveImageIdx(0);
    router.push(`/products?id=${product.id}`, { scroll: false });
  };

  const handleCloseModal = () => {
    setSelectedProduct(null);
    router.push('/products', { scroll: false });
  };

  // Wishlist toggle
  const toggleWishlist = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    let updated: string[];
    if (wishlist.includes(id)) {
      updated = wishlist.filter((item) => item !== id);
    } else {
      updated = [...wishlist, id];
    }
    setWishlist(updated);
    localStorage.setItem('sa_wishlist', JSON.stringify(updated));
  };

  // Image Zoom calculation (magnifier)
  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const container = zoomContainerRef.current;
    if (!container || !selectedProduct) return;

    const { left, top, width, height } = container.getBoundingClientRect();
    const x = ((e.clientX - left) / width) * 100;
    const y = ((e.clientY - top) / height) * 100;

    setZoomStyle({
      display: 'block',
      backgroundPosition: `${x}% ${y}%`,
    });
  };

  const handleMouseLeave = () => {
    setZoomStyle({ display: 'none', backgroundPosition: '0% 0%' });
  };

  // Share link
  const copyProductLink = () => {
    if (!selectedProduct) return;
    navigator.clipboard.writeText(`${window.location.origin}/products?id=${selectedProduct.id}`);
    setCopiedLink(true);
    setTimeout(() => setCopiedLink(false), 2000);
  };

  // Generate WhatsApp Order Link
  const getWhatsAppLink = (product: Product) => {
    const baseUrl = 'https://wa.me/9113263942';
    const text = `Hello SA Printing Solutions! I am interested in placing an order for:\n\n*Product Name:* ${product.name}\n*ID:* ${product.id}\n*Category:* ${product.category.toUpperCase()}\n*Offer Price:* ₹${product.price}\n\nPlease confirm product availability and print customization details. Thank you!`;
    return `${baseUrl}?text=${encodeURIComponent(text)}`;
  };

  // Filters logic - memoized to prevent expensive re-computations on render
  const filteredProducts = useMemo(() => {
    return products
      .filter((p) => {
        const matchesSearch = p.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                              p.description.toLowerCase().includes(searchQuery.toLowerCase());
        const matchesCategory = selectedCategory === 'all' || p.category === selectedCategory;
        return matchesSearch && matchesCategory;
      })
      .sort((a, b) => {
        if (sortBy === 'price-asc') return a.price - b.price;
        if (sortBy === 'price-desc') return b.price - a.price;
        if (sortBy === 'newest') return a.newArrival === b.newArrival ? 0 : a.newArrival ? -1 : 1;
        // Default / Featured: Best sellers first
        return a.bestSeller === b.bestSeller ? 0 : a.bestSeller ? -1 : 1;
      });
  }, [products, searchQuery, selectedCategory, sortBy]);

  // Similar Products - memoized to prevent re-calculations
  const similarProducts = useMemo(() => {
    if (!selectedProduct) return [];
    return products.filter((p) => p.category === selectedProduct.category && p.id !== selectedProduct.id).slice(0, 3);
  }, [products, selectedProduct]);

  return (
    <div className="relative pt-32 pb-24 bg-black overflow-hidden min-h-screen">
      {/* Background glow meshes */}
      <div className="absolute top-10 left-1/3 w-96 h-96 bg-brand-blue/5 rounded-full filter blur-[120px] pointer-events-none" />
      <div className="absolute bottom-10 right-1/3 w-96 h-96 bg-brand-orange/5 rounded-full filter blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* Header Title */}
        <div className="text-center mb-12">
          <span className="text-[10px] font-black uppercase tracking-[0.25em] text-brand-orange-light">Luxury Curation</span>
          <h1 className="font-display font-black text-4xl md:text-6xl uppercase tracking-tight text-white mt-2 mb-4">
            Product Catalog
          </h1>
          <p className="text-white/60 text-xs md:text-sm max-w-lg mx-auto">
            Search and filter our premium collections. Each item is customizable to your exact parameters.
          </p>
        </div>

        {/* Filter Controls Row */}
        <div className="glass rounded-2xl p-4 mb-8 flex flex-col md:flex-row items-center justify-between gap-4 border border-white/5">
          {/* Search */}
          <div className="relative w-full md:w-80">
            <Search className="w-4 h-4 absolute left-3.5 top-1/2 transform -translate-y-1/2 text-white/40" />
            <input
              type="text"
              placeholder="Search products..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-white/5 border border-white/10 rounded-xl pl-10 pr-4 py-2.5 text-xs text-white placeholder-white/30 focus:outline-none focus:border-brand-blue-light transition-all"
            />
          </div>

          {/* Categories select (mobile scroll bar) */}
          <div className="flex items-center space-x-2 overflow-x-auto w-full md:w-auto py-1 scrollbar-none shrink-0 justify-start md:justify-end">
            <button
              onClick={() => { setSelectedCategory('all'); router.push('/products', { scroll: false }); }}
              className={`px-4 py-2 rounded-full text-xs font-bold uppercase tracking-wider transition-all duration-300 border ${
                selectedCategory === 'all'
                  ? 'bg-white text-black border-white'
                  : 'bg-white/5 text-white/60 border-white/5 hover:border-white/10 hover:text-white'
              }`}
            >
              All
            </button>
            {categories.map((cat) => (
              <button
                key={cat.slug}
                onClick={() => { setSelectedCategory(cat.slug); router.push('/products', { scroll: false }); }}
                className={`px-4 py-2 rounded-full text-xs font-bold uppercase tracking-wider transition-all duration-300 border shrink-0 ${
                  selectedCategory === cat.slug
                    ? 'bg-white text-black border-white'
                    : 'bg-white/5 text-white/60 border-white/5 hover:border-white/10 hover:text-white'
                }`}
              >
                {cat.name}
              </button>
            ))}
          </div>

          {/* Sort Menu */}
          <div className="relative w-full md:w-auto shrink-0 flex justify-end">
            <div className="flex items-center space-x-2 text-xs text-white/60 bg-white/5 px-4 py-2.5 rounded-xl border border-white/10 w-full md:w-auto justify-between">
              <span className="flex items-center gap-1.5 font-bold uppercase tracking-wider text-[10px]">
                <ArrowUpDown className="w-3.5 h-3.5" /> Sort By
              </span>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="bg-transparent text-white focus:outline-none cursor-pointer text-xs font-semibold"
              >
                <option value="featured" className="bg-[#0c0c0e]">Best Seller</option>
                <option value="price-asc" className="bg-[#0c0c0e]">Price: Low to High</option>
                <option value="price-desc" className="bg-[#0c0c0e]">Price: High to Low</option>
                <option value="newest" className="bg-[#0c0c0e]">New Arrivals</option>
              </select>
            </div>
          </div>
        </div>

        {/* Wishlist Header Badge */}
        {wishlist.length > 0 && (
          <div className="mb-6 flex justify-end">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-brand-orange/10 border border-brand-orange/20 rounded-full text-[10px] text-brand-orange-light font-bold uppercase tracking-widest">
              <Heart className="w-3 h-3 fill-current" /> {wishlist.length} Saved in Wishlist
            </span>
          </div>
        )}

        {/* Products Grid */}
        {filteredProducts.length === 0 ? (
          <div className="text-center py-20 glass rounded-3xl border border-white/5">
            <ShoppingBag className="w-12 h-12 text-white/20 mx-auto mb-4" />
            <p className="text-white/60 text-sm font-semibold">No products found matching your filters.</p>
            <button
              onClick={() => { setSearchQuery(''); setSelectedCategory('all'); }}
              className="mt-4 text-xs text-brand-orange-light font-bold uppercase tracking-wider hover:text-white transition-colors"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {filteredProducts.map((product) => {
              const isWishlisted = wishlist.includes(product.id);
              return (
                <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => handleProductClick(product)}
                key={product.id}
                data-cursor="view"
                className="group relative flex flex-col rounded-2xl overflow-hidden glass border border-white/5 hover:border-white/15 hover:shadow-2xl transition-all duration-300 cursor-pointer accelerate-gpu"
              >
                {/* Image wrapper */}
                <div className="relative aspect-square overflow-hidden bg-white/[0.01] border-b border-white/5 accelerate-gpu">
                    {/* Floating labels */}
                    <div className="absolute top-4 left-4 z-10 flex flex-col gap-1.5">
                      {product.bestSeller && (
                        <span className="bg-brand-orange text-white text-[9px] uppercase tracking-widest font-black px-2 py-0.5 rounded shadow">
                          Bestseller
                        </span>
                      )}
                      {product.newArrival && (
                        <span className="bg-brand-blue text-white text-[9px] uppercase tracking-widest font-black px-2 py-0.5 rounded shadow">
                          New
                        </span>
                      )}
                    </div>

                    {/* Wishlist toggle */}
                    <button
                      onClick={(e) => toggleWishlist(product.id, e)}
                      className="absolute top-4 right-4 z-10 w-8 h-8 rounded-full bg-black/60 backdrop-blur-sm hover:bg-black/80 flex items-center justify-center text-white/70 hover:text-white transition-colors border border-white/5"
                      aria-label="Save to Wishlist"
                    >
                      <Heart
                        className={`w-4 h-4 transition-colors ${
                          isWishlisted ? 'fill-brand-orange-light text-brand-orange-light' : 'text-white/70'
                        }`}
                      />
                    </button>

                    <img
                      src={product.images[0]}
                      alt={product.name}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                      loading="lazy"
                      decoding="async"
                    />

                    {/* Quick View Button overlay */}
                    <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                      <span className="px-5 py-2.5 bg-white text-black text-xs font-bold uppercase tracking-wider rounded-full hover:scale-105 active:scale-95 transition-all">
                        View Product
                      </span>
                    </div>
                  </div>

                  {/* Card Details */}
                  <div className="p-5 flex flex-col justify-between flex-grow">
                    <div>
                      <span className="text-[9px] font-bold uppercase tracking-widest text-white/40">
                        {product.category.replace('-', ' ')}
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
                        <span className="text-[9px] font-bold text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded">
                          {product.discount}% OFF
                        </span>
                      )}
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        )}
      </div>

      {/* --- PRODUCT DETAILS MODAL DIALOG --- */}
      <AnimatePresence>
        {selectedProduct && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 overflow-y-auto bg-black/85 backdrop-blur-md flex items-center justify-center p-4 md:p-6"
            onClick={handleCloseModal}
          >
            {/* Modal Body Container */}
            <motion.div
              initial={{ scale: 0.95, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 20 }}
              transition={{ type: 'spring', damping: 25, stiffness: 300 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-5xl glass rounded-3xl overflow-hidden border border-white/10 bg-[#07070a]/95 shadow-2xl relative"
            >
              {/* Close Button */}
              <button
                onClick={handleCloseModal}
                className="absolute top-6 right-6 z-20 w-10 h-10 rounded-full bg-black/60 border border-white/10 hover:border-white/30 text-white flex items-center justify-center hover:bg-white/5 transition-all"
                aria-label="Close details"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="grid grid-cols-1 lg:grid-cols-2">
                {/* Images Column */}
                <div className="p-8 border-b lg:border-b-0 lg:border-r border-white/5 flex flex-col justify-between">
                  <div className="relative">
                    {/* Zoomable main image frame */}
                    <div 
                      ref={zoomContainerRef}
                      onMouseMove={handleMouseMove}
                      onMouseLeave={handleMouseLeave}
                      className="aspect-square rounded-2xl overflow-hidden bg-white/[0.01] border border-white/5 cursor-zoom-in relative"
                    >
                      <img
                        src={selectedProduct.images[activeImageIdx]}
                        alt={selectedProduct.name}
                        className="w-full h-full object-cover"
                        decoding="async"
                      />
                      {/* Zoom glass portal */}
                      <div 
                        className="absolute inset-0 pointer-events-none border border-white/10 rounded-2xl"
                        style={{
                          ...zoomStyle,
                          backgroundImage: `url(${selectedProduct.images[activeImageIdx]})`,
                          backgroundRepeat: 'no-repeat',
                          backgroundSize: '200%',
                        }}
                      />
                    </div>
                  </div>

                  {/* Thumbnail Carousel Row */}
                  {selectedProduct.images.length > 1 && (
                    <div className="flex items-center space-x-3 mt-4 overflow-x-auto py-1 scrollbar-none">
                      {selectedProduct.images.map((img, idx) => (
                        <button
                          key={idx}
                          onClick={() => setActiveImageIdx(idx)}
                          className={`w-16 h-16 rounded-xl overflow-hidden border transition-all shrink-0 ${
                            activeImageIdx === idx ? 'border-brand-orange' : 'border-white/10 hover:border-white/20'
                          }`}
                        >
                          <img src={img} alt="" className="w-full h-full object-cover" decoding="async" />
                        </button>
                      ))}
                    </div>
                  )}
                </div>

                {/* Details Column */}
                <div className="p-8 md:p-12 flex flex-col justify-between">
                  <div>
                    {/* Top tags */}
                    <div className="flex items-center gap-2 mb-4">
                      <span className="text-[10px] font-bold uppercase tracking-widest text-brand-orange-light">
                        {selectedProduct.category.replace('-', ' ')}
                      </span>
                      {selectedProduct.stock <= 5 && (
                        <span className="text-[9px] font-bold text-red-400 bg-red-500/10 px-2 py-0.5 rounded">
                          Only {selectedProduct.stock} left in stock
                        </span>
                      )}
                    </div>

                    <h2 className="font-display font-black text-2xl md:text-3xl text-white tracking-tight uppercase mb-4 leading-tight">
                      {selectedProduct.name}
                    </h2>

                    {/* Ratings */}
                    <div className="flex items-center space-x-1.5 mb-6">
                      <div className="flex space-x-0.5">
                        {[...Array(5)].map((_, i) => (
                          <Star key={i} className="w-3.5 h-3.5 fill-brand-orange-light text-brand-orange-light shrink-0" />
                        ))}
                      </div>
                      <span className="text-white/40 text-xs font-semibold">(5.0 Rating)</span>
                    </div>

                    {/* Price tags */}
                    <div className="flex items-baseline space-x-4 mb-6">
                      <span className="font-display font-black text-3xl text-white">₹{selectedProduct.price}</span>
                      {selectedProduct.originalPrice > selectedProduct.price && (
                        <span className="text-sm text-white/40 line-through">₹{selectedProduct.originalPrice}</span>
                      )}
                      {selectedProduct.discount > 0 && (
                        <span className="text-xs font-bold text-emerald-400 bg-emerald-500/10 px-2.5 py-0.5 rounded-lg">
                          {selectedProduct.discount}% OFF Coupon Active
                        </span>
                      )}
                    </div>

                    {/* Description */}
                    <p className="text-white/70 text-xs md:text-sm leading-relaxed mb-8 font-sans">
                      {selectedProduct.description}
                    </p>

                    {/* Quality notes badge */}
                    <div className="glass rounded-xl p-4 border border-white/5 space-y-2 mb-8">
                      <div className="flex items-center gap-2 text-xs font-semibold text-white/90">
                        <Sparkles className="w-3.5 h-3.5 text-brand-orange-light" /> Customization Available
                      </div>
                      <p className="text-white/50 text-[10px]">
                        Submit your photos, names, or corporate branding designs. Prints are done in ultra high-definition and shipped secure.
                      </p>
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="border-t border-white/5 pt-6 space-y-4">
                    <div className="flex flex-col sm:flex-row gap-3">
                      {/* WhatsApp order CTA */}
                      <a
                        href={getWhatsAppLink(selectedProduct)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex-grow py-4 liquid-glass-brand text-white rounded-xl text-center text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2 shadow-lg"
                      >
                        <svg className="w-4 h-4 fill-current text-white shrink-0" viewBox="0 0 24 24">
                          <path d="M12.031 6.172c-3.181 0-5.767 2.586-5.768 5.766-.001 1.298.431 2.5 1.157 3.473l-.756 2.761 2.829-.741a5.727 5.727 0 0 0 2.538.583c3.182 0 5.768-2.586 5.768-5.766.001-3.18-2.586-5.766-5.768-5.766zm3.426 8.21c-.147.415-.852.795-1.176.844-.31.047-.704.093-1.892-.399-1.503-.624-2.457-2.155-2.531-2.254-.075-.099-.597-.796-.597-1.517 0-.722.378-1.077.513-1.225.135-.147.294-.184.393-.184.098 0 .196.001.282.005.093.004.218-.035.341.263.127.307.433 1.054.47 1.129.037.075.061.162.012.261-.049.098-.073.16-.147.247-.074.086-.156.191-.223.258-.074.074-.151.155-.065.303.086.147.382.63.82 1.021.564.503 1.039.658 1.186.732.147.074.233.061.282-.012.049-.074.218-.258.276-.347.058-.089.117-.074.196-.046.079.03.504.238.943.456.44.218.733.328.782.412.049.083.049.48-.098.895z" />
                          <path d="M12.004 0C5.378 0 0 5.378 0 12.004c0 2.115.55 4.1 1.514 5.836L0 24l6.336-1.662c1.737.962 3.722 1.512 5.837 1.512 6.626 0 12.004-5.378 12.004-12.004C23.978 5.378 18.63 0 12.004 0zm.027 22.008c-1.854 0-3.673-.497-5.263-1.439l-.377-.224-3.916 1.027 1.045-3.816-.246-.39a9.932 9.932 0 0 1-1.523-5.228C1.305 5.922 5.932 1.295 12.031 1.295c6.1 0 10.727 4.627 10.727 10.727 0 6.099-4.627 10.726-10.727 10.726z" />
                        </svg>
                        Order via WhatsApp
                      </a>

                      {/* Bookmark toggle */}
                      <button
                        onClick={(e) => toggleWishlist(selectedProduct.id, e)}
                        className="py-4 px-6 liquid-glass text-white rounded-xl flex items-center justify-center text-xs font-bold uppercase tracking-wider shrink-0"
                      >
                        <Heart
                          className={`w-4 h-4 mr-2 ${
                            wishlist.includes(selectedProduct.id) ? 'fill-brand-orange text-brand-orange' : 'text-white'
                          }`}
                        />
                        {wishlist.includes(selectedProduct.id) ? 'Saved' : 'Wishlist'}
                      </button>
                    </div>

                    {/* Utilities share/link buttons */}
                    <div className="flex items-center justify-between text-xs text-white/40 font-semibold px-1">
                      <span>Standard Processing: 2-3 Days</span>
                      <div className="flex items-center space-x-4">
                        <button onClick={copyProductLink} className="hover:text-white flex items-center gap-1.5 transition-colors">
                          <Share2 className="w-3.5 h-3.5" />
                          {copiedLink ? 'Copied URL!' : 'Share Link'}
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Similar / Related Products Row */}
              {similarProducts.length > 0 && (
                <div className="p-8 border-t border-white/5 bg-white/[0.005]">
                  <h4 className="text-white font-display font-bold text-sm uppercase tracking-wider mb-6">
                    You Might Also Like
                  </h4>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                    {similarProducts.map((simProd) => (
                      <div
                        key={simProd.id}
                        onClick={() => handleProductClick(simProd)}
                        className="glass border border-white/5 hover:border-white/15 rounded-xl p-3 flex items-center gap-4 cursor-pointer group"
                      >
                        <div className="w-14 h-14 rounded-lg overflow-hidden bg-white/5 shrink-0 accelerate-gpu">
                          <img src={simProd.images[0]} alt="" className="w-full h-full object-cover transition-transform group-hover:scale-105" loading="lazy" decoding="async" />
                        </div>
                        <div className="overflow-hidden">
                          <h5 className="text-xs text-white font-semibold truncate group-hover:text-brand-orange-light transition-colors">
                            {simProd.name}
                          </h5>
                          <span className="text-[10px] text-brand-orange-light font-bold mt-0.5 block">₹{simProd.price}</span>
                        </div>
                        <ArrowRight className="w-4 h-4 ml-auto text-white/20 group-hover:text-brand-orange transition-transform group-hover:translate-x-1 shrink-0" />
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

// Wrapper for search params client-side fallback inside Next.js 15 Suspense boundaries
export default function Products() {
  return (
    <Suspense fallback={
      <div className="min-h-screen bg-black flex items-center justify-center">
        <div className="animate-spin rounded-full h-8 w-8 border-t-2 border-brand-orange" />
      </div>
    }>
      <ProductsContent />
    </Suspense>
  );
}
