import { useState } from 'react';
import { Outlet, NavLink, useNavigate } from 'react-router-dom';
import {
  LayoutDashboard, FileText, Bot, Activity, AlertTriangle,
  Database, LogOut, Search, Bell, BrainCircuit, MessageSquare,
  BarChart2, Eye, TrendingUp, Table2, FileBarChart, Settings, ShieldCheck, Menu, X
} from 'lucide-react';
import FloatingStatusAgent from '../components/FloatingStatusAgent';

const navItems = [
  { to: '/dashboard', icon: <LayoutDashboard size={18} />, label: 'Dashboard' },
  { to: '/projects', icon: <Database size={18} />, label: 'Projects' },
  { to: '/chat', icon: <MessageSquare size={18} />, label: 'AI Chat' },
  { to: '/documents', icon: <FileText size={18} />, label: 'Documents' },
  { to: '/datasets', icon: <Table2 size={18} />, label: 'Datasets' },
  { to: '/analytics', icon: <BarChart2 size={18} />, label: 'Analytics' },
  { to: '/sql', icon: <Database size={18} />, label: 'NL → SQL' },
  { to: '/ml-studio', icon: <Activity size={18} />, label: 'ML Studio' },
  { to: '/models', icon: <BrainCircuit size={18} />, label: 'Models' },
  { to: '/predictions', icon: <TrendingUp size={18} />, label: 'Predictions' },
  { to: '/forecasting', icon: <TrendingUp size={18} />, label: 'Forecasting' },
  { to: '/anomalies', icon: <AlertTriangle size={18} />, label: 'Anomalies' },
  { to: '/vision', icon: <Eye size={18} />, label: 'Vision' },
  { to: '/agents', icon: <Bot size={18} />, label: 'Agents' },
  { to: '/reports', icon: <FileBarChart size={18} />, label: 'Reports' },
  { to: '/alerts', icon: <Bell size={18} />, label: 'Alerts' },
  { to: '/admin', icon: <ShieldCheck size={18} />, label: 'Admin' },
  { to: '/settings', icon: <Settings size={18} />, label: 'Settings' },
];

export default function MainLayout() {
  const navigate = useNavigate();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleLogout = () => {
    localStorage.removeItem('nexus_token');
    navigate('/login');
  };

  const navContent = (
    <>
      {/* Logo */}
      <div className="p-5 border-b border-gray-800 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <BrainCircuit className="text-blue-400 shrink-0" size={28} aria-hidden="true" />
          <div aria-label="NEXUS-AI Intelligence Platform">
            <h1 className="text-lg font-bold tracking-wide text-white">NEXUS-AI</h1>
            <p className="text-xs text-gray-400">Intelligence Platform</p>
          </div>
        </div>
        <button 
          onClick={() => setMobileMenuOpen(false)}
          className="lg:hidden text-gray-400 hover:text-white p-1"
          aria-label="Close menu"
        >
          <X size={20} />
        </button>
      </div>

      {/* Nav */}
      <nav className="flex-1 overflow-y-auto p-3 space-y-1" aria-label="Main Navigation">
        {navItems.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            aria-label={item.label}
            onClick={() => setMobileMenuOpen(false)}
            className={({ isActive }) =>
              `flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                isActive
                  ? 'bg-blue-600 text-white'
                  : 'text-gray-400 hover:bg-gray-800 hover:text-white'
              }`
            }
          >
            <div aria-hidden="true">{item.icon}</div>
            {item.label}
          </NavLink>
        ))}
      </nav>

      {/* Logout */}
      <div className="p-3 border-t border-gray-800">
        <button
          onClick={handleLogout}
          aria-label="Logout securely"
          className="flex items-center gap-3 px-3 py-2.5 w-full rounded-lg text-sm text-gray-400 hover:bg-red-900/30 hover:text-red-400 transition-colors focus:outline-none focus:ring-2 focus:ring-red-500"
        >
          <LogOut size={18} aria-hidden="true" /> Logout
        </button>
      </div>
    </>
  );

  return (
    <div className="flex h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-indigo-900 overflow-hidden relative">
      {/* Sidebar - Desktop */}
      <aside className="w-64 bg-gray-900 text-white flex flex-col shrink-0 lg:flex hidden">
        {navContent}
      </aside>

      {/* Sidebar Overlay Drawer - Mobile/Android/iOS */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 bg-black/60 z-50 lg:hidden flex">
          <div className="w-64 bg-gray-900 text-white flex flex-col h-full animate-slide-in">
            {navContent}
          </div>
          <div className="flex-1" onClick={() => setMobileMenuOpen(false)} />
        </div>
      )}

      {/* Main Container */}
      <div className="flex-1 flex flex-col overflow-hidden w-full">
        {/* Top Bar */}
        <header className="h-16 bg-slate-800/80 backdrop-blur-md border-b border-slate-700/60 flex items-center justify-between px-4 lg:px-6 shrink-0" role="banner">
          <div className="flex items-center gap-3 flex-1 min-w-0">
            {/* Hamburger Button for Mobile */}
            <button
              onClick={() => setMobileMenuOpen(true)}
              className="lg:hidden text-slate-300 hover:text-white p-2 focus:outline-none focus:ring-2 focus:ring-blue-500 rounded-lg shrink-0"
              aria-label="Open navigation menu"
            >
              <Menu size={22} />
            </button>

            {/* Global Search (Adaptive Layout) */}
            <div className="flex items-center gap-2 bg-slate-700/60 px-3 py-2 rounded-lg max-w-xs md:max-w-sm w-full focus-within:ring-2 focus-within:ring-blue-500 focus-within:bg-slate-700 transition-colors">
              <Search size={16} className="text-slate-400 shrink-0" aria-hidden="true" />
              <input
                type="text"
                placeholder="Search..."
                className="bg-transparent text-sm outline-none w-full text-slate-100 placeholder-slate-400"
                aria-label="Global search"
              />
            </div>
          </div>

          <div className="flex items-center gap-2 lg:gap-4 shrink-0">
            <button className="relative p-2 text-slate-400 hover:text-white focus:outline-none focus:ring-2 focus:ring-blue-500 rounded-full" aria-label="View notifications, 1 unread">
              <Bell size={20} aria-hidden="true" />
              <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full" aria-hidden="true" />
            </button>
            <div className="flex items-center gap-2 pl-2 lg:pl-4 border-l border-slate-600">
              <div className="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center text-white text-sm font-bold shadow-sm shrink-0">
                A
              </div>
              <span className="text-sm font-medium text-slate-200 hidden sm:inline">Admin</span>
            </div>
          </div>
        </header>

        {/* Page Content */}
        <main className="flex-1 overflow-y-auto p-4 lg:p-6 w-full">
          <Outlet />
        </main>
      </div>
      <FloatingStatusAgent />
    </div>
  );
}
