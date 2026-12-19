'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { getSettings, BusinessSettings } from '@/lib/db';
import { 
  Phone, 
  Mail, 
  MapPin, 
  Clock, 
  Instagram, 
  MessageSquare, 
  Send, 
  CheckCircle2, 
  Sparkles,
  AlertCircle
} from 'lucide-react';
import { initialSettings } from '@/lib/seedData';

export default function Contact() {
  const [settings, setSettings] = useState<BusinessSettings>(initialSettings);

  useEffect(() => {
    async function loadSettings() {
      const s = await getSettings();
      if (s) {
        setSettings(s);
      }
    }
    loadSettings();
  }, []);

  // Form state
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [message, setMessage] = useState('');
  
  // Feedback states
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    // Client-side validations
    if (!name.trim()) {
      setErrorMsg('Please enter your name.');
      return;
    }
    if (!phone.trim()) {
      setErrorMsg('Please enter your phone number.');
      return;
    }
    if (phone.replace(/\D/g, '').length < 10) {
      setErrorMsg('Please enter a valid 10-digit phone number.');
      return;
    }
    if (!message.trim()) {
      setErrorMsg('Please enter your design or printing query.');
      return;
    }

    setLoading(true);

    // Simulate API call
    setTimeout(() => {
      setLoading(false);
      setSuccess(true);
      setName('');
      setEmail('');
      setPhone('');
      setMessage('');
      
      // Auto close success alert after 5s
      setTimeout(() => setSuccess(false), 5000);
    }, 1500);
  };

  return (
    <div className="relative pt-32 pb-24 bg-black overflow-hidden min-h-screen">
      {/* Background glow mesh */}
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
            <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-white/80">Support Desk</span>
          </motion.div>
          
          <h1 className="font-display font-black text-4xl md:text-6xl uppercase tracking-tight text-white mb-4">
            Connect With Us
          </h1>
          <p className="text-white/60 text-xs md:text-sm max-w-lg mx-auto">
            Have questions about custom printing rates or bulk order processing? Fill out the form or reach out directly on WhatsApp.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          {/* Form Side */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="glass-premium rounded-3xl p-8 md:p-12 border border-white/10"
          >
            <h3 className="font-display font-bold text-lg md:text-xl text-white uppercase tracking-wider mb-6">
              Send a Message
            </h3>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="name" className="block text-[10px] uppercase font-bold text-white/50 tracking-wider mb-2">
                    Your Name *
                  </label>
                  <input
                    id="name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Enter your name"
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-xs text-white placeholder-white/30 focus:outline-none focus:border-brand-blue-light focus:bg-white/[0.08] transition-all"
                  />
                </div>

                <div>
                  <label htmlFor="phone" className="block text-[10px] uppercase font-bold text-white/50 tracking-wider mb-2">
                    Phone Number *
                  </label>
                  <input
                    id="phone"
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="10 digit mobile number"
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-xs text-white placeholder-white/30 focus:outline-none focus:border-brand-blue-light focus:bg-white/[0.08] transition-all"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="email" className="block text-[10px] uppercase font-bold text-white/50 tracking-wider mb-2">
                  Email Address (Optional)
                </label>
                <input
                  id="email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter email address"
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-xs text-white placeholder-white/30 focus:outline-none focus:border-brand-blue-light focus:bg-white/[0.08] transition-all"
                  suppressHydrationWarning={true}
                />
              </div>

              <div>
                <label htmlFor="message" className="block text-[10px] uppercase font-bold text-white/50 tracking-wider mb-2">
                  Message / Printing Specifications *
                </label>
                <textarea
                  id="message"
                  required
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Describe your design printing request (quantity, material, placement etc.)"
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-xs text-white placeholder-white/30 focus:outline-none focus:border-brand-blue-light focus:bg-white/[0.08] transition-all resize-none"
                />
              </div>

              {/* Status messages */}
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
                    <CheckCircle2 className="w-4 h-4 shrink-0" />
                    <span>Inquiry received! We will contact you shortly on WhatsApp.</span>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Submit CTA */}
              <button
                type="submit"
                disabled={loading}
                className="w-full py-4 bg-gradient-to-r from-brand-blue to-brand-orange disabled:opacity-50 text-white rounded-xl text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2 shadow-lg transition-transform hover:scale-[1.01] active:scale-[0.99]"
              >
                {loading ? (
                  <div className="w-4 h-4 border-2 border-t-transparent border-white rounded-full animate-spin" />
                ) : (
                  <>
                    <Send className="w-3.5 h-3.5" />
                    Send Inquiry
                  </>
                )}
              </button>
            </form>
          </motion.div>

          {/* Info Side */}
          <div className="space-y-8">
            {/* Contact cards */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="glass rounded-3xl p-8 border border-white/5 grid grid-cols-1 sm:grid-cols-2 gap-6"
            >
              <div className="space-y-4">
                <h4 className="text-white font-bold text-xs uppercase tracking-wider mb-2">Our Channels</h4>
                
                <div className="flex items-center space-x-3 text-xs text-white/60">
                  <Phone className="w-4 h-4 text-brand-blue-light" />
                  <div className="flex flex-col">
                    {settings.phone1 && <a href={`tel:${settings.phone1}`} className="hover:text-white transition-colors">{settings.phone1}</a>}
                    {settings.phone2 && <a href={`tel:${settings.phone2}`} className="hover:text-white transition-colors">{settings.phone2}</a>}
                  </div>
                </div>

                <div className="flex items-center space-x-3 text-xs text-white/60">
                  <Mail className="w-4 h-4 text-brand-orange-light" />
                  <a href={`mailto:${settings.email || 'saprintingsolutions.mbl@gmail.com'}`} className="hover:text-white transition-colors break-all">
                    {settings.email || 'saprintingsolutions.mbl@gmail.com'}
                  </a>
                </div>

                <div className="flex items-center space-x-3 text-xs text-white/60">
                  <Instagram className="w-4 h-4 text-brand-blue-light" />
                  <a
                    href={`https://instagram.com/${settings.instagram || 'sa_printing_solutions_mbl'}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-white transition-colors"
                  >
                    @{settings.instagram || 'sa_printing_solutions_mbl'}
                  </a>
                </div>
              </div>

              <div className="space-y-4">
                <h4 className="text-white font-bold text-xs uppercase tracking-wider mb-2 flex items-center gap-1.5">
                  <Clock className="w-4 h-4 text-brand-orange-light" /> Business Hours
                </h4>
                <div className="text-xs text-white/60 space-y-1.5">
                  <p className="flex justify-between"><span>Mon - Sat:</span> <span className="text-white font-semibold">{settings.businessHours?.weekdays || '09:30 AM - 08:30 PM'}</span></p>
                  <p className="flex justify-between"><span>Saturday:</span> <span className="text-white font-semibold">{settings.businessHours?.saturday || '09:30 AM - 08:30 PM'}</span></p>
                  <p className="flex justify-between"><span>Sunday:</span> <span className="text-white font-semibold">{settings.businessHours?.sunday || '10:00 AM - 02:00 PM'}</span></p>
                </div>
              </div>
            </motion.div>

            {/* Google maps container */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="glass rounded-3xl overflow-hidden aspect-[16/9] border border-white/5 relative group"
            >
              {/* Maps frame */}
              <iframe
                src={settings.googleMapsIframe || 'https://www.google.com/maps/embed?pb=!1m18...'}
                width="100%"
                height="100%"
                style={{ border: 0, filter: 'invert(90%) hue-rotate(180deg) grayscale(80%)' }}
                allowFullScreen={true}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Google Maps Location SA Printing Solutions"
              />
              {/* Bottom address tag */}
              <div className="absolute bottom-4 left-4 right-4 p-4 bg-black/80 backdrop-blur-md border border-white/10 rounded-xl flex items-start gap-3 select-none">
                <MapPin className="w-5 h-5 text-brand-orange-light shrink-0 mt-0.5" />
                <div className="text-left text-xs">
                  <h4 className="text-white font-bold uppercase">{settings.name || 'SA PRINTING SOLUTIONS'}</h4>
                  <p className="text-white/50 text-[10px] mt-0.5">{settings.address || 'Basaveshwar Circle, Near Bus Stand, Muddebihal, Karnataka - 586212'}</p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
}
