'use client';

import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Plus, 
  Edit, 
  Trash2, 
  Eye, 
  EyeOff, 
  Search, 
  ShoppingBag, 
  ArrowLeft,
  X,
  Sparkles,
  Save
} from 'lucide-react';
import { getProducts, getCategories, saveProduct, deleteProduct, Product, Category } from '@/lib/db';

export default function ProductsManager() {
  // Data list states
  const [products, setProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  
  // Filter states
  const [searchQuery, setSearchQuery] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('all');

  // Modal form states
  const [modalOpen, setModalOpen] = useState(false);
  const [editProduct, setEditProduct] = useState<Product | null>(null);

  // Form Field States
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [category, setCategory] = useState('');
  const [originalPrice, setOriginalPrice] = useState(0);
  const [discount, setDiscount] = useState(0);
  const [price, setPrice] = useState(0); // auto-calculated final price
  const [imageUrl, setImageUrl] = useState('');
  const [imageUrl2, setImageUrl2] = useState('');
  const [stock, setStock] = useState(10);
  const [featured, setFeatured] = useState(false);
  const [bestSeller, setBestSeller] = useState(false);
  const [newArrival, setNewArrival] = useState(false);
  const [visible, setVisible] = useState(true);

  // Load Data on mount
  useEffect(() => {
    async function loadData() {
      const p = await getProducts();
      setProducts(p);
      const c = await getCategories();
      setCategories(c);
    }
    loadData();
  }, []);

  // Sync / Calculate final price based on original price and discount percentage
  useEffect(() => {
    const finalPrice = Math.round(originalPrice * (1 - discount / 100));
    setPrice(isNaN(finalPrice) ? 0 : Math.max(0, finalPrice));
  }, [originalPrice, discount]);

  const handleOpenAdd = () => {
    setEditProduct(null);
    setName('');
    setDescription('');
    setCategory(categories[0]?.slug || 't-shirts');
    setOriginalPrice(0);
    setDiscount(0);
    setPrice(0);
    setImageUrl('');
    setImageUrl2('');
    setStock(100);
    setFeatured(false);
    setBestSeller(false);
    setNewArrival(true);
    setVisible(true);
    setModalOpen(true);
  };

  const handleOpenEdit = (product: Product) => {
    setEditProduct(product);
    setName(product.name);
    setDescription(product.description);
    setCategory(product.category);
    setOriginalPrice(product.originalPrice);
    setDiscount(product.discount);
    setPrice(product.price);
    setImageUrl(product.images[0] || '');
    setImageUrl2(product.images[1] || '');
    setStock(product.stock);
    setFeatured(product.featured);
    setBestSeller(product.bestSeller);
    setNewArrival(product.newArrival);
    setVisible(product.visible);
    setModalOpen(true);
  };

  const handleImage1Upload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (file.size > 2 * 1024 * 1024) {
      alert("Image is too large. Please select an image smaller than 2MB.");
      return;
    }

    const reader = new FileReader();
    reader.onload = (event) => {
      if (event.target?.result) {
        setImageUrl(event.target.result as string);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleImage2Upload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (file.size > 2 * 1024 * 1024) {
      alert("Image is too large. Please select an image smaller than 2MB.");
      return;
    }

    const reader = new FileReader();
    reader.onload = (event) => {
      if (event.target?.result) {
        setImageUrl2(event.target.result as string);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;

    // Compile images array
    const images: string[] = [];
    if (imageUrl.trim()) images.push(imageUrl.trim());
    if (imageUrl2.trim()) images.push(imageUrl2.trim());
    if (images.length === 0) {
      images.push('https://images.unsplash.com/photo-1521572267360-ee0c2909d518?w=800&auto=format&fit=crop&q=80'); // fallback default
    }

    const payload: Product = {
      id: editProduct ? editProduct.id : `prod-${Date.now()}`,
      name,
      description,
      category,
      price,
      originalPrice,
      discount,
      images,
      stock,
      featured,
      bestSeller,
      newArrival,
      visible,
    };

    const saved = await saveProduct(payload);
    if (saved) {
      const all = await getProducts();
      setProducts(all);
      setModalOpen(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (confirm('Are you sure you want to delete this product?')) {
      const ok = await deleteProduct(id);
      if (ok) {
        setProducts(products.filter((p) => p.id !== id));
      }
    }
  };

  const handleToggleVisibility = async (product: Product) => {
    const updated: Product = { ...product, visible: !product.visible };
    const saved = await saveProduct(updated);
    if (saved) {
      setProducts(products.map((p) => (p.id === product.id ? updated : p)));
    }
  };

  const filtered = products.filter((p) => {
    const matchesSearch = p.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          p.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = categoryFilter === 'all' || p.category === categoryFilter;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between border-b border-white/5 pb-6 gap-4">
        <div>
          <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-brand-orange-light">Product Administration</span>
          <h1 className="font-display font-black text-2xl md:text-4xl text-white uppercase tracking-tight mt-1">
            Manage Products
          </h1>
        </div>

        <button
          onClick={handleOpenAdd}
          data-cursor="add"
          className="px-5 py-3 bg-gradient-to-r from-brand-blue to-brand-orange text-white rounded-xl text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2 shadow-lg transition-transform hover:scale-105"
        >
          <Plus className="w-4 h-4" /> Add Product
        </button>
      </div>

      {/* Filter Row */}
      <div className="glass rounded-xl p-4 flex flex-col md:flex-row items-center gap-4 border border-white/5">
        <div className="relative w-full md:w-80">
          <Search className="w-4 h-4 absolute left-3.5 top-1/2 transform -translate-y-1/2 text-white/40" />
          <input
            type="text"
            placeholder="Search products by name..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-white/5 border border-white/10 rounded-xl pl-10 pr-4 py-2.5 text-xs text-white placeholder-white/30 focus:outline-none focus:border-brand-blue-light transition-all"
          />
        </div>

        <div className="flex items-center space-x-2 w-full md:w-auto overflow-x-auto py-1 scrollbar-none">
          <button
            onClick={() => setCategoryFilter('all')}
            className={`px-4 py-2 rounded-lg text-xs font-bold uppercase tracking-wider transition-colors ${
              categoryFilter === 'all' ? 'bg-white text-black font-extrabold' : 'bg-white/5 text-white/60 hover:text-white'
            }`}
          >
            All Categories
          </button>
          {categories.map((cat) => (
            <button
              key={cat.slug}
              onClick={() => setCategoryFilter(cat.slug)}
              className={`px-4 py-2 rounded-lg text-xs font-bold uppercase tracking-wider transition-colors shrink-0 ${
                categoryFilter === cat.slug ? 'bg-white text-black font-extrabold' : 'bg-white/5 text-white/60 hover:text-white'
              }`}
            >
              {cat.name}
            </button>
          ))}
        </div>
      </div>

      {/* Products list table */}
      <div className="glass rounded-2xl border border-white/5 overflow-hidden">
        {filtered.length === 0 ? (
          <div className="text-center py-16">
            <ShoppingBag className="w-10 h-10 text-white/20 mx-auto mb-3" />
            <p className="text-white/40 text-xs">No products found matching filters.</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-xs text-left border-collapse">
              <thead>
                <tr className="border-b border-white/5 text-white/45 bg-white/[0.01]">
                  <th className="p-4 font-semibold uppercase tracking-wider w-16">Image</th>
                  <th className="p-4 font-semibold uppercase tracking-wider">Product Name</th>
                  <th className="p-4 font-semibold uppercase tracking-wider">Category</th>
                  <th className="p-4 font-semibold uppercase tracking-wider">Price (Final)</th>
                  <th className="p-4 font-semibold uppercase tracking-wider text-center">Stock</th>
                  <th className="p-4 font-semibold uppercase tracking-wider text-center">Status</th>
                  <th className="p-4 text-right font-semibold uppercase tracking-wider">Actions</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((p) => (
                  <tr key={p.id} className="border-b border-white/5 hover:bg-white/[0.01] transition-colors">
                    <td className="p-4">
                      <div className="w-12 h-12 rounded-lg overflow-hidden bg-white/5 border border-white/5">
                        <img src={p.images[0]} alt="" className="w-full h-full object-cover" />
                      </div>
                    </td>
                    <td className="p-4">
                      <div className="flex flex-col">
                        <span className="font-bold text-white text-sm">{p.name}</span>
                        <div className="flex items-center gap-1.5 mt-1">
                          {p.bestSeller && <span className="bg-brand-orange/10 text-brand-orange-light text-[9px] font-bold px-1.5 py-0.5 rounded">Best Seller</span>}
                          {p.newArrival && <span className="bg-brand-blue/10 text-brand-blue-light text-[9px] font-bold px-1.5 py-0.5 rounded">New</span>}
                        </div>
                      </div>
                    </td>
                    <td className="p-4 text-white/60 capitalize">{p.category.replace('-', ' ')}</td>
                    <td className="p-4">
                      <div className="flex items-baseline gap-1.5">
                        <span className="font-bold text-white">₹{p.price}</span>
                        {p.originalPrice > p.price && (
                          <span className="text-white/40 line-through text-[10px]">₹{p.originalPrice}</span>
                        )}
                      </div>
                    </td>
                    <td className="p-4 text-center font-semibold text-white/60">{p.stock} units</td>
                    <td className="p-4 text-center">
                      <button
                        onClick={() => handleToggleVisibility(p)}
                        className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border text-[10px] font-bold uppercase tracking-wider transition-colors ${
                          p.visible
                            ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/25 hover:bg-emerald-500/20'
                            : 'bg-white/5 text-white/40 border-white/10 hover:bg-white/10'
                        }`}
                      >
                        {p.visible ? <Eye className="w-3.5 h-3.5" /> : <EyeOff className="w-3.5 h-3.5" />}
                        {p.visible ? 'Visible' : 'Hidden'}
                      </button>
                    </td>
                    <td className="p-4 text-right space-x-2 shrink-0">
                      <button
                        onClick={() => handleOpenEdit(p)}
                        className="w-8 h-8 rounded-lg bg-white/5 border border-white/10 hover:border-brand-blue/40 hover:bg-white/10 text-white/70 hover:text-white flex items-center justify-center inline-flex transition-colors"
                        aria-label="Edit product"
                      >
                        <Edit className="w-3.5 h-3.5" />
                      </button>
                      <button
                        onClick={() => handleDelete(p.id)}
                        className="w-8 h-8 rounded-lg bg-white/5 border border-white/10 hover:border-red-500/40 hover:bg-white/10 text-red-400 hover:text-red-300 flex items-center justify-center inline-flex transition-colors"
                        aria-label="Delete product"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* --- ADD / EDIT PRODUCT DIALOG MODAL --- */}
      <AnimatePresence>
        {modalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 overflow-y-auto bg-black/80 backdrop-blur-md flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ scale: 0.95, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 20 }}
              className="w-full max-w-2xl glass rounded-3xl overflow-hidden border border-white/10 bg-[#07070a]/95 shadow-2xl relative"
            >
              {/* Close button */}
              <button
                onClick={() => setModalOpen(false)}
                className="absolute top-6 right-6 z-20 w-8 h-8 rounded-full bg-white/5 border border-white/10 text-white flex items-center justify-center hover:bg-white/10 transition-all"
              >
                <X className="w-4.5 h-4.5" />
              </button>

              <form onSubmit={handleSave} className="p-8 space-y-6">
                <div className="flex items-center space-x-2">
                  <Sparkles className="w-5 h-5 text-brand-orange-light animate-pulse" />
                  <h2 className="font-display font-black text-xl text-white uppercase tracking-wider">
                    {editProduct ? 'Edit Print Product' : 'Add New Print Product'}
                  </h2>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-[10px] uppercase font-bold text-white/40 tracking-wider mb-2">
                      Product Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="e.g. Magic Mug"
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-xs text-white placeholder-white/20 focus:outline-none focus:border-brand-blue-light transition-all"
                    />
                  </div>

                  <div>
                    <label className="block text-[10px] uppercase font-bold text-white/40 tracking-wider mb-2">
                      Product Category *
                    </label>
                    <select
                      value={category}
                      onChange={(e) => setCategory(e.target.value)}
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-xs text-white focus:outline-none focus:border-brand-blue-light transition-all cursor-pointer"
                    >
                      {categories.map((c) => (
                        <option key={c.id} value={c.slug} className="bg-[#0c0c0e]">
                          {c.name}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-[10px] uppercase font-bold text-white/40 tracking-wider mb-2">
                    Description *
                  </label>
                  <textarea
                    required
                    rows={3}
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    placeholder="Provide details on materials, sizes, print types etc."
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-xs text-white placeholder-white/20 focus:outline-none focus:border-brand-blue-light transition-all resize-none"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-4 gap-6">
                  <div>
                    <label className="block text-[10px] uppercase font-bold text-white/40 tracking-wider mb-2">
                      Original Price (₹) *
                    </label>
                    <input
                      type="number"
                      required
                      min={0}
                      value={originalPrice}
                      onChange={(e) => setOriginalPrice(parseFloat(e.target.value) || 0)}
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-xs text-white placeholder-white/20 focus:outline-none focus:border-brand-blue-light transition-all"
                    />
                  </div>

                  <div>
                    <label className="block text-[10px] uppercase font-bold text-white/40 tracking-wider mb-2">
                      Discount % *
                    </label>
                    <input
                      type="number"
                      required
                      min={0}
                      max={100}
                      value={discount}
                      onChange={(e) => setDiscount(parseFloat(e.target.value) || 0)}
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-xs text-white placeholder-white/20 focus:outline-none focus:border-brand-blue-light transition-all"
                    />
                  </div>

                  <div>
                    <label className="block text-[10px] uppercase font-bold text-white/40 tracking-wider mb-2">
                      Final Price (Auto)
                    </label>
                    <input
                      type="number"
                      disabled
                      value={price}
                      className="w-full bg-white/5 border border-white/5 rounded-xl px-4 py-3 text-xs text-white/45 font-bold focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-[10px] uppercase font-bold text-white/40 tracking-wider mb-2">
                      Stock Level
                    </label>
                    <input
                      type="number"
                      required
                      min={0}
                      value={stock}
                      onChange={(e) => setStock(parseInt(e.target.value) || 0)}
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-xs text-white placeholder-white/20 focus:outline-none focus:border-brand-blue-light transition-all"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-[10px] uppercase font-bold text-white/40 tracking-wider mb-2">
                      Product Image 1 (Primary)
                    </label>
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 rounded-xl bg-white/5 border border-white/10 overflow-hidden flex items-center justify-center shrink-0">
                        {imageUrl ? (
                          <img src={imageUrl} alt="Preview" className="w-full h-full object-cover" />
                        ) : (
                          <ShoppingBag className="w-5 h-5 text-white/25" />
                        )}
                      </div>
                      <div className="flex-grow">
                        <input
                          id="product-image-file-1"
                          type="file"
                          accept="image/*"
                          onChange={handleImage1Upload}
                          className="hidden"
                        />
                        <label
                          htmlFor="product-image-file-1"
                          className="px-3.5 py-2 bg-white/5 hover:bg-white/10 border border-white/10 rounded-xl text-[10px] font-bold uppercase tracking-wider text-white inline-block cursor-pointer transition-colors"
                        >
                          Choose File
                        </label>
                      </div>
                    </div>
                  </div>
                  <div>
                    <label className="block text-[10px] uppercase font-bold text-white/40 tracking-wider mb-2">
                      Product Image 2 (Alternate)
                    </label>
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 rounded-xl bg-white/5 border border-white/10 overflow-hidden flex items-center justify-center shrink-0">
                        {imageUrl2 ? (
                          <img src={imageUrl2} alt="Preview" className="w-full h-full object-cover" />
                        ) : (
                          <ShoppingBag className="w-5 h-5 text-white/25" />
                        )}
                      </div>
                      <div className="flex-grow">
                        <input
                          id="product-image-file-2"
                          type="file"
                          accept="image/*"
                          onChange={handleImage2Upload}
                          className="hidden"
                        />
                        <label
                          htmlFor="product-image-file-2"
                          className="px-3.5 py-2 bg-white/5 hover:bg-white/10 border border-white/10 rounded-xl text-[10px] font-bold uppercase tracking-wider text-white inline-block cursor-pointer transition-colors"
                        >
                          Choose File
                        </label>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Badges and toggles */}
                <div className="border-t border-white/5 pt-6 grid grid-cols-2 sm:grid-cols-4 gap-4">
                  <div className="flex items-center space-x-3 text-xs text-white/70 select-none">
                    <button
                      type="button"
                      onClick={() => setFeatured(!featured)}
                      className={`w-9 h-5.5 rounded-full p-0.5 transition-colors duration-300 focus:outline-none relative border shrink-0 ${
                        featured 
                          ? 'bg-gradient-to-r from-brand-blue/30 to-brand-orange/30 border-brand-orange/40' 
                          : 'bg-white/5 border-white/10'
                      }`}
                    >
                      <span
                        className={`block w-4.5 h-4.5 rounded-full shadow transform transition-transform duration-300 ${
                          featured ? 'translate-x-3.5 bg-brand-orange-light' : 'translate-x-0 bg-white/40'
                        }`}
                      />
                    </button>
                    <span onClick={() => setFeatured(!featured)} className="cursor-pointer hover:text-white transition-colors">Featured</span>
                  </div>

                  <div className="flex items-center space-x-3 text-xs text-white/70 select-none">
                    <button
                      type="button"
                      onClick={() => setBestSeller(!bestSeller)}
                      className={`w-9 h-5.5 rounded-full p-0.5 transition-colors duration-300 focus:outline-none relative border shrink-0 ${
                        bestSeller 
                          ? 'bg-gradient-to-r from-brand-blue/30 to-brand-orange/30 border-brand-orange/40' 
                          : 'bg-white/5 border-white/10'
                      }`}
                    >
                      <span
                        className={`block w-4.5 h-4.5 rounded-full shadow transform transition-transform duration-300 ${
                          bestSeller ? 'translate-x-3.5 bg-brand-orange-light' : 'translate-x-0 bg-white/40'
                        }`}
                      />
                    </button>
                    <span onClick={() => setBestSeller(!bestSeller)} className="cursor-pointer hover:text-white transition-colors">Best Seller</span>
                  </div>

                  <div className="flex items-center space-x-3 text-xs text-white/70 select-none">
                    <button
                      type="button"
                      onClick={() => setNewArrival(!newArrival)}
                      className={`w-9 h-5.5 rounded-full p-0.5 transition-colors duration-300 focus:outline-none relative border shrink-0 ${
                        newArrival 
                          ? 'bg-gradient-to-r from-brand-blue/30 to-brand-orange/30 border-brand-orange/40' 
                          : 'bg-white/5 border-white/10'
                      }`}
                    >
                      <span
                        className={`block w-4.5 h-4.5 rounded-full shadow transform transition-transform duration-300 ${
                          newArrival ? 'translate-x-3.5 bg-brand-orange-light' : 'translate-x-0 bg-white/40'
                        }`}
                      />
                    </button>
                    <span onClick={() => setNewArrival(!newArrival)} className="cursor-pointer hover:text-white transition-colors">New Arrival</span>
                  </div>

                  <div className="flex items-center space-x-3 text-xs text-white/70 select-none">
                    <button
                      type="button"
                      onClick={() => setVisible(!visible)}
                      className={`w-9 h-5.5 rounded-full p-0.5 transition-colors duration-300 focus:outline-none relative border shrink-0 ${
                        visible 
                          ? 'bg-gradient-to-r from-brand-blue/30 to-brand-orange/30 border-brand-orange/40' 
                          : 'bg-white/5 border-white/10'
                      }`}
                    >
                      <span
                        className={`block w-4.5 h-4.5 rounded-full shadow transform transition-transform duration-300 ${
                          visible ? 'translate-x-3.5 bg-brand-orange-light' : 'translate-x-0 bg-white/40'
                        }`}
                      />
                    </button>
                    <span onClick={() => setVisible(!visible)} className="cursor-pointer hover:text-white transition-colors">Visible</span>
                  </div>
                </div>

                {/* Form Actions */}
                <div className="border-t border-white/5 pt-6 flex justify-end space-x-3">
                  <button
                    type="button"
                    onClick={() => setModalOpen(false)}
                    className="px-5 py-3 liquid-glass text-white rounded-xl text-xs font-bold uppercase tracking-wider"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-5 py-3 liquid-glass-brand text-white rounded-xl text-xs font-bold uppercase tracking-wider flex items-center gap-1.5 shadow-lg"
                  >
                    <Save className="w-3.5 h-3.5" />
                    Save Product
                  </button>
                </div>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
