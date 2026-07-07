'use client';

import React, { useEffect, useState } from 'react';
import { 
  Trash2, 
  ImageIcon, 
  X, 
  Sparkles,
  Pencil,
  Save,
  Plus,
  Package
} from 'lucide-react';
import { getGalleryItems, saveGalleryItem, deleteGalleryItem, getProducts, GalleryItem, Product } from '@/lib/db';

export default function GalleryManager() {
  const [items, setItems] = useState<GalleryItem[]>([]);
  const [products, setProducts] = useState<Product[]>([]);

  // Form Fields
  const [selectedProductId, setSelectedProductId] = useState('');
  const [showcaseNote, setShowcaseNote] = useState('');

  // Edit mode
  const [editingItem, setEditingItem] = useState<GalleryItem | null>(null);

  useEffect(() => {
    async function loadData() {
      const g = await getGalleryItems();
      setItems(g);
      const p = await getProducts();
      setProducts(p);
      if (p.length > 0) setSelectedProductId(p[0].id);
    }
    loadData();
  }, []);

  // Build a product lookup map
  const productMap = new Map(products.map((p) => [p.id, p]));

  // Products that are not yet in the gallery (for the dropdown)
  const availableProducts = products.filter(
    (p) => p.visible && !items.some((g) => g.productId === p.id && g.id !== editingItem?.id)
  );

  const resetForm = () => {
    setShowcaseNote('');
    setEditingItem(null);
    if (availableProducts.length > 0) setSelectedProductId(availableProducts[0].id);
  };

  const handleEdit = (item: GalleryItem) => {
    setEditingItem(item);
    setSelectedProductId(item.productId);
    setShowcaseNote(item.showcaseNote || '');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedProductId) return;

    const payload: GalleryItem = {
      id: editingItem ? editingItem.id : `gal-${Date.now()}`,
      productId: selectedProductId,
      showcaseNote: showcaseNote.trim() || undefined,
    };

    const saved = await saveGalleryItem(payload);
    if (saved) {
      const all = await getGalleryItems();
      setItems(all);
      resetForm();
    }
  };

  const handleDelete = async (id: string) => {
    if (confirm('Remove this product from the gallery showcase?')) {
      const ok = await deleteGalleryItem(id);
      if (ok) {
        setItems(items.filter((i) => i.id !== id));
        if (editingItem?.id === id) resetForm();
      }
    }
  };

  return (
    <div className="space-y-10">
      {/* Header */}
      <div className="border-b border-white/5 pb-6">
        <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-brand-orange-light">Creative Asset Library</span>
        <h1 className="font-display font-black text-2xl md:text-4xl text-white uppercase tracking-tight mt-1">
          Gallery Showcase CMS
        </h1>
        <p className="text-white/40 text-xs mt-2">
          Select products to showcase in the public gallery. All data is pulled live from the product — no duplicate images.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
        {/* Add / Edit Form side */}
        <div className="lg:col-span-1 glass-premium rounded-3xl p-6 border border-white/10 space-y-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <Sparkles className="w-5 h-5 text-brand-orange-light animate-pulse" />
              <h3 className="font-display font-bold text-sm uppercase tracking-wider text-white">
                {editingItem ? 'Edit Showcase' : 'Add to Showcase'}
              </h3>
            </div>
            {editingItem && (
              <button
                onClick={resetForm}
                className="liquid-glass rounded-lg px-3 py-1.5 text-[10px] font-bold uppercase tracking-wider text-white flex items-center gap-1"
              >
                <Plus className="w-3 h-3" />
                New
              </button>
            )}
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            {/* Product Selector */}
            <div>
              <label className="block text-[10px] uppercase font-bold text-white/40 tracking-wider mb-2">
                Select Product *
              </label>
              <select
                value={selectedProductId}
                onChange={(e) => setSelectedProductId(e.target.value)}
                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-xs text-white focus:outline-none focus:border-brand-blue-light cursor-pointer"
              >
                {/* When editing, include the current product even if it's already showcased */}
                {editingItem && productMap.get(editingItem.productId) && (
                  <option value={editingItem.productId} className="bg-[#0c0c0e]">
                    {productMap.get(editingItem.productId)!.name} (Current)
                  </option>
                )}
                {availableProducts
                  .filter((p) => !editingItem || p.id !== editingItem.productId)
                  .map((p) => (
                    <option key={p.id} value={p.id} className="bg-[#0c0c0e]">
                      {p.name} — ₹{p.price} ({p.category})
                    </option>
                  ))}
              </select>
            </div>

            {/* Live Product Preview */}
            {selectedProductId && productMap.get(selectedProductId) && (
              <div className="glass rounded-xl p-3 border border-white/5 flex items-center gap-3">
                <div className="w-14 h-14 rounded-lg overflow-hidden bg-white/5 border border-white/5 shrink-0">
                  <img
                    src={productMap.get(selectedProductId)!.images[0]}
                    alt=""
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="overflow-hidden">
                  <h4 className="text-xs font-semibold text-white truncate">
                    {productMap.get(selectedProductId)!.name}
                  </h4>
                  <span className="text-[9px] text-brand-orange-light font-bold">
                    ₹{productMap.get(selectedProductId)!.price}
                  </span>
                  <span className="text-[9px] text-white/30 ml-2">
                    {productMap.get(selectedProductId)!.category}
                  </span>
                </div>
              </div>
            )}

            {/* Optional Showcase Note */}
            <div>
              <label className="block text-[10px] uppercase font-bold text-white/40 tracking-wider mb-2">
                Showcase Note (Optional)
              </label>
              <textarea
                rows={3}
                value={showcaseNote}
                onChange={(e) => setShowcaseNote(e.target.value)}
                placeholder="Custom caption for this gallery card (otherwise product description is used)..."
                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-xs text-white placeholder-white/20 focus:outline-none focus:border-brand-blue-light transition-all resize-none font-sans"
              />
            </div>

            <div className="flex gap-3">
              {editingItem && (
                <button
                  type="button"
                  onClick={resetForm}
                  className="flex-1 py-3.5 liquid-glass text-white rounded-xl text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-1.5"
                >
                  <X className="w-3.5 h-3.5" />
                  Cancel
                </button>
              )}
              <button
                type="submit"
                disabled={!selectedProductId}
                className={`${editingItem ? 'flex-1' : 'w-full'} py-3.5 liquid-glass-brand text-white rounded-xl text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-1.5 shadow-lg disabled:opacity-50`}
              >
                {editingItem ? (
                  <>
                    <Save className="w-3.5 h-3.5" />
                    Update
                  </>
                ) : (
                  <>
                    <Plus className="w-3.5 h-3.5" />
                    Add to Gallery
                  </>
                )}
              </button>
            </div>
          </form>
        </div>

        {/* Gallery Library side */}
        <div className="lg:col-span-2 glass rounded-3xl p-6 border border-white/5">
          <div className="flex items-center space-x-2 mb-6">
            <ImageIcon className="w-5 h-5 text-brand-orange-light" />
            <h3 className="font-display font-bold text-sm uppercase tracking-wider text-white">
              Gallery Library ({items.length} showcased)
            </h3>
          </div>

          {items.length === 0 ? (
            <div className="text-center py-20">
              <ImageIcon className="w-10 h-10 text-white/20 mx-auto mb-3" />
              <p className="text-white/40 text-xs">No products showcased yet. Select a product to add.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {items.map((item) => {
                const product = productMap.get(item.productId);
                if (!product) {
                  // Product was deleted — show orphan indicator
                  return (
                    <div
                      key={item.id}
                      className="glass rounded-2xl p-3 border border-red-500/20 flex gap-4 items-center justify-between bg-red-500/5"
                    >
                      <div className="flex items-center gap-3 overflow-hidden">
                        <div className="w-16 h-16 rounded-xl bg-red-500/10 border border-red-500/20 flex items-center justify-center shrink-0">
                          <Package className="w-6 h-6 text-red-400/50" />
                        </div>
                        <div className="overflow-hidden">
                          <h4 className="font-semibold text-xs text-red-400">Product Deleted</h4>
                          <span className="text-[9px] text-red-400/50">This reference is orphaned</span>
                        </div>
                      </div>
                      <button
                        onClick={() => handleDelete(item.id)}
                        className="w-8 h-8 rounded-lg bg-white/5 border border-red-500/20 hover:border-red-500/40 text-red-400 hover:text-red-300 flex items-center justify-center shrink-0 transition-colors"
                        aria-label="Remove orphan"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  );
                }

                return (
                  <div
                    key={item.id}
                    className={`glass rounded-2xl p-3 border flex gap-4 items-center justify-between transition-all group ${
                      editingItem?.id === item.id 
                        ? 'border-brand-orange/40 bg-brand-orange/5' 
                        : 'border-white/5 hover:border-white/10'
                    }`}
                  >
                    <div className="flex items-center gap-3 overflow-hidden">
                      {/* Image from product — single source of truth */}
                      <div className="w-16 h-16 rounded-xl overflow-hidden bg-white/5 border border-white/5 shrink-0">
                        <img src={product.images[0]} alt="" className="w-full h-full object-cover" />
                      </div>
                      <div className="overflow-hidden">
                        {/* Name from product */}
                        <h4 className="font-semibold text-xs text-white truncate">{product.name}</h4>
                        <span className="inline-block text-[9px] font-bold text-brand-orange-light bg-brand-orange/5 border border-brand-orange/10 px-2 py-0.5 rounded uppercase mt-1">
                          {product.category.replace('-', ' ')}
                        </span>
                        {item.showcaseNote && (
                          <p className="text-[10px] text-white/30 truncate mt-0.5 max-w-[180px]">{item.showcaseNote}</p>
                        )}
                      </div>
                    </div>

                    <div className="flex items-center gap-1.5 shrink-0">
                      <button
                        onClick={() => handleEdit(item)}
                        className="w-8 h-8 rounded-lg bg-white/5 border border-white/10 hover:border-brand-blue-light/40 hover:bg-white/10 text-brand-blue-light flex items-center justify-center transition-colors"
                        aria-label="Edit gallery item"
                      >
                        <Pencil className="w-3.5 h-3.5" />
                      </button>
                      <button
                        onClick={() => handleDelete(item.id)}
                        className="w-8 h-8 rounded-lg bg-white/5 border border-white/10 hover:border-red-500/40 hover:bg-white/10 text-red-400 hover:text-red-300 flex items-center justify-center transition-colors"
                        aria-label="Remove from gallery"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
