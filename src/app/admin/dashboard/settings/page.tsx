'use client';

import React, { useEffect, useState } from 'react';
import { 
  Save, 
  Sparkles, 
  Settings, 
  Globe, 
  Download, 
  FileText, 
  Database,
  CheckCircle,
  Clock,
  Phone
} from 'lucide-react';
import { 
  getSettings, 
  saveSettings, 
  getProducts, 
  getCategories, 
  getOffers, 
  getReviews, 
  BusinessSettings 
} from '@/lib/db';

export default function SettingsManager() {
  const [settings, setSettings] = useState<BusinessSettings | null>(null);
  
  // UI states
  const [activeTab, setActiveTab] = useState<'business' | 'seo' | 'system'>('business');
  const [loading, setLoading] = useState(false);
  const [saveSuccess, setSaveSuccess] = useState(false);
  const [backupProcessing, setBackupProcessing] = useState(false);

  // Form Fields - Business Settings
  const [name, setName] = useState('');
  const [tagline, setTagline] = useState('');
  const [phone1, setPhone1] = useState('');
  const [phone2, setPhone2] = useState('');
  const [whatsapp, setWhatsapp] = useState('');
  const [instagram, setInstagram] = useState('');
  const [email, setEmail] = useState('');
  const [address, setAddress] = useState('');
  const [mapsIframe, setMapsIframe] = useState('');
  const [hoursWeekdays, setHoursWeekdays] = useState('');
  const [hoursSaturday, setHoursSaturday] = useState('');
  const [hoursSunday, setHoursSunday] = useState('');
  const [logo, setLogo] = useState('');

  // Form Fields - SEO
  const [metaTitle, setMetaTitle] = useState('');
  const [metaDescription, setMetaDescription] = useState('');
  const [keywords, setKeywords] = useState('');
  const [ogImage, setOgImage] = useState('');

  useEffect(() => {
    async function loadSettings() {
      const s = await getSettings();
      if (s) {
        setSettings(s);
        // Business info
        setName(s.name);
        setTagline(s.tagline);
        setPhone1(s.phone1);
        setPhone2(s.phone2);
        setWhatsapp(s.whatsapp);
        setInstagram(s.instagram);
        setEmail(s.email);
        setAddress(s.address);
        setMapsIframe(s.googleMapsIframe);
        setHoursWeekdays(s.businessHours.weekdays);
        setHoursSaturday(s.businessHours.saturday);
        setHoursSunday(s.businessHours.sunday);
        setLogo(s.logo || '');

        // SEO info
        setMetaTitle(s.seo.metaTitle);
        setMetaDescription(s.seo.metaDescription);
        setKeywords(s.seo.keywords.join(', '));
        setOgImage(s.seo.ogImage);
      }
    }
    loadSettings();
  }, []);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!settings) return;

    setLoading(true);
    setSaveSuccess(false);

    const payload: BusinessSettings = {
      name,
      tagline,
      phone1,
      phone2,
      whatsapp,
      instagram,
      email,
      address,
      logo,
      googleMapsIframe: mapsIframe,
      businessHours: {
        weekdays: hoursWeekdays,
        saturday: hoursSaturday,
        sunday: hoursSunday,
      },
      seo: {
        metaTitle,
        metaDescription,
        keywords: keywords.split(',').map((k) => k.trim()).filter((k) => k.length > 0),
        ogImage,
      },
    };

    const saved = await saveSettings(payload);
    if (saved) {
      setSettings(saved);
      setLoading(false);
      setSaveSuccess(true);
      setTimeout(() => setSaveSuccess(false), 4000);
    }
  };

  const handleLogoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (file.size > 2 * 1024 * 1024) {
      alert("Image is too large. Please select an image smaller than 2MB.");
      return;
    }

    const reader = new FileReader();
    reader.onload = (event) => {
      if (event.target?.result) {
        setLogo(event.target.result as string);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleOgImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (file.size > 2 * 1024 * 1024) {
      alert("Image is too large. Please select an image smaller than 2MB.");
      return;
    }

    const reader = new FileReader();
    reader.onload = (event) => {
      if (event.target?.result) {
        setOgImage(event.target.result as string);
      }
    };
    reader.readAsDataURL(file);
  };

  // Generate and download full system JSON backup
  const handleBackupDownload = async () => {
    setBackupProcessing(true);

    try {
      const p = await getProducts();
      const c = await getCategories();
      const o = await getOffers();
      const r = await getReviews();
      const s = await getSettings();

      const backupObj = {
        exportedAt: new Date().toISOString(),
        businessName: name,
        settings: s,
        categories: c,
        products: p,
        offers: o,
        reviews: r,
      };

      const dataStr = JSON.stringify(backupObj, null, 2);
      const dataUri = 'data:application/json;charset=utf-8,'+ encodeURIComponent(dataStr);
      
      const exportFileDefaultName = `sa_printing_backup_${new Date().toISOString().split('T')[0]}.json`;
      
      const linkElement = document.createElement('a');
      linkElement.setAttribute('href', dataUri);
      linkElement.setAttribute('download', exportFileDefaultName);
      linkElement.click();
    } catch (error) {
      console.error('Backup generation failed:', error);
    } finally {
      setTimeout(() => setBackupProcessing(false), 1000);
    }
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between border-b border-white/5 pb-6 gap-4">
        <div>
          <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-brand-orange-light">Global configurations</span>
          <h1 className="font-display font-black text-2xl md:text-4xl text-white uppercase tracking-tight mt-1">
            System Settings
          </h1>
        </div>
      </div>

      {/* Tabs list row */}
      <div className="flex border-b border-white/5 space-x-6 text-xs font-bold uppercase tracking-wider select-none">
        <button
          onClick={() => setActiveTab('business')}
          className={`pb-3 transition-colors relative ${
            activeTab === 'business' ? 'text-white' : 'text-white/45 hover:text-white'
          }`}
        >
          <span>Business Profiles</span>
          {activeTab === 'business' && (
            <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-brand-orange" />
          )}
        </button>

        <button
          onClick={() => setActiveTab('seo')}
          className={`pb-3 transition-colors relative ${
            activeTab === 'seo' ? 'text-white' : 'text-white/45 hover:text-white'
          }`}
        >
          <span>SEO & Metadata</span>
          {activeTab === 'seo' && (
            <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-brand-orange" />
          )}
        </button>

        <button
          onClick={() => setActiveTab('system')}
          className={`pb-3 transition-colors relative ${
            activeTab === 'system' ? 'text-white' : 'text-white/45 hover:text-white'
          }`}
        >
          <span>Backup & Operations</span>
          {activeTab === 'system' && (
            <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-brand-orange" />
          )}
        </button>
      </div>

      {/* Configuration Cards */}
      <form onSubmit={handleSave} className="space-y-6">
        {/* A. Business Settings Content */}
        {activeTab === 'business' && (
          <div className="glass rounded-3xl p-8 border border-white/5 space-y-6">
            <div className="flex items-center space-x-2">
              <Settings className="w-5 h-5 text-brand-orange-light shrink-0" />
              <h3 className="font-display font-bold text-sm uppercase tracking-wider text-white">Business CMS Info</h3>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div>
                <label className="block text-[10px] uppercase font-bold text-white/40 tracking-wider mb-2">Business Name</label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-xs text-white focus:outline-none focus:border-brand-blue-light"
                />
              </div>

              <div>
                <label className="block text-[10px] uppercase font-bold text-white/40 tracking-wider mb-2">Tagline</label>
                <input
                  type="text"
                  required
                  value={tagline}
                  onChange={(e) => setTagline(e.target.value)}
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-xs text-white focus:outline-none focus:border-brand-blue-light"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
              <div>
                <label className="block text-[10px] uppercase font-bold text-white/40 tracking-wider mb-2">Support Phone 1</label>
                <input
                  type="text"
                  required
                  value={phone1}
                  onChange={(e) => setPhone1(e.target.value)}
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-xs text-white focus:outline-none focus:border-brand-blue-light"
                />
              </div>

              <div>
                <label className="block text-[10px] uppercase font-bold text-white/40 tracking-wider mb-2">Support Phone 2</label>
                <input
                  type="text"
                  value={phone2}
                  onChange={(e) => setPhone2(e.target.value)}
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-xs text-white focus:outline-none focus:border-brand-blue-light"
                />
              </div>

              <div>
                <label className="block text-[10px] uppercase font-bold text-white/40 tracking-wider mb-2">Primary WhatsApp Link API Number</label>
                <input
                  type="text"
                  required
                  value={whatsapp}
                  onChange={(e) => setWhatsapp(e.target.value)}
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-xs text-white focus:outline-none focus:border-brand-blue-light"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div>
                <label className="block text-[10px] uppercase font-bold text-white/40 tracking-wider mb-2">Instagram Username ID</label>
                <input
                  type="text"
                  required
                  value={instagram}
                  onChange={(e) => setInstagram(e.target.value)}
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-xs text-white focus:outline-none focus:border-brand-blue-light"
                />
              </div>

              <div>
                <label className="block text-[10px] uppercase font-bold text-white/40 tracking-wider mb-2">Operational Email</label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-xs text-white focus:outline-none focus:border-brand-blue-light"
                />
              </div>
            </div>

            <div>
              <label className="block text-[10px] uppercase font-bold text-white/40 tracking-wider mb-2">Physical Shop Address</label>
              <textarea
                rows={2}
                required
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-xs text-white focus:outline-none focus:border-brand-blue-light resize-none font-sans"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-4 border-t border-white/5">
              <div className="sm:col-span-2">
                <label className="block text-[10px] uppercase font-bold text-white/40 tracking-wider mb-2">Google Maps Embed Iframe URL</label>
                <input
                  type="text"
                  required
                  value={mapsIframe}
                  onChange={(e) => setMapsIframe(e.target.value)}
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-xs text-white focus:outline-none focus:border-brand-blue-light"
                />
              </div>

              <div>
                <label className="block text-[10px] uppercase font-bold text-white/40 tracking-wider mb-2 flex items-center gap-1.5"><Clock className="w-3.5 h-3.5 text-brand-orange-light" /> Weekdays Hours</label>
                <input
                  type="text"
                  required
                  value={hoursWeekdays}
                  onChange={(e) => setHoursWeekdays(e.target.value)}
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-xs text-white focus:outline-none focus:border-brand-blue-light"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-6">
              <div>
                <label className="block text-[10px] uppercase font-bold text-white/40 tracking-wider mb-2 flex items-center gap-1.5"><Clock className="w-3.5 h-3.5 text-brand-blue-light" /> Saturday Hours</label>
                <input
                  type="text"
                  required
                  value={hoursSaturday}
                  onChange={(e) => setHoursSaturday(e.target.value)}
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-xs text-white focus:outline-none focus:border-brand-blue-light"
                />
              </div>
              <div>
                <label className="block text-[10px] uppercase font-bold text-white/40 tracking-wider mb-2 flex items-center gap-1.5"><Clock className="w-3.5 h-3.5 text-brand-orange-light" /> Sunday Hours</label>
                <input
                  type="text"
                  required
                  value={hoursSunday}
                  onChange={(e) => setHoursSunday(e.target.value)}
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-xs text-white focus:outline-none focus:border-brand-blue-light"
                />
              </div>
            </div>

            <div className="border-t border-white/5 pt-6">
              <label className="block text-[10px] uppercase font-bold text-white/40 tracking-wider mb-2">
                Shop Logo (Custom Image Override)
              </label>
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 rounded-xl bg-white/5 border border-white/10 overflow-hidden flex items-center justify-center shrink-0">
                  {logo ? (
                    <img src={logo} alt="Shop Logo" className="w-full h-full object-cover" />
                  ) : (
                    <span className="text-white/20 font-bold text-lg">T</span>
                  )}
                </div>
                <div className="flex-grow">
                  <input
                    id="shop-logo-file"
                    type="file"
                    accept="image/*"
                    onChange={handleLogoUpload}
                    className="hidden"
                  />
                  <label
                    htmlFor="shop-logo-file"
                    className="px-4 py-2.5 bg-white/5 hover:bg-white/10 border border-white/10 rounded-xl text-xs font-bold uppercase tracking-wider text-white inline-block cursor-pointer transition-colors"
                  >
                    Upload Logo Image
                  </label>
                  {logo && (
                    <button
                      type="button"
                      onClick={() => setLogo('')}
                      className="ml-3 px-4 py-2.5 border border-red-500/20 hover:border-red-500/40 text-red-400 hover:text-red-300 rounded-xl text-xs font-bold uppercase tracking-wider transition-colors"
                    >
                      Remove Logo
                    </button>
                  )}
                  <p className="text-[10px] text-white/40 mt-1">Upload a custom logo image (PNG/WebP/SVG). If left empty, the website displays the split text logo.</p>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* B. SEO CMS Content */}
        {activeTab === 'seo' && (
          <div className="glass rounded-3xl p-8 border border-white/5 space-y-6">
            <div className="flex items-center space-x-2">
              <Globe className="w-5 h-5 text-brand-blue-light shrink-0" />
              <h3 className="font-display font-bold text-sm uppercase tracking-wider text-white">SEO Meta CMS Configuration</h3>
            </div>

            <div>
              <label className="block text-[10px] uppercase font-bold text-white/40 tracking-wider mb-2">Meta Title *</label>
              <input
                type="text"
                required
                value={metaTitle}
                onChange={(e) => setMetaTitle(e.target.value)}
                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-xs text-white focus:outline-none focus:border-brand-blue-light"
              />
            </div>

            <div>
              <label className="block text-[10px] uppercase font-bold text-white/40 tracking-wider mb-2">Meta Description *</label>
              <textarea
                rows={3}
                required
                value={metaDescription}
                onChange={(e) => setMetaDescription(e.target.value)}
                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-xs text-white focus:outline-none focus:border-brand-blue-light resize-none font-sans"
              />
            </div>

            <div>
              <label className="block text-[10px] uppercase font-bold text-white/40 tracking-wider mb-2">Organic Keywords (Comma Separated)</label>
              <input
                type="text"
                value={keywords}
                onChange={(e) => setKeywords(e.target.value)}
                placeholder="printing, custom mugs, t-shirts, gifts"
                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-xs text-white focus:outline-none focus:border-brand-blue-light"
              />
            </div>

            <div>
              <label className="block text-[10px] uppercase font-bold text-white/40 tracking-wider mb-2">
                Open-Graph Social Cover Image
              </label>
              <div className="flex items-start gap-4">
                <div className="w-32 h-20 rounded-xl bg-white/5 border border-white/10 overflow-hidden flex items-center justify-center shrink-0">
                  {ogImage ? (
                    <img src={ogImage} alt="OG Preview" className="w-full h-full object-cover" />
                  ) : (
                    <Globe className="w-6 h-6 text-white/20" />
                  )}
                </div>
                <div className="flex-grow">
                  <input
                    id="og-image-file"
                    type="file"
                    accept="image/*"
                    onChange={handleOgImageUpload}
                    className="hidden"
                  />
                  <label
                    htmlFor="og-image-file"
                    className="px-4 py-2.5 bg-white/5 hover:bg-white/10 border border-white/10 rounded-xl text-xs font-bold uppercase tracking-wider text-white inline-block cursor-pointer transition-colors"
                  >
                    Upload OG Image
                  </label>
                  {ogImage && (
                    <button
                      type="button"
                      onClick={() => setOgImage('')}
                      className="ml-3 px-4 py-2.5 border border-red-500/20 hover:border-red-500/40 text-red-400 hover:text-red-300 rounded-xl text-xs font-bold uppercase tracking-wider transition-colors"
                    >
                      Remove
                    </button>
                  )}
                  <p className="text-[10px] text-white/40 mt-1">This image appears when your site is shared on social media (WhatsApp, Facebook, X). Recommended: 1200×630px.</p>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* C. System & Backup Content */}
        {activeTab === 'system' && (
          <div className="glass rounded-3xl p-8 border border-white/5 space-y-6">
            <div className="flex items-center space-x-2">
              <Database className="w-5 h-5 text-brand-orange-light shrink-0" />
              <h3 className="font-display font-bold text-sm uppercase tracking-wider text-white">System Backups</h3>
            </div>

            <div className="p-6 rounded-2xl bg-white/[0.01] border border-white/5 flex flex-col sm:flex-row items-center justify-between gap-6 text-xs text-white/60">
              <div className="space-y-1.5 max-w-md text-left">
                <h4 className="font-bold text-white uppercase tracking-wider flex items-center gap-1.5">
                  <FileText className="w-4 h-4 text-brand-orange-light" />
                  JSON Data Export
                </h4>
                <p>
                  Export all active products, categories, coupons, testimonials, and settings in a single JSON backup. You can store this file locally as a recovery state.
                </p>
              </div>

              <button
                type="button"
                onClick={handleBackupDownload}
                disabled={backupProcessing}
                className="px-5 py-3.5 bg-gradient-to-r from-brand-blue to-brand-orange hover:opacity-95 disabled:opacity-50 text-white font-bold rounded-xl flex items-center justify-center gap-2 tracking-wider uppercase text-[10px] transition-transform hover:scale-[1.02]"
              >
                {backupProcessing ? (
                  <div className="w-4 h-4 border-2 border-t-transparent border-white rounded-full animate-spin" />
                ) : (
                  <>
                    <Download className="w-4 h-4 shrink-0" />
                    Download Backup
                  </>
                )}
              </button>
            </div>
          </div>
        )}

        {/* Save button footer (only visible for business/seo forms) */}
        {activeTab !== 'system' && (
          <div className="flex items-center justify-between border-t border-white/5 pt-6">
            <div>
              {saveSuccess && (
                <div className="flex items-center space-x-2 text-emerald-400 text-xs font-semibold bg-emerald-500/10 px-4 py-2 rounded-xl border border-emerald-500/20">
                  <CheckCircle className="w-4 h-4 shrink-0" />
                  <span>Settings updated successfully!</span>
                </div>
              )}
            </div>

            <button
              type="submit"
              disabled={loading}
              className="px-6 py-3.5 bg-gradient-to-r from-brand-blue to-brand-orange text-white rounded-xl text-xs font-bold uppercase tracking-wider flex items-center gap-1.5 shadow-lg transition-transform hover:scale-[1.02] active:scale-[0.98]"
            >
              {loading ? (
                <div className="w-4 h-4 border-2 border-t-transparent border-white rounded-full animate-spin" />
              ) : (
                <>
                  <Save className="w-4 h-4" /> Save Settings
                </>
              )}
            </button>
          </div>
        )}
      </form>
    </div>
  );
}
