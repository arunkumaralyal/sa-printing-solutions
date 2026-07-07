'use client';

import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Edit, Trash2, Tag, X, Save, Sparkles, Calendar, ToggleLeft, ToggleRight } from 'lucide-react';
import { getOffers, saveOffer, deleteOffer, Offer } from '@/lib/db';

function formatDeterministicDate(dateString: string): string {
  const date = new Date(dateString);
  if (isNaN(date.getTime())) return '';
  const yyyy = date.getFullYear();
  const mm = String(date.getMonth() + 1).padStart(2, '0');
  const dd = String(date.getDate()).padStart(2, '0');
  const hh = String(date.getHours()).padStart(2, '0');
  const min = String(date.getMinutes()).padStart(2, '0');
  return `${yyyy}-${mm}-${dd} ${hh}:${min}`;
}

export default function OffersManager() {
  const [offers, setOffers] = useState<Offer[]>([]);
  const [modalOpen, setModalOpen] = useState(false);
  const [editOffer, setEditOffer] = useState<Offer | null>(null);

  // Form Fields
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [code, setCode] = useState('');
  const [discountValue, setDiscountValue] = useState('');
  const [type, setType] = useState<'festival' | 'corporate' | 'coupon'>('festival');
  const [expiryDate, setExpiryDate] = useState('');
  const [bannerText, setBannerText] = useState('');
  const [popupBanner, setPopupBanner] = useState(false);
  const [countdownTimer, setCountdownTimer] = useState(false);
  const [enabled, setEnabled] = useState(true);

  useEffect(() => {
    async function loadData() {
      const o = await getOffers();
      setOffers(o);
    }
    loadData();
  }, []);

  const handleOpenAdd = () => {
    setEditOffer(null);
    setTitle('');
    setDescription('');
    setCode('');
    setDiscountValue('');
    setType('festival');
    setExpiryDate(new Date(Date.now() + 1000 * 60 * 60 * 24 * 7).toISOString().substring(0, 16)); // 7 days from now
    setBannerText('');
    setPopupBanner(false);
    setCountdownTimer(false);
    setEnabled(true);
    setModalOpen(true);
  };

  const handleOpenEdit = (offer: Offer) => {
    setEditOffer(offer);
    setTitle(offer.title);
    setDescription(offer.description);
    setCode(offer.code);
    setDiscountValue(offer.discountValue);
    setType(offer.type);
    
    // Format date string for datetime-local input (YYYY-MM-DDTHH:MM)
    const dateStr = offer.expiryDate 
      ? new Date(offer.expiryDate).toISOString().substring(0, 16)
      : new Date().toISOString().substring(0, 16);
      
    setExpiryDate(dateStr);
    setBannerText(offer.bannerText || '');
    setPopupBanner(offer.popupBanner);
    setCountdownTimer(offer.countdownTimer);
    setEnabled(offer.enabled);
    setModalOpen(true);
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !code.trim() || !discountValue.trim()) return;

    const payload: Offer = {
      id: editOffer ? editOffer.id : `off-${Date.now()}`,
      title,
      description,
      code,
      discountValue,
      type,
      expiryDate: new Date(expiryDate).toISOString(),
      bannerText,
      popupBanner,
      countdownTimer,
      enabled,
    };

    const saved = await saveOffer(payload);
    if (saved) {
      const all = await getOffers();
      setOffers(all);
      setModalOpen(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (confirm('Are you sure you want to delete this offer campaign?')) {
      const ok = await deleteOffer(id);
      if (ok) {
        setOffers(offers.filter((o) => o.id !== id));
      }
    }
  };

  const handleToggleActive = async (offer: Offer) => {
    const updated: Offer = { ...offer, enabled: !offer.enabled };
    const saved = await saveOffer(updated);
    if (saved) {
      setOffers(offers.map((o) => (o.id === offer.id ? updated : o)));
    }
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between border-b border-white/5 pb-6 gap-4">
        <div>
          <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-brand-orange-light">Campaign Console</span>
          <h1 className="font-display font-black text-2xl md:text-4xl text-white uppercase tracking-tight mt-1">
            Manage Campaigns & Coupons
          </h1>
        </div>

        <button
          onClick={handleOpenAdd}
          className="px-5 py-3 bg-gradient-to-r from-brand-blue to-brand-orange text-white rounded-xl text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2 shadow-lg transition-transform hover:scale-105"
        >
          <Plus className="w-4 h-4" /> Create Offer
        </button>
      </div>

      {/* Offers List */}
      {offers.length === 0 ? (
        <div className="text-center py-16 glass rounded-2xl border border-white/5">
          <Tag className="w-10 h-10 text-white/20 mx-auto mb-3" />
          <p className="text-white/40 text-xs">No active offer campaigns.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {offers.map((offer) => (
            <div
              key={offer.id}
              className="glass rounded-2xl p-6 border border-white/5 hover:border-white/10 transition-all flex flex-col justify-between"
            >
              <div>
                <div className="flex items-start justify-between">
                  <div>
                    <span className="text-[9px] font-bold uppercase tracking-widest text-brand-orange-light">
                      {offer.type} Campaign
                    </span>
                    <h3 className="font-display font-bold text-lg text-white mt-1">
                      {offer.title}
                    </h3>
                  </div>

                  <button
                    onClick={() => handleToggleActive(offer)}
                    className="shrink-0 focus:outline-none"
                    aria-label="Toggle offer status"
                  >
                    {offer.enabled ? (
                      <ToggleRight className="w-9 h-9 text-emerald-400" />
                    ) : (
                      <ToggleLeft className="w-9 h-9 text-white/20" />
                    )}
                  </button>
                </div>

                <p className="text-xs text-white/50 leading-relaxed font-sans mt-3">
                  {offer.description}
                </p>

                {/* Banner & Countdown settings summary */}
                <div className="mt-4 p-4 rounded-xl bg-white/[0.01] border border-white/5 space-y-2 text-xs">
                  <div className="flex justify-between">
                    <span className="text-white/40">Coupon Code:</span>
                    <span className="font-mono font-bold text-white tracking-wider">{offer.code}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-white/40">Discount Rate:</span>
                    <span className="font-bold text-brand-orange-light">{offer.discountValue}</span>
                  </div>
                  {offer.expiryDate && (
                    <div className="flex justify-between items-center text-[10px]">
                      <span className="text-white/40 flex items-center gap-1"><Calendar className="w-3.5 h-3.5" /> Expiry:</span>
                      <span className="text-white/60 font-semibold">{formatDeterministicDate(offer.expiryDate)}</span>
                    </div>
                  )}
                </div>

                {offer.bannerText && (
                  <div className="mt-4 text-[10px] font-sans text-brand-blue-light border-l border-brand-blue-light/45 pl-3">
                    Marquee: {offer.bannerText}
                  </div>
                )}
              </div>

              {/* Action buttons */}
              <div className="border-t border-white/5 pt-4 mt-6 flex items-center justify-end space-x-2">
                <button
                  onClick={() => handleOpenEdit(offer)}
                  className="px-3.5 py-1.5 rounded-lg bg-white/5 border border-white/10 hover:border-brand-blue/30 text-white/70 hover:text-white text-[10px] font-bold uppercase tracking-wider flex items-center gap-1 transition-colors"
                >
                  <Edit className="w-3 h-3" /> Edit
                </button>
                <button
                  onClick={() => handleDelete(offer.id)}
                  className="px-3.5 py-1.5 rounded-lg bg-white/5 border border-white/10 hover:border-red-500/30 text-red-400 hover:text-red-300 text-[10px] font-bold uppercase tracking-wider flex items-center gap-1 transition-colors"
                >
                  <Trash2 className="w-3 h-3" /> Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* --- ADD / EDIT OFFER MODAL --- */}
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
                    {editOffer ? 'Edit Offer' : 'Create Offer'}
                  </h2>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-[10px] uppercase font-bold text-white/40 tracking-wider mb-2">
                      Offer Title *
                    </label>
                    <input
                      type="text"
                      required
                      value={title}
                      onChange={(e) => setTitle(e.target.value)}
                      placeholder="e.g. Diwali Mug discount"
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-xs text-white placeholder-white/20 focus:outline-none focus:border-brand-blue-light transition-all"
                    />
                  </div>

                  <div>
                    <label className="block text-[10px] uppercase font-bold text-white/40 tracking-wider mb-2">
                      Coupon Code *
                    </label>
                    <input
                      type="text"
                      required
                      value={code}
                      onChange={(e) => setCode(e.target.value)}
                      placeholder="e.g. DIWALI20"
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-xs text-white placeholder-white/20 focus:outline-none focus:border-brand-blue-light transition-all"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                  <div>
                    <label className="block text-[10px] uppercase font-bold text-white/40 tracking-wider mb-2">
                      Discount Value *
                    </label>
                    <input
                      type="text"
                      required
                      value={discountValue}
                      onChange={(e) => setDiscountValue(e.target.value)}
                      placeholder="e.g. 20% OFF or ₹150 OFF"
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-xs text-white placeholder-white/20 focus:outline-none focus:border-brand-blue-light transition-all"
                    />
                  </div>

                  <div>
                    <label className="block text-[10px] uppercase font-bold text-white/40 tracking-wider mb-2">
                      Campaign Type *
                    </label>
                    <select
                      value={type}
                      onChange={(e) => setType(e.target.value as any)}
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-xs text-white focus:outline-none focus:border-brand-blue-light cursor-pointer"
                    >
                      <option value="festival" className="bg-[#0c0c0e]">Festival Offer</option>
                      <option value="corporate" className="bg-[#0c0c0e]">Corporate Offer</option>
                      <option value="coupon" className="bg-[#0c0c0e]">General Coupon</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-[10px] uppercase font-bold text-white/40 tracking-wider mb-2">
                      Campaign Expiry *
                    </label>
                    <input
                      type="datetime-local"
                      required
                      value={expiryDate}
                      onChange={(e) => setExpiryDate(e.target.value)}
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-[11px] text-white focus:outline-none focus:border-brand-blue-light cursor-pointer"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[10px] uppercase font-bold text-white/40 tracking-wider mb-2">
                    Description
                  </label>
                  <textarea
                    rows={2}
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    placeholder="Provide details on print items and restrictions..."
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-xs text-white placeholder-white/20 focus:outline-none focus:border-brand-blue-light transition-all resize-none font-sans"
                  />
                </div>

                <div>
                  <label className="block text-[10px] uppercase font-bold text-white/40 tracking-wider mb-2">
                    Marquee Header Banner Text (Optional)
                  </label>
                  <input
                    type="text"
                    value={bannerText}
                    onChange={(e) => setBannerText(e.target.value)}
                    placeholder="✨ Special Sale: Use CODE to save! ✨"
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-xs text-white placeholder-white/20 focus:outline-none focus:border-brand-blue-light transition-all"
                  />
                </div>

                {/* Toggles */}
                <div className="border-t border-white/5 pt-6 grid grid-cols-3 gap-4">
                  <label className="flex items-center space-x-2.5 text-xs text-white/70 hover:text-white cursor-pointer select-none">
                    <input
                      type="checkbox"
                      checked={countdownTimer}
                      onChange={(e) => setCountdownTimer(e.target.checked)}
                      className="w-4 h-4 rounded border-white/10 bg-white/5 text-brand-orange-light accent-brand-orange-light cursor-pointer"
                    />
                    <span>Countdown Timer</span>
                  </label>

                  <label className="flex items-center space-x-2.5 text-xs text-white/70 hover:text-white cursor-pointer select-none">
                    <input
                      type="checkbox"
                      checked={popupBanner}
                      onChange={(e) => setPopupBanner(e.target.checked)}
                      className="w-4 h-4 rounded border-white/10 bg-white/5 text-brand-orange-light accent-brand-orange-light cursor-pointer"
                    />
                    <span>Popup Banner</span>
                  </label>

                  <label className="flex items-center space-x-2.5 text-xs text-white/70 hover:text-white cursor-pointer select-none">
                    <input
                      type="checkbox"
                      checked={enabled}
                      onChange={(e) => setEnabled(e.target.checked)}
                      className="w-4 h-4 rounded border-white/10 bg-white/5 text-brand-orange-light accent-brand-orange-light cursor-pointer"
                    />
                    <span>Enabled</span>
                  </label>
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
                    Save Offer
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
