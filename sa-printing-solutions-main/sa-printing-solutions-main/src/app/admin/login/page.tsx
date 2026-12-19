'use client';

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { Printer, Lock, User, AlertCircle, CheckCircle } from 'lucide-react';
import { supabase } from '@/lib/db';

export default function AdminLogin() {
  const router = useRouter();

  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [success, setSuccess] = useState(false);

  // Check if already logged in on mount
  useEffect(() => {
    if (typeof window !== 'undefined') {
      const isLoggedIn = localStorage.getItem('sa_admin_logged_in');
      if (isLoggedIn === 'true') {
        router.push('/admin/dashboard');
      }
    }
  }, [router]);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');
    setLoading(true);

    try {
      // 1. Production Mode: If Supabase Auth is configured, use it
      if (supabase && username.includes('@')) {
        const { data, error } = await supabase.auth.signInWithPassword({
          email: username,
          password: password,
        });

        if (error) throw error;
        if (data?.session) {
          localStorage.setItem('sa_admin_logged_in', 'true');
          setSuccess(true);
          setTimeout(() => router.push('/admin/dashboard'), 1000);
          return;
        }
      }

      // 2. Fallback Mode: Client-side local authentication bypass
      if (username === 'admin' && password === 'saprinting@2026') {
        localStorage.setItem('sa_admin_logged_in', 'true');
        setSuccess(true);
        setTimeout(() => router.push('/admin/dashboard'), 1000);
      } else {
        setErrorMsg('Invalid admin credentials. Use user: admin / pass: saprinting@2026');
      }
    } catch (err: any) {
      setErrorMsg(err.message || 'An error occurred during authentication.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="relative min-h-screen bg-[#020204] flex items-center justify-center overflow-hidden px-6">
      {/* Background glow effects */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-brand-blue/5 rounded-full filter blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-brand-orange/5 rounded-full filter blur-[120px] pointer-events-none" />

      <div className="w-full max-w-md relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="glass-premium rounded-3xl p-8 md:p-12 border border-white/10 shadow-2xl relative overflow-hidden"
        >
          {/* Brand Logo header */}
          <div className="flex flex-col items-center text-center mb-8">
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-brand-blue to-brand-orange p-[1px] flex items-center justify-center mb-4">
              <div className="w-full h-full bg-black rounded-[15px] flex items-center justify-center">
                <Printer className="w-5 h-5 text-white" />
              </div>
            </div>
            <h2 className="font-display font-black text-lg md:text-xl text-white tracking-widest uppercase">
              SA PRINTING SOLUTIONS
            </h2>
            <span className="text-[9px] font-bold uppercase tracking-[0.25em] text-brand-orange-light mt-1">
              Admin Portal Login
            </span>
          </div>

          <form onSubmit={handleLogin} className="space-y-6">
            <div>
              <label htmlFor="user" className="block text-[10px] uppercase font-bold text-white/40 tracking-wider mb-2">
                Admin Username / Email
              </label>
              <div className="relative">
                <User className="w-4 h-4 text-white/35 absolute left-4 top-1/2 transform -translate-y-1/2" />
                <input
                  id="user"
                  type="text"
                  required
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  placeholder="admin or email"
                  className="w-full bg-white/5 border border-white/10 rounded-xl pl-11 pr-4 py-3.5 text-xs text-white placeholder-white/20 focus:outline-none focus:border-brand-blue-light focus:bg-white/[0.08] transition-all"
                />
              </div>
            </div>

            <div>
              <label htmlFor="pass" className="block text-[10px] uppercase font-bold text-white/40 tracking-wider mb-2">
                Secret Access Key
              </label>
              <div className="relative">
                <Lock className="w-4 h-4 text-white/35 absolute left-4 top-1/2 transform -translate-y-1/2" />
                <input
                  id="pass"
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••••••"
                  className="w-full bg-white/5 border border-white/10 rounded-xl pl-11 pr-4 py-3.5 text-xs text-white placeholder-white/20 focus:outline-none focus:border-brand-blue-light focus:bg-white/[0.08] transition-all"
                />
              </div>
            </div>

            <AnimatePresence mode="wait">
              {errorMsg && (
                <motion.div
                  initial={{ opacity: 0, y: -5 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -5 }}
                  className="flex items-center space-x-2 text-red-400 text-xs font-semibold"
                >
                  <AlertCircle className="w-4 h-4 shrink-0" />
                  <span>{errorMsg}</span>
                </motion.div>
              )}

              {success && (
                <motion.div
                  initial={{ opacity: 0, y: -5 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -5 }}
                  className="flex items-center space-x-2 text-emerald-400 text-xs font-semibold bg-emerald-500/10 p-3 rounded-lg border border-emerald-500/20"
                >
                  <CheckCircle className="w-4 h-4 shrink-0" />
                  <span>Access Granted. Redirecting...</span>
                </motion.div>
              )}
            </AnimatePresence>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-4 bg-gradient-to-r from-brand-blue to-brand-orange text-white rounded-xl text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2 shadow-lg transition-transform hover:scale-[1.01] active:scale-[0.99] disabled:opacity-50"
            >
              {loading ? (
                <div className="w-4 h-4 border-2 border-t-transparent border-white rounded-full animate-spin" />
              ) : (
                'Unlock Dashboard'
              )}
            </button>
          </form>

          {/* Credentials info helper badge */}
          <div className="mt-8 text-center text-[10px] text-white/30 font-sans border-t border-white/5 pt-4">
            Default credentials for review: <strong className="text-white/60">admin / saprinting@2026</strong>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
