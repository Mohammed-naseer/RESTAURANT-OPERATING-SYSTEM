import React from 'react';
import { NavLink, useNavigate, useLocation } from 'react-router-dom';
import { 
  LayoutDashboard, 
  UtensilsCrossed, 
  ChefHat, 
  Grid3X3, 
  BookOpen, 
  Receipt, 
  Boxes, 
  Truck,
  TrendingDown, 
  Users, 
  BarChart3, 
  Sparkles, 
  TicketPercent,
  Star,
  Bell,
  Settings, 
  QrCode,
  Volume2,
  VolumeX,
  ChevronDown,
  Building2,
  ExternalLink
} from 'lucide-react';
import { useRestaurantStore } from '../store/restaurantStore';
import { Role } from '../types';
import { RESTAURANT_INFO } from '../data/menuData';

export const AdminLayout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { currentRole, setCurrentRole, soundEnabled, setSoundEnabled, notifications, dismissNotification } = useRestaurantStore();
  const [showRoleMenu, setShowRoleMenu] = React.useState(false);
  const [showNotifications, setShowNotifications] = React.useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  interface NavItem {
    label: string;
    path: string;
    icon: React.ComponentType<{ className?: string }>;
    roles: string[];
    badge?: string;
  }

  // 17 Complete Sidebar Navigation Links as mandated
  const navItems: NavItem[] = [
    { label: 'Dashboard', path: '/admin/dashboard', icon: LayoutDashboard, roles: ['OWNER', 'MANAGER', 'CASHIER'] },
    { label: 'Orders', path: '/admin/orders', icon: UtensilsCrossed, roles: ['OWNER', 'MANAGER', 'CASHIER', 'WAITER'] },
    { label: 'Kitchen', path: '/admin/kitchen', icon: ChefHat, roles: ['OWNER', 'MANAGER', 'KITCHEN'] },
    { label: 'Tables', path: '/admin/tables', icon: Grid3X3, roles: ['OWNER', 'MANAGER', 'CASHIER', 'WAITER'] },
    { label: 'Menu', path: '/admin/menu', icon: BookOpen, roles: ['OWNER', 'MANAGER'] },
    { label: 'Billing', path: '/admin/billing', icon: Receipt, roles: ['OWNER', 'MANAGER', 'CASHIER'] },
    { label: 'Inventory', path: '/admin/inventory', icon: Boxes, roles: ['OWNER', 'MANAGER'] },
    { label: 'Suppliers', path: '/admin/suppliers', icon: Truck, roles: ['OWNER', 'MANAGER'] },
    { label: 'Expenses', path: '/admin/expenses', icon: TrendingDown, roles: ['OWNER', 'MANAGER'] },
    { label: 'Customers', path: '/admin/customers', icon: Users, roles: ['OWNER', 'MANAGER'] },
    { label: 'Staff', path: '/admin/staff', icon: Users, roles: ['OWNER', 'MANAGER'] },
    { label: 'Analytics', path: '/admin/analytics', icon: BarChart3, roles: ['OWNER', 'MANAGER'] },
    { label: 'AI Business Advisor', path: '/admin/ai-advisor', icon: Sparkles, roles: ['OWNER', 'MANAGER'], badge: 'AI' },
    { label: 'Offers', path: '/admin/offers', icon: TicketPercent, roles: ['OWNER', 'MANAGER'] },
    { label: 'Reviews', path: '/admin/reviews', icon: Star, roles: ['OWNER', 'MANAGER'] },
    { label: 'Notifications', path: '/admin/notifications', icon: Bell, roles: ['OWNER', 'MANAGER', 'CASHIER'] },
    { label: 'Settings', path: '/admin/settings', icon: Settings, roles: ['OWNER'] },
  ];

  const roleOptions: Role[] = ['OWNER', 'MANAGER', 'CASHIER', 'WAITER', 'KITCHEN'];

  const filteredNav = navItems.filter((item) => item.roles.includes(currentRole));

  const getPageTitle = () => {
    const p = location.pathname;
    const matched = navItems.find((n) => n.path === p);
    return matched ? matched.label : 'Restaurant OS';
  };

  return (
    <div className="flex h-screen bg-slate-100 text-slate-900 font-sans overflow-hidden">
      {/* High-Contrast Compact Sidebar */}
      <aside className="w-60 bg-slate-950 text-slate-200 flex flex-col border-r border-slate-800 shrink-0 select-none">
        {/* Brand Header */}
        <div className="p-4 border-b border-slate-800 flex items-center justify-between">
          <div>
            <h1 className="font-extrabold text-sm text-white tracking-wider uppercase">
              {RESTAURANT_INFO.name.split(' ')[0]} {RESTAURANT_INFO.name.split(' ')[1]}
            </h1>
            <p className="text-[11px] text-amber-400 font-semibold">Cafe & Restaurant</p>
          </div>
          <span className="text-[10px] bg-slate-800 text-slate-300 font-mono px-1.5 py-0.5 rounded border border-slate-700">
            #001
          </span>
        </div>

        {/* Quick Launch QR Link */}
        <div className="px-3 pt-2 pb-1">
          <button
            onClick={() => navigate('/order/T04')}
            className="w-full flex items-center justify-between px-3 py-1.5 rounded-lg bg-slate-900 hover:bg-slate-800 text-xs text-amber-300 border border-slate-700 transition"
          >
            <span className="flex items-center gap-2 font-semibold">
              <QrCode className="w-3.5 h-3.5 text-amber-400" />
              Customer QR Order
            </span>
            <span className="text-[10px] bg-amber-500/20 text-amber-300 px-1.5 py-0.2 rounded font-bold">T04</span>
          </button>
        </div>

        {/* Scrollable Navigation List */}
        <nav className="flex-1 px-2 py-1 space-y-0.5 overflow-y-auto custom-scrollbar">
          {filteredNav.map((item) => {
            const Icon = item.icon;
            const isActive = location.pathname === item.path;
            return (
              <NavLink
                key={item.path}
                to={item.path}
                className={`flex items-center justify-between px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors ${
                  isActive
                    ? 'bg-slate-800 text-white border-l-4 border-amber-500 font-bold'
                    : 'text-slate-300 hover:bg-slate-800/80 hover:text-white'
                }`}
              >
                <div className="flex items-center gap-2.5">
                  <Icon className={`w-4 h-4 ${isActive ? 'text-amber-400' : 'text-slate-400'}`} />
                  <span>{item.label}</span>
                </div>
                {item.badge && (
                  <span className="text-[10px] font-bold px-1.5 py-0.2 rounded bg-amber-500 text-slate-950">
                    {item.badge}
                  </span>
                )}
              </NavLink>
            );
          })}
        </nav>

        {/* Super Admin Switcher & Role Simulator */}
        <div className="p-3 border-t border-slate-800 bg-slate-950 space-y-2">
          {/* Link to Super Admin Platform */}
          <button
            onClick={() => navigate('/super-admin')}
            className="w-full flex items-center justify-between px-2.5 py-1.5 rounded-lg bg-slate-900 hover:bg-slate-800 text-[11px] text-slate-300 border border-slate-800 transition"
          >
            <span className="flex items-center gap-1.5 font-medium text-slate-300">
              <Building2 className="w-3.5 h-3.5 text-indigo-400" />
              Super Admin Multi-Tenant
            </span>
            <ExternalLink className="w-3 h-3 text-slate-500" />
          </button>

          {/* Role selector dropdown */}
          <div className="relative">
            <button
              onClick={() => setShowRoleMenu(!showRoleMenu)}
              className="w-full flex items-center justify-between p-2 rounded-lg bg-slate-900 hover:bg-slate-850 border border-slate-800 text-left transition"
            >
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-amber-400" />
                <p className="text-xs font-bold text-white capitalize">
                  {currentRole.toLowerCase()} Role
                </p>
              </div>
              <ChevronDown className="w-3.5 h-3.5 text-slate-400" />
            </button>

            {showRoleMenu && (
              <div className="absolute bottom-full left-0 w-full mb-1 bg-slate-900 border border-slate-700 rounded-lg shadow-2xl py-1 z-50">
                <p className="px-3 py-1 text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                  Switch Permission View
                </p>
                {roleOptions.map((role) => (
                  <button
                    key={role}
                    onClick={() => {
                      setCurrentRole(role);
                      setShowRoleMenu(false);
                    }}
                    className={`w-full text-left px-3 py-1.5 text-xs hover:bg-slate-800 transition flex items-center justify-between ${
                      currentRole === role ? 'text-amber-400 font-bold bg-slate-800' : 'text-slate-300'
                    }`}
                  >
                    <span>{role}</span>
                    {currentRole === role && <span className="w-1.5 h-1.5 rounded-full bg-amber-400" />}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
      </aside>

      {/* Main App Container */}
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden bg-slate-100">
        {/* Crisp Top Bar */}
        <header className="h-14 bg-white border-b border-slate-200 px-6 flex items-center justify-between shrink-0 shadow-sm z-10">
          <div className="flex items-center gap-3">
            <h2 className="text-base font-extrabold text-slate-900 tracking-tight">
              {getPageTitle()}
            </h2>
            <span className="text-xs text-slate-400 font-medium hidden md:inline">
              • {RESTAURANT_INFO.name}
            </span>
          </div>

          {/* Right Top Status */}
          <div className="flex items-center gap-4 text-xs font-semibold">
            <span className="inline-flex items-center gap-1.5 text-emerald-700 bg-emerald-50 border border-emerald-200 px-2.5 py-1 rounded-md font-bold">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              Restaurant Online
            </span>

            <span className="text-slate-600 hidden sm:inline">
              Shift: <strong className="text-slate-900">Dinner Service</strong>
            </span>

            {/* Audio Cue Button */}
            <button
              onClick={() => setSoundEnabled(!soundEnabled)}
              title={soundEnabled ? 'Kitchen Buzzer On' : 'Buzzer Muted'}
              className="p-1.5 rounded-md hover:bg-slate-100 text-slate-600 transition"
            >
              {soundEnabled ? <Volume2 className="w-4 h-4 text-amber-600" /> : <VolumeX className="w-4 h-4 text-slate-400" />}
            </button>

            {/* Notification Bell */}
            <div className="relative">
              <button
                onClick={() => setShowNotifications(!showNotifications)}
                className="p-1.5 rounded-md hover:bg-slate-100 text-slate-700 relative transition"
              >
                <Bell className="w-4 h-4" />
                {notifications.length > 0 && (
                  <span className="absolute top-1 right-1 w-2 h-2 rounded-full bg-rose-600" />
                )}
              </button>

              {showNotifications && (
                <div className="absolute right-0 mt-2 w-80 bg-white border border-slate-300 rounded-xl shadow-2xl p-3 z-50">
                  <div className="flex items-center justify-between pb-2 border-b border-slate-100">
                    <span className="text-xs font-bold text-slate-900">Live Alerts</span>
                    <span className="text-[10px] text-slate-500">{notifications.length} unread</span>
                  </div>
                  <div className="mt-2 max-h-60 overflow-y-auto space-y-1.5">
                    {notifications.length === 0 ? (
                      <p className="text-xs text-slate-400 py-3 text-center">No alerts</p>
                    ) : (
                      notifications.map((n) => (
                        <div key={n.id} className="p-2 rounded bg-slate-50 text-xs flex items-start justify-between gap-1 border border-slate-200">
                          <div>
                            <p className="font-semibold text-slate-800">{n.message}</p>
                            <span className="text-[10px] text-slate-400">{n.time}</span>
                          </div>
                          <button onClick={() => dismissNotification(n.id)} className="text-slate-400 hover:text-slate-700">✕</button>
                        </div>
                      ))
                    )}
                  </div>
                </div>
              )}
            </div>

            {/* User Avatar */}
            <div className="flex items-center gap-2 pl-2 border-l border-slate-200">
              <div className="w-7 h-7 rounded-full bg-slate-900 text-white flex items-center justify-center font-bold text-xs">
                N
              </div>
              <span className="font-bold text-slate-900 hidden sm:inline">Naseer (Owner)</span>
            </div>
          </div>
        </header>

        {/* Main Body Content */}
        <main className="flex-1 overflow-y-auto p-5 md:p-6 custom-scrollbar">
          {children}
        </main>
      </div>
    </div>
  );
};
