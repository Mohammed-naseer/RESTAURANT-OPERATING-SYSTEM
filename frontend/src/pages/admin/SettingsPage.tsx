import React, { useState } from 'react';
import { 
  Store, 
  Printer, 
  Receipt, 
  Save, 
  CheckCircle2, 
  Percent, 
  MapPin, 
  Phone, 
  Clock,
  ShieldAlert
} from 'lucide-react';
import { RESTAURANT_INFO } from '../../data/menuData';

export const SettingsPage: React.FC = () => {
  const [saved, setSaved] = useState(false);
  const [settings, setSettings] = useState({
    name: RESTAURANT_INFO.name,
    tagline: RESTAURANT_INFO.tagline,
    phone: RESTAURANT_INFO.phone,
    address: RESTAURANT_INFO.address,
    fssai: RESTAURANT_INFO.fssaiLicense,
    gstin: RESTAURANT_INFO.gstin,
    gstRate: 5,
    serviceCharge: 0,
    enableKitchenBuzzer: true,
    enableKDSOrderTimer: true,
    qrTableOrderingActive: true
  });

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  return (
    <div className="space-y-6 max-w-4xl mx-auto">
      {/* Header */}
      <div>
        <h1 className="text-xl font-bold text-slate-900 dark:text-white">Restaurant Operational Settings</h1>
        <p className="text-xs text-slate-500">Configure tax rates, legal business identifiers (FSSAI, GSTIN), and thermal printer presets</p>
      </div>

      <form onSubmit={handleSave} className="space-y-6">
        {/* Restaurant Profile */}
        <div className="bg-white dark:bg-surface-800 rounded-2xl p-6 border border-slate-200/80 dark:border-surface-700 shadow-subtle space-y-4">
          <h3 className="font-bold text-sm text-slate-900 dark:text-white flex items-center gap-2">
            <Store className="w-4 h-4 text-brand-500" /> Restaurant Profile & Branding
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
            <div>
              <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">Restaurant Name</label>
              <input
                type="text"
                value={settings.name}
                onChange={(e) => setSettings({ ...settings, name: e.target.value })}
                className="w-full p-2.5 bg-slate-50 dark:bg-surface-700 border border-slate-200 dark:border-surface-600 rounded-lg text-slate-900 dark:text-white"
              />
            </div>

            <div>
              <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">Tagline / Brand Slogan</label>
              <input
                type="text"
                value={settings.tagline}
                onChange={(e) => setSettings({ ...settings, tagline: e.target.value })}
                className="w-full p-2.5 bg-slate-50 dark:bg-surface-700 border border-slate-200 dark:border-surface-600 rounded-lg text-slate-900 dark:text-white"
              />
            </div>

            <div>
              <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">Phone Helpline</label>
              <input
                type="text"
                value={settings.phone}
                onChange={(e) => setSettings({ ...settings, phone: e.target.value })}
                className="w-full p-2.5 bg-slate-50 dark:bg-surface-700 border border-slate-200 dark:border-surface-600 rounded-lg text-slate-900 dark:text-white"
              />
            </div>

            <div>
              <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">Address / Location</label>
              <input
                type="text"
                value={settings.address}
                onChange={(e) => setSettings({ ...settings, address: e.target.value })}
                className="w-full p-2.5 bg-slate-50 dark:bg-surface-700 border border-slate-200 dark:border-surface-600 rounded-lg text-slate-900 dark:text-white"
              />
            </div>
          </div>
        </div>

        {/* Taxes & Regulatory */}
        <div className="bg-white dark:bg-surface-800 rounded-2xl p-6 border border-slate-200/80 dark:border-surface-700 shadow-subtle space-y-4">
          <h3 className="font-bold text-sm text-slate-900 dark:text-white flex items-center gap-2">
            <Receipt className="w-4 h-4 text-brand-500" /> Taxes & Regulatory Details
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
            <div>
              <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">GSTIN Number</label>
              <input
                type="text"
                value={settings.gstin}
                onChange={(e) => setSettings({ ...settings, gstin: e.target.value })}
                className="w-full p-2.5 bg-slate-50 dark:bg-surface-700 border border-slate-200 dark:border-surface-600 rounded-lg text-slate-900 dark:text-white font-mono"
              />
            </div>

            <div>
              <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">FSSAI License #</label>
              <input
                type="text"
                value={settings.fssai}
                onChange={(e) => setSettings({ ...settings, fssai: e.target.value })}
                className="w-full p-2.5 bg-slate-50 dark:bg-surface-700 border border-slate-200 dark:border-surface-600 rounded-lg text-slate-900 dark:text-white font-mono"
              />
            </div>

            <div>
              <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">Standard GST Rate (%)</label>
              <input
                type="number"
                value={settings.gstRate}
                onChange={(e) => setSettings({ ...settings, gstRate: Number(e.target.value) })}
                className="w-full p-2.5 bg-slate-50 dark:bg-surface-700 border border-slate-200 dark:border-surface-600 rounded-lg text-slate-900 dark:text-white"
              />
            </div>

            <div>
              <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">Service Charge (%)</label>
              <input
                type="number"
                value={settings.serviceCharge}
                onChange={(e) => setSettings({ ...settings, serviceCharge: Number(e.target.value) })}
                className="w-full p-2.5 bg-slate-50 dark:bg-surface-700 border border-slate-200 dark:border-surface-600 rounded-lg text-slate-900 dark:text-white"
              />
            </div>
          </div>
        </div>

        {/* Operational Switches */}
        <div className="bg-white dark:bg-surface-800 rounded-2xl p-6 border border-slate-200/80 dark:border-surface-700 shadow-subtle space-y-4">
          <h3 className="font-bold text-sm text-slate-900 dark:text-white">KDS & QR Ordering Controls</h3>

          <div className="space-y-3 text-xs">
            <label className="flex items-center justify-between p-3 rounded-xl bg-slate-50 dark:bg-surface-700/40 cursor-pointer">
              <div>
                <p className="font-semibold text-slate-900 dark:text-white">Enable Customer QR Table Ordering</p>
                <p className="text-slate-500">Allow guests to order from their phones without waiter assistance</p>
              </div>
              <input
                type="checkbox"
                checked={settings.qrTableOrderingActive}
                onChange={(e) => setSettings({ ...settings, qrTableOrderingActive: e.target.checked })}
                className="w-4 h-4 text-brand-600 rounded"
              />
            </label>

            <label className="flex items-center justify-between p-3 rounded-xl bg-slate-50 dark:bg-surface-700/40 cursor-pointer">
              <div>
                <p className="font-semibold text-slate-900 dark:text-white">Kitchen Audio Chime on New Orders</p>
                <p className="text-slate-500">Play alert sound on the KDS tablet when a new order arrives</p>
              </div>
              <input
                type="checkbox"
                checked={settings.enableKitchenBuzzer}
                onChange={(e) => setSettings({ ...settings, enableKitchenBuzzer: e.target.checked })}
                className="w-4 h-4 text-brand-600 rounded"
              />
            </label>
          </div>
        </div>

        <div className="flex items-center justify-end gap-3 pt-2">
          {saved && (
            <span className="text-xs font-semibold text-emerald-600 flex items-center gap-1 animate-fade-in">
              <CheckCircle2 className="w-4 h-4" /> Settings updated successfully
            </span>
          )}
          <button
            type="submit"
            className="px-6 py-2.5 bg-brand-600 hover:bg-brand-700 text-white font-bold text-xs rounded-xl flex items-center gap-2 shadow-sm transition"
          >
            <Save className="w-4 h-4" />
            Save Configurations
          </button>
        </div>
      </form>
    </div>
  );
};
