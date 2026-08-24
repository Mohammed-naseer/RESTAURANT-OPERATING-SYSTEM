import React, { useState } from 'react';
import { 
  Star, 
  MessageSquare, 
  ThumbsUp, 
  ThumbsDown, 
  Search, 
  Filter, 
  Send, 
  CheckCircle2, 
  AlertCircle,
  CornerDownRight
} from 'lucide-react';
import { CustomerReview } from '../../types';

export const INITIAL_REVIEWS: CustomerReview[] = [
  {
    id: 'rev-1',
    restaurantId: 'rest-001',
    customerName: 'Karthik V.',
    rating: 5,
    comment: 'Authentic Hyderabadi Chicken Biryani! The meat was juicy, perfectly spiced, and the mirchi ka salan was spot on. Fast service at Table 4.',
    date: '2026-08-24',
    orderNumber: 'ZJ-1038',
    orderedDishes: ['Chicken Biryani Full', 'Chicken 65', 'Butter Naan'],
    response: 'Thank you Karthik! Glad you loved the dum aroma and salan.',
    sentiment: 'POSITIVE'
  },
  {
    id: 'rev-2',
    restaurantId: 'rest-001',
    customerName: 'Ananya Sharma',
    rating: 4,
    comment: 'Butter Chicken was rich and delicious with Garlic Naan. The KDS queue was a bit slow on Sunday night (25 min wait), but food quality made up for it.',
    date: '2026-08-23',
    orderNumber: 'ZJ-1025',
    orderedDishes: ['Butter Chicken', 'Garlic Naan', 'Paneer Tikka'],
    sentiment: 'POSITIVE'
  },
  {
    id: 'rev-3',
    restaurantId: 'rest-001',
    customerName: 'Mohammed Zaid',
    rating: 5,
    comment: 'Best Shawarma in the boulevard. Loaded with garlic toum and cheese. Will visit again!',
    date: '2026-08-22',
    orderNumber: 'ZJ-1012',
    orderedDishes: ['Spl. Cheese Chicken Shawarma', 'Chicken Lollipop'],
    response: 'Appreciate your feedback Zaid! Looking forward to welcoming you back.',
    sentiment: 'POSITIVE'
  },
  {
    id: 'rev-4',
    restaurantId: 'rest-001',
    customerName: 'Rohit Deshmukh',
    rating: 2,
    comment: 'Soup was served slightly lukewarm. Had to ask waiter twice for water glasses.',
    date: '2026-08-21',
    orderNumber: 'ZJ-0994',
    orderedDishes: ['Chicken Manchow Soup', 'Veg Hakka Noodles'],
    response: 'Dear Rohit, apologies for the service delay. We have addressed station hot-holding temperatures with our head chef.',
    sentiment: 'NEGATIVE'
  }
];

export const ReviewsPage: React.FC = () => {
  const [reviews, setReviews] = useState<CustomerReview[]>(INITIAL_REVIEWS);
  const [ratingFilter, setRatingFilter] = useState<number | 'ALL'>('ALL');
  const [replyText, setReplyText] = useState<Record<string, string>>({});

  const filteredReviews = reviews.filter((r) => {
    if (ratingFilter === 'ALL') return true;
    return r.rating === ratingFilter;
  });

  const avgRating = (reviews.reduce((s, r) => s + r.rating, 0) / reviews.length).toFixed(1);
  const positiveCount = reviews.filter((r) => r.rating >= 4).length;
  const negativeCount = reviews.filter((r) => r.rating <= 2).length;

  const handleSendReply = (reviewId: string) => {
    const text = replyText[reviewId];
    if (!text) return;

    setReviews(reviews.map((r) => r.id === reviewId ? { ...r, response: text } : r));
    setReplyText({ ...replyText, [reviewId]: '' });
  };

  return (
    <div className="space-y-5 max-w-7xl mx-auto">
      {/* Header */}
      <div>
        <h1 className="text-xl font-black text-slate-900 tracking-tight">Guest Reviews & Sentiment Analytics</h1>
        <p className="text-xs text-slate-500">Monitor dining feedback, respond to customer reviews, and address kitchen service complaints</p>
      </div>

      {/* Analytics KPI Row */}
      <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
        <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm flex items-center justify-between">
          <div>
            <p className="text-[11px] font-bold text-slate-500 uppercase">Average Rating</p>
            <div className="flex items-center gap-1.5 mt-1">
              <span className="text-3xl font-black text-slate-950">{avgRating}</span>
              <div className="flex text-amber-500">
                {[1, 2, 3, 4, 5].map((s) => (
                  <Star key={s} className="w-4 h-4 fill-amber-500" />
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm">
          <p className="text-[11px] font-bold text-slate-500 uppercase">Total Feedback</p>
          <h3 className="text-2xl font-black text-slate-950 mt-1">{reviews.length} Verified Reviews</h3>
          <span className="text-xs text-slate-400">From QR checkout & POS</span>
        </div>

        <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm">
          <p className="text-[11px] font-bold text-slate-500 uppercase">Positive Reviews</p>
          <h3 className="text-2xl font-black text-emerald-700 mt-1">{positiveCount} (75%)</h3>
          <span className="text-xs text-emerald-600 font-medium">4 & 5-star ratings</span>
        </div>

        <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm">
          <p className="text-[11px] font-bold text-slate-500 uppercase">Service Complaints</p>
          <h3 className="text-2xl font-black text-rose-700 mt-1">{negativeCount} Needs Action</h3>
          <span className="text-xs text-rose-600 font-medium">Addressed by manager</span>
        </div>
      </div>

      {/* Filter Tabs */}
      <div className="flex items-center gap-2">
        <button
          onClick={() => setRatingFilter('ALL')}
          className={`px-3 py-1.5 rounded-lg text-xs font-bold transition ${
            ratingFilter === 'ALL'
              ? 'bg-slate-900 text-white'
              : 'bg-white text-slate-700 border border-slate-200 hover:bg-slate-50'
          }`}
        >
          All Ratings ({reviews.length})
        </button>
        {[5, 4, 3, 2, 1].map((r) => (
          <button
            key={r}
            onClick={() => setRatingFilter(r)}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold transition flex items-center gap-1 ${
              ratingFilter === r
                ? 'bg-amber-600 text-white'
                : 'bg-white text-slate-700 border border-slate-200 hover:bg-slate-50'
            }`}
          >
            <span>{r}</span>
            <Star className="w-3 h-3 fill-current" />
          </button>
        ))}
      </div>

      {/* Reviews List */}
      <div className="space-y-4">
        {filteredReviews.map((rev) => (
          <div key={rev.id} className="bg-white rounded-2xl p-5 border border-slate-200 shadow-sm space-y-3">
            <div className="flex items-start justify-between">
              <div>
                <div className="flex items-center gap-2">
                  <span className="font-bold text-sm text-slate-900">{rev.customerName}</span>
                  <span className="text-xs text-slate-400 font-mono">Order {rev.orderNumber}</span>
                  <span className="text-[11px] text-slate-400">• {rev.date}</span>
                </div>
                <div className="flex items-center gap-1 mt-1 text-amber-500">
                  {Array.from({ length: rev.rating }).map((_, i) => (
                    <Star key={i} className="w-3.5 h-3.5 fill-amber-500" />
                  ))}
                </div>
              </div>

              <span
                className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                  rev.sentiment === 'POSITIVE'
                    ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                    : 'bg-rose-50 text-rose-700 border border-rose-200'
                }`}
              >
                {rev.sentiment}
              </span>
            </div>

            <p className="text-xs text-slate-700 leading-relaxed font-medium">"{rev.comment}"</p>

            {/* Ordered items pill list */}
            <div className="flex flex-wrap gap-1">
              {rev.orderedDishes.map((dish, idx) => (
                <span key={idx} className="bg-slate-100 text-slate-700 text-[10px] font-semibold px-2 py-0.5 rounded">
                  {dish}
                </span>
              ))}
            </div>

            {/* Restaurant Response or Reply Box */}
            {rev.response ? (
              <div className="p-3 bg-amber-50/60 rounded-xl border border-amber-200/80 text-xs space-y-1">
                <div className="flex items-center gap-1.5 text-amber-900 font-bold text-[11px]">
                  <CornerDownRight className="w-3.5 h-3.5 text-amber-600" />
                  <span>Restaurant Owner Response:</span>
                </div>
                <p className="text-slate-800 text-xs pl-5">{rev.response}</p>
              </div>
            ) : (
              <div className="pt-2 border-t border-slate-100 flex gap-2">
                <input
                  type="text"
                  placeholder="Write a professional reply to guest..."
                  value={replyText[rev.id] || ''}
                  onChange={(e) => setReplyText({ ...replyText, [rev.id]: e.target.value })}
                  className="flex-1 px-3 py-1.5 text-xs bg-slate-50 border border-slate-300 rounded-lg text-slate-900"
                />
                <button
                  onClick={() => handleSendReply(rev.id)}
                  className="px-3 py-1.5 bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs rounded-lg flex items-center gap-1"
                >
                  <Send className="w-3 h-3" /> Reply
                </button>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};
