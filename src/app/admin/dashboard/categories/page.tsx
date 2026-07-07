'use client';

import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Edit, Trash2, FolderKanban, X, Save, Sparkles, ImageIcon } from 'lucide-react';
import { getCategories, saveCategory, deleteCategory, getProducts, Category, Product } from '@/lib/db';

export default function CategoriesManager() {
  const [categories, setCategories] = useState<Category[]>([]);
  const [products, setProducts] = useState<Product[]>([]);
  const [modalOpen, setModalOpen] = useState(false);
  const [editCategory, setEditCategory] = useState<Category | null>(null);

  // Form Fields (no image — derived from products)
  const [name, setName] = useState('');
  const [slug, setSlug] = useState('');
  const [description, setDescription] = useState('');

  useEffect(() => {
    async function loadData() {
      const c = await getCategories();
      setCategories(c);
      const p = await getProducts();
      setProducts(p);
    }
    loadData();
  }, []);

  // Derive category cover image from first visible product in that category
  const getCategoryImage = (categorySlug: string): string => {
    const product = products.find((p) => p.category === categorySlug && p.visible && p.images.length > 0);
    return product?.images[0] || '';
  };

  // Count products per category
  const getProductCount = (categorySlug: string): number => {
    return products.filter((p) => p.category === categorySlug && p.visible).length;
  };

  // Sync Slug automatically when typing Name (if creating new)
  const handleNameChange = (val: string) => {
    setName(val);
    if (!editCategory) {
      setSlug(val.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)+/g, ''));
    }
  };

  const handleOpenAdd = () => {
    setEditCategory(null);
    setName('');
    setSlug('');
    setDescription('');
    setModalOpen(true);
  };

  const handleOpenEdit = (cat: Category) => {
    setEditCategory(cat);
    setName(cat.name);
    setSlug(cat.slug);
    setDescription(cat.description);
    setModalOpen(true);
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !slug.trim()) return;

    const payload: Category = {
      id: editCategory ? editCategory.id : `cat-${Date.now()}`,
      name,
      slug,
      description,
    };

    const saved = await saveCategory(payload);
    if (saved) {
      const all = await getCategories();
      setCategories(all);
      setModalOpen(false);
    }
  };

  const handleDelete = async (id: string, name: string) => {
    if (confirm(`Are you sure you want to delete the category "${name}"? This might impact existing products.`)) {
      const ok = await deleteCategory(id);
      if (ok) {
        setCategories(categories.filter((c) => c.id !== id));
      }
    }
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between border-b border-white/5 pb-6 gap-4">
        <div>
          <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-brand-orange-light">CMS taxonomy</span>
          <h1 className="font-display font-black text-2xl md:text-4xl text-white uppercase tracking-tight mt-1">
            Manage Categories
          </h1>
          <p className="text-white/40 text-xs mt-2">
            Category images are auto-derived from products. Edit a product image to update the category cover.
          </p>
        </div>

        <button
          onClick={handleOpenAdd}
          className="px-5 py-3 liquid-glass-brand text-white rounded-xl text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2 shadow-lg"
        >
          <Plus className="w-4 h-4" /> Add Category
        </button>
      </div>

      {/* Categories Grid list */}
      {categories.length === 0 ? (
        <div className="text-center py-16 glass rounded-2xl border border-white/5">
          <FolderKanban className="w-10 h-10 text-white/20 mx-auto mb-3" />
          <p className="text-white/40 text-xs">No categories found.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {categories.map((cat) => {
            const coverImage = getCategoryImage(cat.slug);
            const productCount = getProductCount(cat.slug);

            return (
              <div
                key={cat.id}
                className="group glass rounded-2xl border border-white/5 hover:border-white/15 overflow-hidden flex flex-col justify-between transition-all duration-300"
              >
                <div>
                  {/* Banner image — derived from products (single source of truth) */}
                  <div className="relative h-40 bg-white/[0.01] overflow-hidden border-b border-white/5">
                    {coverImage ? (
                      <img src={coverImage} alt={cat.name} className="w-full h-full object-cover transition-transform duration-750 group-hover:scale-105" />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center">
                        <ImageIcon className="w-10 h-10 text-white/10" />
                      </div>
                    )}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent" />
                    <span className="absolute bottom-4 left-4 font-display font-black text-lg text-white uppercase tracking-wide">
                      {cat.name}
                    </span>
                    <span className="absolute top-4 right-4 text-[9px] font-bold text-white/70 bg-black/40 px-2 py-0.5 rounded-full">
                      {productCount} product{productCount !== 1 ? 's' : ''}
                    </span>
                  </div>

                  <div className="p-5 text-xs text-white/60 leading-relaxed font-sans">
                    <p className="line-clamp-3 mb-4">{cat.description}</p>
                    <div className="flex items-center space-x-2 text-[10px] font-bold text-brand-orange-light bg-brand-orange/5 border border-brand-orange/10 px-2.5 py-1 rounded-md w-max uppercase tracking-wider select-none">
                      slug: {cat.slug}
                    </div>
                  </div>
                </div>

                <div className="p-5 pt-0 border-t border-white/5 mt-4 flex items-center justify-end space-x-2">
                  <button
                    onClick={() => handleOpenEdit(cat)}
                    className="px-3.5 py-1.5 rounded-lg bg-white/5 border border-white/10 hover:border-brand-blue/30 text-white/70 hover:text-white text-[10px] font-bold uppercase tracking-wider flex items-center gap-1 transition-colors"
                  >
                    <Edit className="w-3.5 h-3.5" /> Edit
                  </button>
                  <button
                    onClick={() => handleDelete(cat.id, cat.name)}
                    className="px-3.5 py-1.5 rounded-lg bg-white/5 border border-white/10 hover:border-red-500/30 text-red-400 hover:text-red-300 text-[10px] font-bold uppercase tracking-wider flex items-center gap-1 transition-colors"
                  >
                    <Trash2 className="w-3.5 h-3.5" /> Delete
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* --- ADD / EDIT CATEGORY MODAL DIALOG (no image field) --- */}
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
              className="w-full max-w-xl glass rounded-3xl overflow-hidden border border-white/10 bg-[#07070a]/95 shadow-2xl relative"
            >
              {/* Close Button */}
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
                    {editCategory ? 'Edit Category Details' : 'Create New Category'}
                  </h2>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-[10px] uppercase font-bold text-white/40 tracking-wider mb-2">
                      Category Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => handleNameChange(e.target.value)}
                      placeholder="e.g. Photo Mugs"
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-xs text-white placeholder-white/20 focus:outline-none focus:border-brand-blue-light transition-all"
                    />
                  </div>

                  <div>
                    <label className="block text-[10px] uppercase font-bold text-white/40 tracking-wider mb-2">
                      Taxonomy Slug *
                    </label>
                    <input
                      type="text"
                      required
                      value={slug}
                      onChange={(e) => setSlug(e.target.value)}
                      placeholder="e.g. photo-mugs"
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-xs text-white placeholder-white/20 focus:outline-none focus:border-brand-blue-light transition-all"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[10px] uppercase font-bold text-white/40 tracking-wider mb-2">
                    Description *
                  </label>
                  <textarea
                    required
                    rows={4}
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    placeholder="Provide details on print mediums and customization parameters for this category..."
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-xs text-white placeholder-white/20 focus:outline-none focus:border-brand-blue-light transition-all resize-none"
                  />
                </div>

                {/* Info note about images */}
                <div className="glass rounded-xl p-3 border border-white/5 text-[10px] text-white/40 flex items-center gap-2">
                  <ImageIcon className="w-4 h-4 text-brand-orange-light shrink-0" />
                  <span>Cover image is automatically derived from the first product in this category. Update the product image to change it.</span>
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
                    Save Category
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
