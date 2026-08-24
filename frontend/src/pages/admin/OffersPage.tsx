import React, { useState } from 'react';
import { 
  TicketPercent, 
  Plus, 
  Search, 
  Calendar, 
  Clock, 
  Tag, 
  Percent, 
  IndianRupee, 
  CheckCircle2, 
  XCircle,
  Copy,
  Sparkles
} from 'lucide-react';
import { OfferCoupon } from '../../types';
import { formatCurrency } from '../../utils';

export const INITIAL_OFFERS: OfferCoupon[] = [
  {
    id: 'off-1',
    restaurantId: 'rest-001',
    code: 'ZAIKA15',
    title: '15% Off Biryani Feast',
    type: 'PERCENTAGE',
    value: 15,
    minOrderValue: 500,
    maxDiscount: 150,
    startDate: '2026-08-01',
    endDate: '2026-08-31',
    applicableCategories: ['biryani', 'chicken-curries'],
    status: 'ACTIVE',
    timesUsed: 142
  },
  {
    id: 'off-2',
    restaurantId: 'rest-001',
    code: 'FLAT100',
    title: 'Flat ₹100 Off on Family Pack Handis',
    type: 'FIXED',
    value: 100,
    minOrderValue: 700,
    maxDiscount: 100,
    startDate: '2026-08-15',
    endDate: '2026-09-15',
    applicableCategories: ['biryani'],
    status: 'ACTIVE',
    timesUsed: 68
  },
  {
    id: 'off-3',
    restaurantId: 'rest-001',
    code: 'HAPPYHOUR',
    title: 'Happy Hour Starters 20% Off',
    type: 'HAPPY_HOUR',
    value: 20,
    minOrderValue: 300,
    maxDiscount: 100,
    startDate: '2026-08-01',
    endDate: '2026-08-31',
    applicableCategories: ['chinese-starters', 'tandoori-kebabs'],
    status: 'ACTIVE',
    timesUsed: 89
  },
  {
    id: 'off-4',
    restaurantId: 'rest-001',
    code: 'EIDSPECIAL',
    title: 'Eid Nizami Dastarkhwan Combo',
    type: 'COMBO',
    value: 200,
    minOrderValue: 1200,
    maxDiscount: 200,
    startDate: '2026-06-15',
    endDate: '2026-06-30',
    applicableCategories: ['biryani', 'mutton-curries', 'tandoori-kebabs'],
    status: 'EXPIRED',
    timesUsed: 310
  }
];

export const OffersPage: React.FC = () => {
  const [offers, setOffers] = useState<OfferCoupon[]>(INITIAL_OFFERS);
  const [searchTerm, setSearchTerm] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [copiedCode, setCopiedCode] = useState<string | null>(null);

  const [form, setForm] = useState<Omit<OfferCoupon, 'id' | 'timesUsed'>>({
    restaurantId: 'rest-001',
    code: '',
    title: '',
    type: 'PERCENTAGE',
    value: 10,
    minOrderValue: 400,
    maxDiscount: 100,
    startDate: new Date().toISOString().split('T')[0],
    endDate: new Date(Date.now() + 30 * 86400000).toISOString().split('T')[0],
    applicableCategories: ['biryani'],
    status: 'ACTIVE'
  });

  const handleCopy = (code: string) => {
    navigator.clipboard.writeText(code);
    setCopiedCode(code);
    setTimeout(() => setCopiedCode(null), 2000);
  };

  const handleCreateOffer = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.code || !form.title) return;

    const newOffer: OfferCoupon = {
      ...form,
      id: `off-${Date.now()}`,
      timesUsed: 0
    };

    setOffers([newOffer, ...offers]);
    setIsModalOpen(false);
  };

  return (
    <div className="space-y-5 max-w-7xl mx-auto">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-xl font-black text-slate-900 tracking-tight">Offers, Discounts & Promo Engine</h1>
          <p className="text-xs text-slate-500">Configure percentage coupons, happy hour discounts, and basket threshold promotions</p>
        </div>

        <button
          onClick={() => {
            setForm({
              restaurantId: 'rest-001',
              code: '',
              title: '',
              type: 'PERCENTAGE',
              value: 15,
              minOrderValue: 450,
              maxDiscount: 120,
              startDate: new Date().toISOString().split('T')[0],
              endDate: new Date(Date.now() + 30 * 86400000).toISOString().split('T')[0],
              applicableCategories: ['biryani', 'chinese-starters'],
              status: 'ACTIVE'
            });
            setIsModalOpen(true);
          }}
          className="bg-amber-600 hover:bg-amber-700 text-white text-xs font-bold px-3.5 py-2 rounded-lg flex items-center gap-1.5 shadow-sm transition"
        >
          <Plus className="w-4 h-4" />
          Create New Offer
        </button>
      </div>

      {/* Offers Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {offers.map((offer) => {
          const isActive = offer.status === 'ACTIVE';

          return (
            <div
              key={offer.id}
              className={`p-5 rounded-2xl border-2 transition flex flex-col justify-between space-y-4 ${
                isActive
                  ? 'bg-white border-slate-200 shadow-sm hover:border-amber-400'
                  : 'bg-slate-50 border-slate-200 opacity-60'
              }`}
            >
              <div>
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-2">
                    <span className="p-2 rounded-lg bg-amber-50 text-amber-700 border border-amber-200">
                      <TicketPercent className="w-4 h-4" />
                    </span>
                    <div>
                      <span className="font-mono font-black text-base text-slate-900 tracking-wider">
                        {offer.code}
                      </span>
                      <p className="text-[10px] text-slate-500">{offer.type}</p>
                    </div>
                  </div>

                  <span
                    className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                      isActive
                        ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                        : 'bg-slate-200 text-slate-600'
                    }`}
                  >
                    {offer.status}
                  </span>
                </div>

                <h3 className="font-bold text-sm text-slate-900 mt-3">{offer.title}</h3>

                {/* Offer Details */}
                <div className="mt-3 p-3 bg-slate-50 rounded-xl space-y-1 text-xs">
                  <div className="flex justify-between">
                    <span className="text-slate-500">Discount Value:</span>
                    <span className="font-bold text-slate-900">
                      {offer.type === 'PERCENTAGE' || offer.type === 'HAPPY_HOUR' ? `${offer.value}% Off` : `₹${offer.value} Flat`}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-500">Min Order Value:</span>
                    <span className="font-medium text-slate-700">{formatCurrency(offer.minOrderValue)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-500">Max Cap:</span>
                    <span className="font-medium text-slate-700">{formatCurrency(offer.maxDiscount)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-500">Valid Until:</span>
                    <span className="font-mono text-slate-700">{offer.endDate}</span>
                  </div>
                </div>
              </div>

              {/* Bottom Actions */}
              <div className="pt-3 border-t border-slate-100 flex items-center justify-between">
                <span className="text-[11px] text-slate-500 font-medium">
                  {offer.timesUsed} redemptions
                </span>

                <button
                  onClick={() => handleCopy(offer.code)}
                  className="px-2.5 py-1 rounded bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-semibold flex items-center gap-1 transition"
                >
                  <Copy className="w-3 h-3 text-slate-500" />
                  <span>{copiedCode === offer.code ? 'Copied!' : 'Copy Code'}</span>
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-black/60 flex items-center justify-center p-4 z-50 animate-fade-in">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 shadow-2xl border border-slate-200">
            <h3 className="text-base font-bold text-slate-900 mb-4">Create Promo Offer / Coupon</h3>

            <form onSubmit={handleCreateOffer} className="space-y-3 text-xs">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Coupon Code</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. BIRYANI20"
                    value={form.code}
                    onChange={(e) => setForm({ ...form, code: e.target.value.toUpperCase() })}
                    className="w-full p-2.5 bg-slate-50 border border-slate-300 rounded-lg text-slate-900 font-mono font-bold uppercase"
                  />
                </div>

                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Offer Type</label>
                  <select
                    value={form.type}
                    onChange={(e) => setForm({ ...form, type: e.target.value as any })}
                    className="w-full p-2.5 bg-slate-50 border border-slate-300 rounded-lg text-slate-900"
                  >
                    <option value="PERCENTAGE">Percentage Discount (%)</option>
                    <option value="FIXED">Flat Rupee Amount (₹)</option>
                    <option value="HAPPY_HOUR">Happy Hour Special</option>
                    <option value="COMBO">Combo Deal Offer</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">Offer Headline</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. 20% Off on All Charcoal Starters"
                  value={form.title}
                  onChange={(e) => setForm({ ...form, title: e.target.value })}
                  className="w-full p-2.5 bg-slate-50 border border-slate-300 rounded-lg text-slate-900"
                />
              </div>

              <div className="grid grid-cols-3 gap-3">
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Value ({form.type === 'PERCENTAGE' ? '%' : '₹'})</label>
                  <input
                    type="number"
                    required
                    value={form.value}
                    onChange={(e) => setForm({ ...form, value: Number(e.target.value) })}
                    className="w-full p-2.5 bg-slate-50 border border-slate-300 rounded-lg text-slate-900 font-bold"
                  />
                </div>

                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Min Order (₹)</label>
                  <input
                    type="number"
                    required
                    value={form.minOrderValue}
                    onChange={(e) => setForm({ ...form, minOrderValue: Number(e.target.value) })}
                    className="w-full p-2.5 bg-slate-50 border border-slate-300 rounded-lg text-slate-900"
                  />
                </div>

                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Max Cap (₹)</label>
                  <input
                    type="number"
                    required
                    value={form.maxDiscount}
                    onChange={(e) => setForm({ ...form, maxDiscount: Number(e.target.value) })}
                    className="w-full p-2.5 bg-slate-50 border border-slate-300 rounded-lg text-slate-900"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Start Date</label>
                  <input
                    type="date"
                    value={form.startDate}
                    onChange={(e) => setForm({ ...form, startDate: e.target.value })}
                    className="w-full p-2.5 bg-slate-50 border border-slate-300 rounded-lg text-slate-900"
                  />
                </div>

                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Expiry Date</label>
                  <input
                    type="date"
                    value={form.endDate}
                    onChange={(e) => setForm({ ...form, endDate: e.target.value })}
                    className="w-full p-2.5 bg-slate-50 border border-slate-300 rounded-lg text-slate-900"
                  />
                </div>
              </div>

              <div className="mt-6 flex justify-end gap-3 pt-2 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-4 py-2 rounded-lg text-xs font-semibold text-slate-600 hover:bg-slate-100"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-lg text-xs font-bold bg-amber-600 hover:bg-amber-700 text-white shadow-sm"
                >
                  Publish Promo Offer
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
