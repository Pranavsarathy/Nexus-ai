import { useState, useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';
import { Bot, X, Send, Activity, Database, AlertTriangle, Cpu, Sparkles, RefreshCw } from 'lucide-react';

interface AgentMessage {
  id: number;
  role: 'user' | 'agent';
  text: string;
  meta?: string;
}

interface AppSnapshot {
  system_status: string;
  backend_api: string;
  database: string;
  registered_users: number;
  datasets: number;
  documents: number;
  ml_models: number;
  deployed_models: number;
  best_accuracy: number;
  anomalies: number;
  critical_anomalies: number;
}

export default function FloatingStatusAgent() {
  const location = useLocation();
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [snapshot, setSnapshot] = useState<AppSnapshot | null>(null);
  const [messages, setMessages] = useState<AgentMessage[]>([
    {
      id: 1,
      role: 'agent',
      text: 'Hi! I am the NEXUS-AI Live Status Agent (powered by Groq). Ask me about the current system condition, datasets, models, or anomalies.',
      meta: 'Groq • Ready',
    },
  ]);
  const endRef = useRef<HTMLDivElement>(null);

  const fetchSnapshot = async () => {
    try {
      const res = await fetch('http://localhost:8000/api/agent/snapshot');
      if (res.ok) {
        setSnapshot(await res.json());
      }
    } catch {
      // Keep previous snapshot if offline
    }
  };

  useEffect(() => {
    fetchSnapshot();
    const timer = setInterval(fetchSnapshot, 15000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    if (isOpen) {
      endRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, isOpen]);

  const askAgent = async (customQuestion?: string) => {
    const question = (customQuestion ?? input).trim();
    if (!question || loading) return;

    setMessages(prev => [...prev, { id: Date.now(), role: 'user', text: question }]);
    if (!customQuestion) setInput('');
    setLoading(true);

    try {
      const res = await fetch('http://localhost:8000/api/agent/status', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          question,
          current_route: location.pathname,
        }),
      });
      const data = await res.json();
      if (data.snapshot) setSnapshot(data.snapshot);
      setMessages(prev => [
        ...prev,
        {
          id: Date.now() + 1,
          role: 'agent',
          text: data.reply || 'Unable to retrieve status.',
          meta: `${data.provider || 'Groq'} • ${data.model || 'llama-3.1-8b-instant'} • ${data.latency_ms ?? 0}ms`,
        },
      ]);
    } catch {
      setMessages(prev => [
        ...prev,
        {
          id: Date.now() + 1,
          role: 'agent',
          text: 'Backend API is currently unreachable. Please ensure uvicorn is running on port 8000.',
          meta: 'Offline',
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed bottom-5 right-5 z-50 flex flex-col items-end">
      {/* Expanded Panel */}
      {isOpen && (
        <div className="mb-3 w-80 sm:w-96 bg-slate-900/95 backdrop-blur-xl border border-slate-700/80 rounded-2xl shadow-2xl overflow-hidden flex flex-col max-h-[520px]">
          {/* Header */}
          <div className="px-4 py-3 bg-gradient-to-r from-slate-800 to-indigo-950 border-b border-slate-700/70 flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-lg bg-indigo-500/20 border border-indigo-400/30 flex items-center justify-center text-indigo-300">
                <Bot className="w-4 h-4" />
              </div>
              <div>
                <div className="flex items-center gap-1.5">
                  <span className="text-sm font-semibold text-white">NEXUS Status Agent</span>
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                </div>
                <p className="text-[11px] text-slate-400">Groq LPU • Live App Telemetry</p>
              </div>
            </div>
            <div className="flex items-center gap-1">
              <button
                onClick={fetchSnapshot}
                className="p-1.5 text-slate-400 hover:text-white rounded-lg hover:bg-slate-700/60 transition-colors"
                title="Refresh telemetry"
                aria-label="Refresh telemetry"
              >
                <RefreshCw className="w-3.5 h-3.5" />
              </button>
              <button
                onClick={() => setIsOpen(false)}
                className="p-1.5 text-slate-400 hover:text-white rounded-lg hover:bg-slate-700/60 transition-colors"
                aria-label="Close status agent"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Live Condition Strip */}
          {snapshot && (
            <div className="grid grid-cols-3 gap-1.5 p-2.5 bg-slate-800/60 border-b border-slate-700/60 text-[11px]">
              <div className="bg-slate-900/70 rounded-lg px-2 py-1.5 flex items-center gap-1.5">
                <Activity className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                <span className="text-slate-300 truncate">{snapshot.system_status}</span>
              </div>
              <div className="bg-slate-900/70 rounded-lg px-2 py-1.5 flex items-center gap-1.5">
                <Database className="w-3.5 h-3.5 text-blue-400 shrink-0" />
                <span className="text-slate-300 truncate">{snapshot.datasets} Data • {snapshot.ml_models} ML</span>
              </div>
              <div className="bg-slate-900/70 rounded-lg px-2 py-1.5 flex items-center gap-1.5">
                <AlertTriangle className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                <span className="text-slate-300 truncate">{snapshot.anomalies} Alerts</span>
              </div>
            </div>
          )}

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-3 space-y-2.5 min-h-[200px] max-h-[270px]">
            {messages.map(msg => (
              <div key={msg.id} className={`flex flex-col ${msg.role === 'user' ? 'items-end' : 'items-start'}`}>
                <div
                  className={`max-w-[88%] rounded-xl px-3 py-2 text-xs leading-relaxed whitespace-pre-wrap ${
                    msg.role === 'user'
                      ? 'bg-indigo-600 text-white'
                      : 'bg-slate-800 text-slate-200 border border-slate-700/70'
                  }`}
                >
                  {msg.text}
                </div>
                {msg.meta && (
                  <span className="text-[10px] text-slate-500 mt-1 px-1">{msg.meta}</span>
                )}
              </div>
            ))}
            {loading && (
              <div className="flex items-center gap-2 text-xs text-indigo-300 bg-slate-800/80 border border-slate-700/60 rounded-xl px-3 py-2 w-fit">
                <Sparkles className="w-3.5 h-3.5 animate-spin" />
                <span>Querying Groq...</span>
              </div>
            )}
            <div ref={endRef} />
          </div>

          {/* Quick Prompts */}
          <div className="px-3 py-2 border-t border-slate-800 flex flex-wrap gap-1.5 bg-slate-900/80">
            {[
              { label: 'System Condition', q: 'What is the current condition and health of the application?' },
              { label: 'Data Summary', q: 'Summarize all datasets, documents, and ML models.' },
              { label: 'Anomalies', q: 'Are there any critical anomalies right now?' },
            ].map(item => (
              <button
                key={item.label}
                onClick={() => askAgent(item.q)}
                disabled={loading}
                className="text-[11px] bg-slate-800 hover:bg-slate-700 text-slate-300 border border-slate-700 rounded-md px-2 py-1 transition-colors disabled:opacity-50"
              >
                {item.label}
              </button>
            ))}
          </div>

          {/* Input */}
          <form
            onSubmit={e => {
              e.preventDefault();
              askAgent();
            }}
            className="p-2.5 border-t border-slate-700/70 bg-slate-900 flex items-center gap-2"
          >
            <input
              type="text"
              value={input}
              onChange={e => setInput(e.target.value)}
              placeholder="Ask about app condition or data..."
              className="flex-1 bg-slate-800 text-slate-100 placeholder-slate-400 text-xs rounded-lg px-3 py-2 border border-slate-700 focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
            <button
              type="submit"
              disabled={loading || !input.trim()}
              className="p-2 bg-indigo-600 hover:bg-indigo-500 disabled:opacity-50 text-white rounded-lg transition-colors"
              aria-label="Send question"
            >
              <Send className="w-3.5 h-3.5" />
            </button>
          </form>
        </div>
      )}

      {/* Floating Corner Trigger */}
      <button
        onClick={() => setIsOpen(prev => !prev)}
        className="group flex items-center gap-2.5 bg-gradient-to-r from-indigo-600 to-blue-600 hover:from-indigo-500 hover:to-blue-500 text-white px-4 py-2.5 rounded-full shadow-lg shadow-indigo-950/50 border border-indigo-400/30 transition-all hover:scale-105"
        aria-label="Toggle NEXUS-AI Status Agent"
      >
        <span className="relative flex h-2.5 w-2.5">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
          <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-400" />
        </span>
        <Cpu className="w-4 h-4" />
        <span className="text-xs font-semibold tracking-wide">AI Status Agent</span>
      </button>
    </div>
  );
}
