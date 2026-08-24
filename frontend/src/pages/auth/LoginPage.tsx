import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  Eye, 
  EyeOff, 
  Lock, 
  Mail, 
  ArrowRight, 
  CheckCircle2, 
  AlertCircle,
  ShieldCheck,
  Building2,
  UtensilsCrossed
} from 'lucide-react';
import { useAuthStore, DEMO_USERS } from '../../store/authStore';

export const LoginPage: React.FC = () => {
  const [email, setEmail] = useState('owner@zaikajung.com');
  const [password, setPassword] = useState('password123');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const { login } = useAuthStore();
  const navigate = useNavigate();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setErrorMessage('');

    try {
      const res = await login(email, password);
      if (res.success && res.role) {
        // Strict role-based redirect
        switch (res.role) {
          case 'SUPER_ADMIN':
            navigate('/super-admin/dashboard');
            break;
          case 'RESTAURANT_ADMIN':
          case 'MANAGER':
            navigate('/admin/dashboard');
            break;
          case 'CASHIER':
            navigate('/cashier');
            break;
          case 'WAITER':
            navigate('/waiter');
            break;
          case 'KITCHEN':
            navigate('/kitchen');
            break;
          default:
            navigate('/admin/dashboard');
        }
      } else {
        setErrorMessage(res.error || 'Authentication failed. Please verify credentials.');
      }
    } catch (err) {
      setErrorMessage('Network error connecting to authentication service.');
    } finally {
      setLoading(false);
    }
  };

  const handleQuickDemoFill = (demoEmail: string) => {
    setEmail(demoEmail);
    setPassword('demoPass123');
    setErrorMessage('');
  };

  return (
    <div className="min-h-screen bg-slate-950 flex flex-col justify-center py-12 sm:px-6 lg:px-8 text-slate-100 font-sans">
      <div className="sm:mx-auto sm:w-full sm:max-w-md text-center">
        {/* Brand Logo & Title */}
        <div className="w-14 h-14 rounded-2xl bg-gradient-to-tr from-amber-600 to-orange-500 flex items-center justify-center font-black text-2xl text-slate-950 mx-auto shadow-xl shadow-amber-500/20">
          Z
        </div>
        <h1 className="mt-4 text-2xl font-black tracking-tight text-white uppercase">
          Zaika Jung
        </h1>
        <p className="text-xs font-semibold text-amber-400 mt-0.5">
          Restaurant Operations & Management Platform
        </p>
      </div>

      <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md px-4 sm:px-0">
        <div className="bg-slate-900 py-8 px-6 sm:px-8 shadow-2xl rounded-2xl border border-slate-800 space-y-6">
          <form onSubmit={handleLogin} className="space-y-4">
            {errorMessage && (
              <div className="p-3 rounded-xl bg-rose-950/80 border border-rose-800 text-rose-300 text-xs flex items-center gap-2">
                <AlertCircle className="w-4 h-4 shrink-0" />
                <span>{errorMessage}</span>
              </div>
            )}

            <div>
              <label className="block text-xs font-bold text-slate-300 uppercase tracking-wider mb-1.5">
                Staff Email Address
              </label>
              <div className="relative">
                <Mail className="w-4 h-4 text-slate-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="email"
                  required
                  placeholder="name@zaikajung.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full pl-10 pr-4 py-2.5 bg-slate-950 border border-slate-800 rounded-xl text-xs text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent transition"
                />
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label className="block text-xs font-bold text-slate-300 uppercase tracking-wider">
                  Terminal Password / PIN
                </label>
                <button
                  type="button"
                  onClick={() => alert('Password recovery: Please contact your Restaurant Owner or Platform Administrator to reset terminal credentials.')}
                  className="text-[11px] font-semibold text-amber-400 hover:text-amber-300"
                >
                  Forgot PIN?
                </button>
              </div>
              <div className="relative">
                <Lock className="w-4 h-4 text-slate-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type={showPassword ? 'text' : 'password'}
                  required
                  placeholder="Enter secret PIN or password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full pl-10 pr-10 py-2.5 bg-slate-950 border border-slate-800 rounded-xl text-xs text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent transition"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-500 hover:text-slate-300"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 bg-amber-500 hover:bg-amber-600 disabled:opacity-50 text-slate-950 font-black text-xs uppercase tracking-wider rounded-xl shadow-lg shadow-amber-500/20 transition flex items-center justify-center gap-2 mt-2"
            >
              {loading ? (
                <span className="w-4 h-4 border-2 border-slate-950 border-t-transparent rounded-full animate-spin" />
              ) : (
                <>
                  <span>Authenticate & Open Terminal</span>
                  <ArrowRight className="w-4 h-4" />
                </>
              )}
            </button>
          </form>

          {/* Role Preset Fast-Switcher for Pair Programming Testing */}
          <div className="pt-4 border-t border-slate-800 space-y-2">
            <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400 text-center">
              Testing Credential Presets
            </p>
            <div className="grid grid-cols-2 gap-1.5 text-[11px]">
              <button
                type="button"
                onClick={() => handleQuickDemoFill('admin@platform.com')}
                className="p-1.5 rounded-lg bg-slate-950 hover:bg-slate-800 border border-slate-800 text-indigo-300 font-medium text-left truncate"
              >
                👑 Super Admin
              </button>
              <button
                type="button"
                onClick={() => handleQuickDemoFill('owner@zaikajung.com')}
                className="p-1.5 rounded-lg bg-slate-950 hover:bg-slate-800 border border-slate-800 text-amber-300 font-medium text-left truncate"
              >
                🏢 Restaurant Admin
              </button>
              <button
                type="button"
                onClick={() => handleQuickDemoFill('cashier@zaikajung.com')}
                className="p-1.5 rounded-lg bg-slate-950 hover:bg-slate-800 border border-slate-800 text-emerald-300 font-medium text-left truncate"
              >
                🧾 Cashier POS
              </button>
              <button
                type="button"
                onClick={() => handleQuickDemoFill('waiter@zaikajung.com')}
                className="p-1.5 rounded-lg bg-slate-950 hover:bg-slate-800 border border-slate-800 text-blue-300 font-medium text-left truncate"
              >
                🍽️ Waiter Floor
              </button>
              <button
                type="button"
                onClick={() => handleQuickDemoFill('kitchen@zaikajung.com')}
                className="p-1.5 rounded-lg bg-slate-950 hover:bg-slate-800 border border-slate-800 text-orange-300 font-medium text-left truncate col-span-2"
              >
                👨‍🍳 Kitchen Head Chef (KDS)
              </button>
            </div>
          </div>
        </div>

        <p className="mt-6 text-center text-xs text-slate-500">
          Guests ordering food?{' '}
          <a href="/order/T04" className="text-amber-400 font-bold hover:underline">
            Scan Table QR Code here (No login required)
          </a>
        </p>
      </div>
    </div>
  );
};
