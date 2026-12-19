'use client';

import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Star, Trash2, CheckCircle2, User, Plus, X, Save, Sparkles, AlertCircle } from 'lucide-react';
import { getReviews, addReview, approveReview, deleteReview, Review } from '@/lib/db';

export default function ReviewsManager() {
  const [reviews, setReviews] = useState<Review[]>([]);
  const [modalOpen, setModalOpen] = useState(false);

  // Form Fields
  const [name, setName] = useState('');
  const [role, setRole] = useState('');
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState('');
  const [photo, setPhoto] = useState('');

  useEffect(() => {
    async function loadData() {
      const r = await getReviews();
      setReviews(r);
    }
    loadData();
  }, []);

  const handleApprove = async (id: string) => {
    const ok = await approveReview(id);
    if (ok) {
      // Refresh local state
      setReviews(reviews.map((r) => (r.id === id ? { ...r, approved: true } : r)));
    }
  };

  const handleDelete = async (id: string) => {
    if (confirm('Are you sure you want to delete this review?')) {
      const ok = await deleteReview(id);
      if (ok) {
        setReviews(reviews.filter((r) => r.id !== id));
      }
    }
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !comment.trim()) return;

    const payload: Review = {
      id: `rev-${Date.now()}`,
      name,
      role: role.trim() || 'Verified Customer',
      rating,
      comment,
      photo: photo.trim() || undefined,
      approved: true, // manually added by admin is auto-approved
      createdAt: new Date().toISOString(),
    };

    const saved = await addReview(payload);
    if (saved) {
      const all = await getReviews();
      setReviews(all);
      setModalOpen(false);
    }
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between border-b border-white/5 pb-6 gap-4">
        <div>
          <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-brand-orange-light">Customer Feedback audit</span>
          <h1 className="font-display font-black text-2xl md:text-4xl text-white uppercase tracking-tight mt-1">
            Moderate Reviews
          </h1>
        </div>

        <button
          onClick={() => setModalOpen(true)}
          className="px-5 py-3 bg-gradient-to-r from-brand-blue to-brand-orange text-white rounded-xl text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2 shadow-lg transition-transform hover:scale-105"
        >
          <Plus className="w-4 h-4" /> Add Review
        </button>
      </div>

      {/* Lists */}
      {reviews.length === 0 ? (
        <div className="text-center py-16 glass rounded-2xl border border-white/5">
          <Star className="w-10 h-10 text-white/20 mx-auto mb-3" />
          <p className="text-white/40 text-xs">No reviews submitted.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {reviews.map((rev) => (
            <div
              key={rev.id}
              className={`glass rounded-2xl p-6 border transition-all flex flex-col justify-between ${
                rev.approved ? 'border-white/5' : 'border-brand-orange/30 bg-brand-orange/[0.01]'
              }`}
            >
              <div>
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-white/40 shrink-0 overflow-hidden">
                      {rev.photo ? (
                        <img src={rev.photo} alt="" className="w-full h-full object-cover" />
                      ) : (
                        <User className="w-4 h-4" />
                      )}
                    </div>
                    <div>
                      <h4 className="font-bold text-white text-sm">{rev.name}</h4>
                      {rev.role && <p className="text-white/40 text-[10px] uppercase font-semibold mt-0.5">{rev.role}</p>}
                    </div>
                  </div>

                  <div className="flex space-x-0.5">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className={`w-3.5 h-3.5 shrink-0 ${
                          i < rev.rating ? 'fill-brand-orange-light text-brand-orange-light' : 'text-white/10'
                        }`}
                      />
                    ))}
                  </div>
                </div>

                <p className="text-xs text-white/70 leading-relaxed font-sans mt-4 italic">
                  "{rev.comment}"
                </p>
              </div>

              {/* Actions Footer */}
              <div className="border-t border-white/5 pt-4 mt-6 flex items-center justify-between">
                <div>
                  {!rev.approved ? (
                    <span className="inline-flex items-center gap-1 text-brand-orange-light font-bold text-[9px] uppercase tracking-wider bg-brand-orange/10 px-2 py-0.5 rounded">
                      <AlertCircle className="w-3 h-3" /> Pending Audit
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1 text-emerald-400 font-bold text-[9px] uppercase tracking-wider bg-emerald-500/10 px-2 py-0.5 rounded">
                      <CheckCircle2 className="w-3 h-3" /> Live on Site
                    </span>
                  )}
                </div>

                <div className="flex space-x-2">
                  {!rev.approved && (
                    <button
                      onClick={() => handleApprove(rev.id)}
                      className="px-3.5 py-1.5 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 rounded-lg hover:bg-emerald-500/20 font-bold uppercase text-[9px] tracking-wider transition-colors"
                    >
                      Approve
                    </button>
                  )}
                  <button
                    onClick={() => handleDelete(rev.id)}
                    className="px-3.5 py-1.5 bg-white/5 border border-white/10 hover:border-red-500/30 text-red-400 hover:text-red-300 font-bold uppercase text-[9px] tracking-wider transition-colors flex items-center gap-1"
                    aria-label="Delete review"
                  >
                    <Trash2 className="w-3 h-3" /> Delete
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* --- ADD REVIEW MODAL DIALOG --- */}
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
                    Add Client Review
                  </h2>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-[10px] uppercase font-bold text-white/40 tracking-wider mb-2">
                      Customer Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="e.g. Ramesh Patil"
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-xs text-white placeholder-white/20 focus:outline-none focus:border-brand-blue-light transition-all"
                    />
                  </div>

                  <div>
                    <label className="block text-[10px] uppercase font-bold text-white/40 tracking-wider mb-2">
                      Customer Role / Label
                    </label>
                    <input
                      type="text"
                      value={role}
                      onChange={(e) => setRole(e.target.value)}
                      placeholder="e.g. Local Business Owner"
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-xs text-white placeholder-white/20 focus:outline-none focus:border-brand-blue-light transition-all"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-[10px] uppercase font-bold text-white/40 tracking-wider mb-2">
                      Rating (1 to 5 Stars) *
                    </label>
                    <select
                      value={rating}
                      onChange={(e) => setRating(parseInt(e.target.value) || 5)}
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-xs text-white focus:outline-none focus:border-brand-blue-light cursor-pointer"
                    >
                      <option value={5} className="bg-[#0c0c0e]">★★★★★ (5 Stars)</option>
                      <option value={4} className="bg-[#0c0c0e]">★★★★☆ (4 Stars)</option>
                      <option value={3} className="bg-[#0c0c0e]">★★★☆☆ (3 Stars)</option>
                      <option value={2} className="bg-[#0c0c0e]">★★☆☆☆ (2 Stars)</option>
                      <option value={1} className="bg-[#0c0c0e]">★☆☆☆☆ (1 Star)</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-[10px] uppercase font-bold text-white/40 tracking-wider mb-2">
                      Avatar Photo URL (Optional)
                    </label>
                    <input
                      type="text"
                      value={photo}
                      onChange={(e) => setPhoto(e.target.value)}
                      placeholder="https://..."
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-xs text-white placeholder-white/20 focus:outline-none focus:border-brand-blue-light transition-all"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[10px] uppercase font-bold text-white/40 tracking-wider mb-2">
                    Review Message *
                  </label>
                  <textarea
                    required
                    rows={4}
                    value={comment}
                    onChange={(e) => setComment(e.target.value)}
                    placeholder="Write client testimonial message..."
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-xs text-white placeholder-white/20 focus:outline-none focus:border-brand-blue-light transition-all resize-none font-sans"
                  />
                </div>

                {/* Form Actions */}
                <div className="border-t border-white/5 pt-6 flex justify-end space-x-3">
                  <button
                    type="button"
                    onClick={() => setModalOpen(false)}
                    className="px-5 py-3 border border-white/10 hover:border-white/20 text-white rounded-xl text-xs font-bold uppercase tracking-wider hover:bg-white/5 transition-colors"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-5 py-3 bg-gradient-to-r from-brand-blue to-brand-orange text-white rounded-xl text-xs font-bold uppercase tracking-wider flex items-center gap-1.5 shadow-lg transition-transform hover:scale-[1.02] active:scale-[0.98]"
                  >
                    <Save className="w-3.5 h-3.5" />
                    Save Review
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
