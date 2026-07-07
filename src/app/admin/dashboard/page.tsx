'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { 
  ShoppingBag, 
  FolderKanban, 
  Tag, 
  Star, 
  TrendingUp, 
  ThumbsUp, 
  MessageSquare,
  ArrowRight,
  Sparkles,
  Printer
} from 'lucide-react';
import { 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer 
} from 'recharts';
import { 
  getProducts, 
  getCategories, 
  getOffers, 
  getReviews, 
  Product, 
  Category, 
  Offer, 
  Review, 
  approveReview, 
  deleteReview 
} from '@/lib/db';

// Mock chart data representing sales / inquiries over the last 7 days
const inquiryData = [
  { name: 'Mon', inquiries: 24, orders: 12 },
  { name: 'Tue', inquiries: 30, orders: 18 },
  { name: 'Wed', inquiries: 45, orders: 25 },
  { name: 'Thu', inquiries: 38, orders: 20 },
  { name: 'Fri', inquiries: 55, orders: 32 },
  { name: 'Sat', inquiries: 72, orders: 45 },
  { name: 'Sun', inquiries: 60, orders: 38 },
];

export default function DashboardOverview() {
  const [products, setProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [offers, setOffers] = useState<Offer[]>([]);
  const [reviews, setReviews] = useState<Review[]>([]);
  const [pendingReviews, setPendingReviews] = useState<Review[]>([]);
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
    async function loadData() {
      const p = await getProducts();
      setProducts(p);

      const c = await getCategories();
      setCategories(c);

      const o = await getOffers();
      setOffers(o);

      const r = await getReviews();
      setReviews(r);
      setPendingReviews(r.filter((rev) => !rev.approved));
    }
    loadData();
  }, []);

  const handleApprove = async (id: string) => {
    const ok = await approveReview(id);
    if (ok) {
      setPendingReviews(pendingReviews.filter((r) => r.id !== id));
      // Reload reviews list
      const r = await getReviews();
      setReviews(r);
    }
  };

  const handleDelete = async (id: string) => {
    const ok = await deleteReview(id);
    if (ok) {
      setPendingReviews(pendingReviews.filter((r) => r.id !== id));
      // Reload reviews
      const r = await getReviews();
      setReviews(r);
    }
  };

  return (
    <div className="space-y-10">
      {/* 1. Header Row */}
      <div className="flex items-center justify-between border-b border-white/5 pb-6">
        <div>
          <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-brand-orange-light">Operational Center</span>
          <h1 className="font-display font-black text-2xl md:text-4xl text-white uppercase tracking-tight mt-1">
            Studio Overview
          </h1>
        </div>
        <div className="hidden sm:flex items-center space-x-2 text-xs font-semibold px-4 py-2 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 rounded-xl">
          <div className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
          <span>Supabase Synced</span>
        </div>
      </div>

      {/* 2. Stats Boxes Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
        {/* Products */}
        <Link 
          href="/admin/dashboard/products"
          className="glass rounded-2xl p-6 border border-white/5 hover:border-brand-blue/30 transition-all flex flex-col justify-between h-36 group relative overflow-hidden"
        >
          <div className="absolute top-0 right-0 w-24 h-24 bg-brand-blue/5 rounded-full filter blur-xl group-hover:bg-brand-blue/10 transition-colors" />
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-bold uppercase tracking-widest text-white/50">Total Products</span>
            <ShoppingBag className="w-5 h-5 text-brand-blue-light" />
          </div>
          <span className="font-display font-black text-3xl text-white">{products.length}</span>
        </Link>

        {/* Categories */}
        <Link 
          href="/admin/dashboard/categories"
          className="glass rounded-2xl p-6 border border-white/5 hover:border-brand-orange/30 transition-all flex flex-col justify-between h-36 group relative overflow-hidden"
        >
          <div className="absolute top-0 right-0 w-24 h-24 bg-brand-orange/5 rounded-full filter blur-xl group-hover:bg-brand-orange/10 transition-colors" />
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-bold uppercase tracking-widest text-white/50">Categories</span>
            <FolderKanban className="w-5 h-5 text-brand-orange-light" />
          </div>
          <span className="font-display font-black text-3xl text-white">{categories.length}</span>
        </Link>

        {/* Offers */}
        <Link 
          href="/admin/dashboard/offers"
          className="glass rounded-2xl p-6 border border-white/5 hover:border-brand-blue/30 transition-all flex flex-col justify-between h-36 group relative overflow-hidden"
        >
          <div className="absolute top-0 right-0 w-24 h-24 bg-brand-blue/5 rounded-full filter blur-xl group-hover:bg-brand-blue/10 transition-colors" />
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-bold uppercase tracking-widest text-white/50">Promo Offers</span>
            <Tag className="w-5 h-5 text-brand-blue-light" />
          </div>
          <span className="font-display font-black text-3xl text-white">{offers.length}</span>
        </Link>

        {/* Reviews pending */}
        <Link 
          href="/admin/dashboard/reviews"
          className="glass rounded-2xl p-6 border border-white/5 hover:border-brand-orange/30 transition-all flex flex-col justify-between h-36 group relative overflow-hidden"
        >
          <div className="absolute top-0 right-0 w-24 h-24 bg-brand-orange/5 rounded-full filter blur-xl group-hover:bg-brand-orange/10 transition-colors" />
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-bold uppercase tracking-widest text-white/50">Pending Reviews</span>
            <Star className="w-5 h-5 text-brand-orange-light" />
          </div>
          <div className="flex items-center justify-between">
            <span className="font-display font-black text-3xl text-white">{pendingReviews.length}</span>
            {pendingReviews.length > 0 && (
              <span className="text-[9px] font-bold text-brand-orange-light bg-brand-orange/10 px-2 py-0.5 rounded animate-pulse">
                ACTION REQUIRED
              </span>
            )}
          </div>
        </Link>
      </div>

      {/* 3. Recharts Analytics Chart & Performance Indicators */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Recharts Chart panel */}
        <div className="lg:col-span-2 glass rounded-3xl p-6 border border-white/5 flex flex-col justify-between min-h-[350px]">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center space-x-2">
              <TrendingUp className="w-5 h-5 text-brand-orange-light" />
              <h3 className="font-display font-bold text-sm uppercase tracking-wider text-white">
                Customer Inquiries & Orders (Weekly Trend)
              </h3>
            </div>
            <span className="text-[10px] text-white/40 font-bold uppercase tracking-widest font-mono">Last 7 Days</span>
          </div>

          <div className="w-full h-64">
            {isMounted ? (
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={inquiryData} margin={{ top: 10, right: 10, left: -25, bottom: 0 }}>
                  <defs>
                    <linearGradient id="colorInquiries" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#0056b3" stopOpacity={0.3}/>
                      <stop offset="95%" stopColor="#0056b3" stopOpacity={0}/>
                    </linearGradient>
                    <linearGradient id="colorOrders" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#ff5e00" stopOpacity={0.2}/>
                      <stop offset="95%" stopColor="#ff5e00" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.03)" />
                  <XAxis dataKey="name" stroke="rgba(255,255,255,0.3)" fontSize={10} />
                  <YAxis stroke="rgba(255,255,255,0.3)" fontSize={10} />
                  <Tooltip 
                    contentStyle={{ 
                      backgroundColor: '#0c0c0e', 
                      borderColor: 'rgba(255,255,255,0.08)',
                      borderRadius: '12px',
                      fontSize: '11px',
                      color: '#ffffff'
                    }} 
                  />
                  <Area type="monotone" dataKey="inquiries" stroke="#0056b3" strokeWidth={2} fillOpacity={1} fill="url(#colorInquiries)" name="Inquiries" />
                  <Area type="monotone" dataKey="orders" stroke="#ff5e00" strokeWidth={2} fillOpacity={1} fill="url(#colorOrders)" name="Orders Placed" />
                </AreaChart>
              </ResponsiveContainer>
            ) : (
              <div className="w-full h-full flex items-center justify-center text-white/20 text-xs font-semibold uppercase tracking-wider bg-white/[0.01] rounded-2xl border border-white/5">
                Loading Charts...
              </div>
            )}
          </div>
        </div>

        {/* Studio Performance Audit card */}
        <div className="glass rounded-3xl p-6 border border-white/5 flex flex-col justify-between h-full min-h-[350px]">
          <div className="flex items-center space-x-2 mb-6">
            <Sparkles className="w-5 h-5 text-brand-blue-light" />
            <h3 className="font-display font-bold text-sm uppercase tracking-wider text-white">
              Print Metrics
            </h3>
          </div>

          <div className="space-y-5 flex-grow justify-center flex flex-col">
            <div className="flex justify-between items-center text-xs">
              <span className="text-white/50">DTF Wash Test Pass Rate</span>
              <span className="font-bold text-white">100%</span>
            </div>
            <div className="w-full bg-white/5 h-1.5 rounded-full overflow-hidden">
              <div className="bg-brand-blue h-full w-[100%]" />
            </div>

            <div className="flex justify-between items-center text-xs">
              <span className="text-white/50">Mug Sublimation Alignment</span>
              <span className="font-bold text-white">98.4%</span>
            </div>
            <div className="w-full bg-white/5 h-1.5 rounded-full overflow-hidden">
              <div className="bg-brand-orange h-full w-[98.4%]" />
            </div>

            <div className="flex justify-between items-center text-xs">
              <span className="text-white/50">WhatsApp Order Conversion</span>
              <span className="font-bold text-white">62.8%</span>
            </div>
            <div className="w-full bg-white/5 h-1.5 rounded-full overflow-hidden">
              <div className="bg-brand-blue h-full w-[62.8%]" />
            </div>
          </div>

          <div className="border-t border-white/5 pt-6 mt-6">
            <Link
              href="/admin/dashboard/settings"
              className="w-full flex items-center justify-between text-xs text-white/55 hover:text-white transition-colors uppercase tracking-wider font-bold"
            >
              Configure SEO settings
              <ArrowRight className="w-4 h-4 text-brand-orange-light" />
            </Link>
          </div>
        </div>
      </div>

      {/* 4. Action Queue: Reviews Pending Moderation */}
      <div className="glass rounded-3xl p-6 border border-white/5">
        <div className="flex items-center space-x-2 mb-6">
          <MessageSquare className="w-5 h-5 text-brand-orange-light" />
          <h3 className="font-display font-bold text-sm uppercase tracking-wider text-white">
            Reviews Pending Moderation Queue
          </h3>
        </div>

        {pendingReviews.length === 0 ? (
          <div className="text-center py-10">
            <ThumbsUp className="w-8 h-8 text-white/20 mx-auto mb-3" />
            <p className="text-white/40 text-xs">All submitted customer reviews have been audited and resolved.</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-xs text-left border-collapse">
              <thead>
                <tr className="border-b border-white/5 text-white/45">
                  <th className="py-3 font-semibold uppercase tracking-wider">Customer</th>
                  <th className="py-3 font-semibold uppercase tracking-wider">Rating</th>
                  <th className="py-3 font-semibold uppercase tracking-wider">Comments</th>
                  <th className="py-3 text-right font-semibold uppercase tracking-wider">Actions</th>
                </tr>
              </thead>
              <tbody>
                {pendingReviews.map((rev) => (
                  <tr key={rev.id} className="border-b border-white/5 hover:bg-white/[0.01] transition-colors">
                    <td className="py-4 font-bold text-white">{rev.name}</td>
                    <td className="py-4 text-brand-orange-light font-bold">★ {rev.rating}</td>
                    <td className="py-4 text-white/60 max-w-sm truncate">{rev.comment}</td>
                    <td className="py-4 text-right space-x-2 shrink-0">
                      <button
                        onClick={() => handleApprove(rev.id)}
                        className="px-3.5 py-1.5 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 rounded-lg hover:bg-emerald-500/20 font-bold uppercase text-[9px] tracking-wider transition-colors"
                      >
                        Approve
                      </button>
                      <button
                        onClick={() => handleDelete(rev.id)}
                        className="px-3.5 py-1.5 bg-red-500/10 text-red-400 border border-red-500/20 rounded-lg hover:bg-red-500/20 font-bold uppercase text-[9px] tracking-wider transition-colors"
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
