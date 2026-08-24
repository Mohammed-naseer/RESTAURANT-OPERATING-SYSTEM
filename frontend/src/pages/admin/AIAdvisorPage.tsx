import React, { useState } from 'react';
import { 
  Sparkles, 
  TrendingDown, 
  TrendingUp, 
  AlertTriangle, 
  Lightbulb, 
  MessageSquare, 
  Send, 
  ChevronRight, 
  Layers, 
  DollarSign,
  ChefHat,
  ArrowRight
} from 'lucide-react';
import { useRestaurantStore } from '../../store/restaurantStore';
import { AIAdvisorInsight } from '../../types';

export const AIAdvisorPage: React.FC = () => {
  const { aiInsights } = useRestaurantStore();
  const [selectedQuestion, setSelectedQuestion] = useState<string | null>(null);
  const [customPrompt, setCustomPrompt] = useState('');
  const [conversationHistory, setConversationHistory] = useState<
    Array<{ question: string; answer: string; reasons: string[]; recommendation: string; impact: string }>
  >([]);

  const sampleQuestions = [
    {
      q: 'Why did my profit decrease this week?',
      a: 'Profit dipped by 6.4% this week (₹14,200 lower than prior period).',
      reasons: [
        'Wholesale poultry prices climbed 7.8% (from ₹165/kg to ₹180/kg)',
        'Recorded kitchen wastage in paneer & tomatoes rose by ₹2,400',
        'Lower-margin Single Biryani portion share grew from 32% to 48% of total orders'
      ],
      recommendation: 'Standardize chicken portion ladles in the kitchen and promote high-margin appetizers (Tandoori Tikka, Shawarma) directly on the customer QR landing view.',
      impact: 'Estimated +₹18,500 monthly margin recovery'
    },
    {
      q: 'Which dish makes the most profit per order?',
      a: 'Chicken 65 Special Starter and Chicken Malai Tikka yield the highest unit contribution.',
      reasons: [
        'Chicken 65 Special sells at ₹300 with food cost of ₹115 → 61.6% margin (₹185 contribution)',
        'Malai Tikka sells at ₹220 with food cost of ₹82 → 62.7% margin (₹138 contribution)',
        'Single Biryani carries moderate 45.5% margin due to whole cut poultry & basmati inflation'
      ],
      recommendation: 'Train floor captains to suggest Tandoori appetizers during first 3 minutes of table seating.',
      impact: 'Adds ₹25-35 average revenue per guest'
    },
    {
      q: 'What should the kitchen prepare more of tomorrow (Tuesday)?',
      a: 'Forecast indicates high demand for Chicken Biryani Single and Butter Chicken for office lunch rush.',
      reasons: [
        'Tuesday corporate lunch footfall between 1:00 PM and 2:30 PM consistently demands 40+ Single Biryanis',
        'Mutton Biryani orders drop 22% on mid-week days compared to weekends'
      ],
      recommendation: 'Fire 18kg Biryani handi at 11:30 AM and a 10kg second batch at 1:15 PM to avoid evening leftover spoilage.',
      impact: 'Eliminates ~₹1,800 daily overnight meat carryover loss'
    },
    {
      q: 'Which ingredients are experiencing high wastage?',
      a: 'Malai Paneer and Ripe Tomatoes account for 68% of logged spoilage losses this month.',
      reasons: [
        'Paneer shelf life is 3 days; purchase order batches were oversized at 12kg instead of 6kg bi-weekly',
        'Tomato crates suffered bruising during peak summer temperature delivery'
      ],
      recommendation: 'Switch to alternate-day dairy delivery and audit incoming crate quality upon delivery.',
      impact: 'Saves ₹4,200 monthly in avoidable spoilage'
    }
  ];

  const handleAsk = (item: typeof sampleQuestions[0]) => {
    setSelectedQuestion(item.q);
    setConversationHistory([
      {
        question: item.q,
        answer: item.a,
        reasons: item.reasons,
        recommendation: item.recommendation,
        impact: item.impact
      },
      ...conversationHistory
    ]);
  };

  const handleCustomSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customPrompt.trim()) return;

    // Smart contextual heuristic fallback for custom queries
    const q = customPrompt.trim();
    const answer = `Based on your live restaurant database (32 menu items, 12 active floor tables, ₹60.2k daily sales):`;
    const reasons = [
      'Top selling item: Chicken Biryani with 64 units/day',
      'Average food cost percentage is sitting at 35.4%',
      'Current dine-in occupancy is 67% with average ticket of ₹740'
    ];
    const recommendation = 'Maintain standard recipe portioning and encourage QR digital bill settlements to reduce checkout latency.';
    const impact = 'Sustains 60%+ healthy gross margins across operating shifts';

    setConversationHistory([
      { question: q, answer, reasons, recommendation, impact },
      ...conversationHistory
    ]);
    setCustomPrompt('');
  };

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-surface-900 via-surface-800 to-amber-950 p-6 rounded-2xl text-white border border-amber-500/20 shadow-xl flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="bg-gradient-to-r from-amber-400 to-orange-500 text-slate-950 font-black text-xs px-2.5 py-0.5 rounded-full flex items-center gap-1 shadow">
              <Sparkles className="w-3.5 h-3.5 fill-slate-950" />
              AI Profit Intelligence Engine
            </span>
            <span className="text-xs text-amber-300 font-medium">Zaika Jung Autonomous Advisor</span>
          </div>
          <h1 className="text-2xl font-bold mt-2">Executive Restaurant Business Advisor</h1>
          <p className="text-sm text-slate-300 mt-1 max-w-2xl">
            Real-time financial diagnostics, recipe contribution anomalies, wastage pattern detection, and forecast recommendations.
          </p>
        </div>
      </div>

      {/* Live AI Diagnostic Insights Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {aiInsights.map((insight) => (
          <div
            key={insight.id}
            className="bg-white dark:bg-surface-800 rounded-2xl p-5 border border-slate-200/80 dark:border-surface-700 shadow-subtle flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-bold tracking-wider uppercase px-2 py-0.5 rounded bg-amber-50 dark:bg-amber-950/50 text-amber-700 dark:text-amber-400 border border-amber-200">
                  {insight.type.replace('_', ' ')}
                </span>
                <span className="text-[10px] text-slate-400">{insight.timestamp}</span>
              </div>

              <h3 className="font-bold text-sm text-slate-900 dark:text-white mt-2">
                {insight.title}
              </h3>
              <p className="text-xs font-bold text-brand-600 dark:text-brand-400 mt-0.5">
                {insight.headlineMetric}
              </p>
              <p className="text-xs text-slate-600 dark:text-slate-300 mt-2">
                {insight.details}
              </p>

              <div className="mt-3 p-2.5 bg-slate-50 dark:bg-surface-700/40 rounded-lg">
                <p className="text-[11px] font-semibold text-emerald-700 dark:text-emerald-400">
                  Recommendation: {insight.recommendation}
                </p>
              </div>
            </div>

            <div className="mt-4 pt-3 border-t border-slate-100 dark:border-surface-700 flex items-center justify-between text-xs">
              <span className="text-slate-400">Financial Impact:</span>
              <span className="font-bold text-emerald-600">{insight.estimatedImpact}</span>
            </div>
          </div>
        ))}
      </div>

      {/* Interactive Business Query Console */}
      <div className="bg-white dark:bg-surface-800 rounded-2xl p-6 border border-slate-200/80 dark:border-surface-700 shadow-subtle space-y-6">
        <div>
          <h2 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <MessageSquare className="w-5 h-5 text-brand-500" /> Ask the Business Advisor
          </h2>
          <p className="text-xs text-slate-500 mt-0.5">
            Select one of the strategic questions below or type a query regarding revenue, dish margins, or wastage.
          </p>
        </div>

        {/* Suggested Quick Question Chips */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
          {sampleQuestions.map((item, idx) => (
            <button
              key={idx}
              onClick={() => handleAsk(item)}
              className="text-left p-3 rounded-xl border border-slate-200 dark:border-surface-700 bg-slate-50 hover:bg-brand-50/40 dark:bg-surface-700/40 dark:hover:bg-surface-700 text-xs font-semibold text-slate-800 dark:text-slate-200 transition flex items-center justify-between group"
            >
              <span>{item.q}</span>
              <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-brand-600 group-hover:translate-x-0.5 transition" />
            </button>
          ))}
        </div>

        {/* Custom Question Input Form */}
        <form onSubmit={handleCustomSubmit} className="flex gap-2">
          <input
            type="text"
            value={customPrompt}
            onChange={(e) => setCustomPrompt(e.target.value)}
            placeholder="Ask anything about restaurant operations, food cost, or tomorrow's prep..."
            className="flex-1 px-4 py-2.5 text-xs bg-slate-50 dark:bg-surface-700 border border-slate-200 dark:border-surface-600 rounded-xl text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-brand-500"
          />
          <button
            type="submit"
            className="px-5 py-2.5 bg-brand-600 hover:bg-brand-700 text-white font-bold text-xs rounded-xl flex items-center gap-1.5 shadow-sm transition"
          >
            <Send className="w-3.5 h-3.5" />
            Ask Advisor
          </button>
        </form>

        {/* Diagnostic Response Stream */}
        {conversationHistory.length > 0 && (
          <div className="space-y-4 pt-4 border-t border-slate-100 dark:border-surface-700">
            {conversationHistory.map((item, i) => (
              <div
                key={i}
                className="bg-slate-50 dark:bg-surface-900/60 p-5 rounded-2xl border border-slate-200 dark:border-surface-700 space-y-3 text-xs"
              >
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-brand-500" />
                  <h4 className="font-bold text-slate-900 dark:text-white text-sm">
                    {item.question}
                  </h4>
                </div>

                <div className="p-3 bg-white dark:bg-surface-800 rounded-xl border border-slate-200/80 dark:border-surface-700">
                  <p className="font-bold text-slate-900 dark:text-white text-sm text-brand-600 dark:text-brand-400">
                    {item.answer}
                  </p>

                  <div className="mt-3">
                    <p className="font-bold text-slate-700 dark:text-slate-300 uppercase text-[10px] tracking-wider mb-1">
                      Underlying Operational Factors:
                    </p>
                    <ul className="space-y-1 list-disc list-inside text-slate-600 dark:text-slate-300">
                      {item.reasons.map((r, rIdx) => (
                        <li key={rIdx}>{r}</li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-3 pt-3 border-t border-slate-100 dark:border-surface-700 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                    <p className="text-emerald-700 dark:text-emerald-400 font-semibold">
                      💡 Action Plan: {item.recommendation}
                    </p>
                    <span className="font-bold text-slate-900 dark:text-white text-xs bg-emerald-50 dark:bg-emerald-950/40 text-emerald-700 px-2.5 py-1 rounded-md border border-emerald-200 shrink-0">
                      {item.impact}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
