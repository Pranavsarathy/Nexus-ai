import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer, BarChart, Bar } from 'recharts';
import {
  Database, FileText, Bot, BrainCircuit, AlertTriangle, TrendingUp,
  Activity, CheckCircle, Cpu, Zap, MessageSquare, Eye, ArrowUpRight
} from 'lucide-react';

const activityData = [
  { day: 'Mon', predictions: 40, queries: 24 },
  { day: 'Tue', predictions: 30, queries: 18 },
  { day: 'Wed', predictions: 60, queries: 45 },
  { day: 'Thu', predictions: 80, queries: 67 },
  { day: 'Fri', predictions: 55, queries: 40 },
  { day: 'Sat', predictions: 20, queries: 15 },
  { day: 'Sun', predictions: 35, queries: 28 },
];

const modelData = [
  { name: 'RF', accuracy: 92 },
  { name: 'XGB', accuracy: 89 },
  { name: 'LR', accuracy: 76 },
  { name: 'SVM', accuracy: 84 },
];

const recentActivity = [
  { icon: <Database className="w-4 h-4" />, text: 'sales.csv uploaded and analyzed', time: '2 min ago', color: 'text-blue-400' },
  { icon: <BrainCircuit className="w-4 h-4" />, text: 'ML model trained — Accuracy: 92%', time: '15 min ago', color: 'text-emerald-400' },
  { icon: <AlertTriangle className="w-4 h-4" />, text: '3 anomalies detected in transactions', time: '1 hr ago', color: 'text-amber-400' },
  { icon: <FileText className="w-4 h-4" />, text: 'HR_Policy.pdf ingested into RAG', time: '2 hr ago', color: 'text-purple-400' },
  { icon: <Bot className="w-4 h-4" />, text: 'Agent completed NL→SQL query', time: '3 hr ago', color: 'text-cyan-400' },
];

export default function Dashboard() {
  const navigate = useNavigate();
  const [npuLoad, setNpuLoad] = useState(64);
  const [latencyMs, setLatencyMs] = useState(28);

  useEffect(() => {
    const interval = setInterval(() => {
      setNpuLoad(prev => Math.min(95, Math.max(42, prev + Math.floor(Math.random() * 7) - 3)));
      setLatencyMs(prev => Math.min(48, Math.max(18, prev + Math.floor(Math.random() * 5) - 2)));
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h2 className="text-2xl font-bold text-white tracking-tight">System Overview</h2>
          <p className="text-slate-300 text-sm mt-0.5">Welcome back. Real-time telemetry for NEXUS-AI Chip & Intelligence Platform.</p>
        </div>
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2 bg-slate-800/80 border border-slate-700 text-cyan-300 px-3 py-1.5 rounded-lg text-xs font-mono">
            <Cpu className="w-3.5 h-3.5" />
            <span>NPU: {npuLoad}%</span>
            <span className="text-slate-500">|</span>
            <Zap className="w-3.5 h-3.5 text-amber-400" />
            <span>{latencyMs}ms</span>
          </div>
          <div className="flex items-center gap-2 bg-emerald-500/15 border border-emerald-500/30 text-emerald-300 px-3 py-1.5 rounded-lg text-sm font-medium">
            <CheckCircle className="w-4 h-4" />All Systems Operational
          </div>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <KPICard title="Datasets" value="24" change="+3 this week" icon={<Database className="w-5 h-5" />} color="bg-blue-500" />
        <KPICard title="Documents" value="148" change="+12 today" icon={<FileText className="w-5 h-5" />} color="bg-purple-500" />
        <KPICard title="ML Models" value="7" change="3 deployed" icon={<BrainCircuit className="w-5 h-5" />} color="bg-emerald-500" />
        <KPICard title="Anomalies" value="5" change="2 critical" icon={<AlertTriangle className="w-5 h-5" />} color="bg-rose-500" alert />
      </div>

      {/* Quick Launch Row */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <button
          onClick={() => navigate('/chat')}
          className="group bg-slate-800/70 hover:bg-slate-800 backdrop-blur-md border border-slate-700/60 hover:border-blue-500/50 rounded-xl p-4 text-left transition-all flex items-center justify-between"
        >
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-blue-500/20 text-blue-400 flex items-center justify-center">
              <MessageSquare className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-sm font-semibold text-white">AI Chat Assistant</h4>
              <p className="text-xs text-slate-400">Voice-enabled GPT-4o & Knowledge Base</p>
            </div>
          </div>
          <ArrowUpRight className="w-4 h-4 text-slate-400 group-hover:text-blue-400 transition-colors" />
        </button>

        <button
          onClick={() => navigate('/vision')}
          className="group bg-slate-800/70 hover:bg-slate-800 backdrop-blur-md border border-slate-700/60 hover:border-indigo-500/50 rounded-xl p-4 text-left transition-all flex items-center justify-between"
        >
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-indigo-500/20 text-indigo-400 flex items-center justify-center">
              <Eye className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-sm font-semibold text-white">Vision & Wafer Studio</h4>
              <p className="text-xs text-slate-400">Sobel Edge Detection & Chip Generator</p>
            </div>
          </div>
          <ArrowUpRight className="w-4 h-4 text-slate-400 group-hover:text-indigo-400 transition-colors" />
        </button>

        <button
          onClick={() => navigate('/ml-studio')}
          className="group bg-slate-800/70 hover:bg-slate-800 backdrop-blur-md border border-slate-700/60 hover:border-emerald-500/50 rounded-xl p-4 text-left transition-all flex items-center justify-between"
        >
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-emerald-500/20 text-emerald-400 flex items-center justify-center">
              <Activity className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-sm font-semibold text-white">Auto-ML Studio</h4>
              <p className="text-xs text-slate-400">Train XGBoost, RF & Neural Models</p>
            </div>
          </div>
          <ArrowUpRight className="w-4 h-4 text-slate-400 group-hover:text-emerald-400 transition-colors" />
        </button>
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Activity Chart */}
        <div className="lg:col-span-2 bg-slate-800/70 backdrop-blur-md rounded-xl border border-slate-700/60 p-5 shadow-lg">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-semibold text-white">Weekly Activity</h3>
            <div className="flex items-center gap-4 text-xs text-slate-300">
              <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-blue-500 inline-block" />Predictions</span>
              <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-purple-400 inline-block" />Queries</span>
            </div>
          </div>
          <ResponsiveContainer width="100%" height={220}>
            <AreaChart data={activityData}>
              <defs>
                <linearGradient id="colorPred" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.35} />
                  <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="colorQuery" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#a855f7" stopOpacity={0.35} />
                  <stop offset="95%" stopColor="#a855f7" stopOpacity={0} />
                </linearGradient>
              </defs>
              <XAxis dataKey="day" tick={{ fontSize: 12, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 12, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
              <Tooltip contentStyle={{ background: '#0f172a', border: '1px solid #334155', borderRadius: 8, color: '#fff', fontSize: 12 }} />
              <Area type="monotone" dataKey="predictions" stroke="#3b82f6" strokeWidth={2} fill="url(#colorPred)" />
              <Area type="monotone" dataKey="queries" stroke="#a855f7" strokeWidth={2} fill="url(#colorQuery)" />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        {/* Model Accuracy Chart */}
        <div className="bg-slate-800/70 backdrop-blur-md rounded-xl border border-slate-700/60 p-5 shadow-lg">
          <h3 className="font-semibold text-white mb-4">Model Accuracy</h3>
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={modelData} layout="vertical">
              <XAxis type="number" domain={[0, 100]} tick={{ fontSize: 11, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
              <YAxis type="category" dataKey="name" tick={{ fontSize: 12, fill: '#e2e8f0' }} axisLine={false} tickLine={false} width={35} />
              <Tooltip contentStyle={{ background: '#0f172a', border: '1px solid #334155', borderRadius: 8, color: '#fff', fontSize: 12 }}
                formatter={(v: any) => [`${v}%`, 'Accuracy']} />
              <Bar dataKey="accuracy" fill="#3b82f6" radius={[0, 4, 4, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Recent Activity + System Health */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Recent Activity */}
        <div className="lg:col-span-2 bg-slate-800/70 backdrop-blur-md rounded-xl border border-slate-700/60 p-5 shadow-lg">
          <h3 className="font-semibold text-white mb-4 flex items-center gap-2"><Activity className="w-4 h-4 text-blue-400" />Recent Activity</h3>
          <div className="space-y-2">
            {recentActivity.map((item, i) => (
              <div key={i} className="flex items-start gap-3 p-3 rounded-lg hover:bg-slate-700/50 transition-colors">
                <div className={`mt-0.5 ${item.color}`}>{item.icon}</div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm text-slate-200">{item.text}</p>
                  <p className="text-xs text-slate-400 mt-0.5">{item.time}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* System Health */}
        <div className="bg-slate-800/70 backdrop-blur-md rounded-xl border border-slate-700/60 p-5 shadow-lg">
          <h3 className="font-semibold text-white mb-4 flex items-center gap-2"><TrendingUp className="w-4 h-4 text-emerald-400" />System Health</h3>
          <div className="space-y-3">
            {[
              { label: 'Backend API (FastAPI)', status: 'Online', ok: true },
              { label: 'Database (SQLite)', status: 'Connected', ok: true },
              { label: 'AI Knowledge Engine', status: 'Ready', ok: true },
              { label: 'Web Speech Voice', status: 'Active', ok: true },
            ].map((s, i) => (
              <div key={i} className="flex items-center justify-between py-2 border-b border-slate-700/60 last:border-0">
                <span className="text-sm text-slate-300">{s.label}</span>
                <span className={`text-xs font-medium px-2.5 py-0.5 rounded-full ${s.ok ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30' : 'bg-amber-500/20 text-amber-300'}`}>
                  {s.status}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function KPICard({ title, value, change, icon, color, alert = false }: any) {
  return (
    <div className="bg-slate-800/70 backdrop-blur-md rounded-xl border border-slate-700/60 p-5 shadow-lg">
      <div className="flex items-center justify-between mb-3">
        <span className="text-sm font-medium text-slate-300">{title}</span>
        <div className={`${color} w-9 h-9 rounded-lg flex items-center justify-center text-white shadow-sm`}>{icon}</div>
      </div>
      <p className="text-3xl font-bold text-white">{value}</p>
      <p className={`text-xs mt-1 ${alert ? 'text-rose-400' : 'text-emerald-400'}`}>{change}</p>
    </div>
  );
}
