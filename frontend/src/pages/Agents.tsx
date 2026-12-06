import { useState } from 'react';
import { Bot, Play, PlayCircle, ToggleLeft, Activity, ShieldAlert, Cpu } from 'lucide-react';

interface Agent {
  id: string;
  role: string;
  status: 'idle' | 'executing' | 'error';
  lastAction: string;
}

export default function Agents() {
  const [agents, setAgents] = useState<Agent[]>([
    { id: '1', role: 'Supervisory Planning Agent', status: 'idle', lastAction: 'Routed analysis to SQL Worker Agent.' },
    { id: '2', role: 'Database Access (SQL) Worker', status: 'executing', lastAction: 'Querying table `wafer_batches`' },
    { id: '3', role: 'Forecasting Analytics Worker', status: 'idle', lastAction: 'Prophet Model training initialized.' },
  ]);

  const [logs, setLogs] = useState<string[]>([
    '[Supervisor] Received task: Query anomaly yields on Nexus Chip A1 and forecast future trend.',
    '[Supervisor] Task broken down into (1) Database extraction, (2) Forecasting projection.',
    '[SQL Agent] Generating SQL dialect...',
    '[SQL Agent] Executing query against PostgreSQL cluster...',
  ]);

  const runAgent = (id: string) => {
    setAgents(prev => prev.map(a => a.id === id ? { ...a, status: 'executing', lastAction: 'Thinking...' } : a));
    setLogs(prev => [...prev, `[Agent] Direct manual trigger executed on Agent ID ${id}...`]);
    setTimeout(() => {
      setAgents(prev => prev.map(a => a.id === id ? { ...a, status: 'idle', lastAction: 'Task evaluation completed.' } : a));
      setLogs(prev => [...prev, `[Agent] Task successfully evaluated by Agent ID ${id}.`]);
    }, 50);
  };

  return (
    <div className="h-[calc(100vh-6rem)] flex flex-col gap-6">
      {/* Header */}
      <div className="bg-white p-5 rounded-xl border border-gray-200 shadow-sm shrink-0">
        <h2 className="text-xl font-bold text-gray-800 flex items-center gap-2">
          <Bot className="w-5 h-5 text-blue-600" />
          Autonomous Multi-Agent Orchestrator
        </h2>
        <p className="text-sm text-gray-500 mt-1">Monitor hierarchical worker processes executing complex reasoning traces.</p>
      </div>

      <div className="flex-1 flex gap-6 min-h-0">
        {/* Left Column: Agents */}
        <div className="w-96 bg-white rounded-xl border border-gray-200 p-4 shadow-sm flex flex-col overflow-y-auto shrink-0 space-y-4">
          <h3 className="font-semibold text-gray-800 text-sm border-b border-gray-100 pb-2">Hierarchical Crew</h3>
          
          {agents.map(agent => (
            <div key={agent.id} className="p-4 border border-gray-100 rounded-xl space-y-3 bg-gray-50/20">
              <div className="flex justify-between items-center">
                <div className="flex items-center gap-2">
                  <Cpu className="w-4 h-4 text-blue-500" />
                  <span className="font-semibold text-sm text-gray-800">{agent.role}</span>
                </div>
                <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-semibold ${
                  agent.status === 'executing' ? 'bg-yellow-100 text-yellow-800 animate-pulse' : 'bg-green-100 text-green-800'
                }`}>
                  {agent.status.toUpperCase()}
                </span>
              </div>
              <p className="text-xs text-gray-500 leading-relaxed font-mono">Last action: {agent.lastAction}</p>
              
              <button 
                onClick={() => runAgent(agent.id)}
                disabled={agent.status === 'executing'}
                className="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-blue-300 text-white font-medium py-1.5 rounded-lg text-xs transition-colors flex items-center justify-center gap-1.5"
              >
                <PlayCircle className="w-3.5 h-3.5" /> Execute Agent Task
              </button>
            </div>
          ))}
        </div>

        {/* Right Column: Execution Log Console */}
        <div className="flex-1 bg-gray-950 rounded-xl border border-gray-800 p-5 shadow-sm flex flex-col overflow-hidden">
          <div className="flex justify-between items-center mb-4 shrink-0 text-white border-b border-gray-800 pb-3">
            <h3 className="font-semibold text-sm flex items-center gap-2"><Activity className="w-4 h-4 text-green-400" /> Agent Execution Console Logs</h3>
            <span className="text-xs text-gray-400 font-mono">Tracing active reasoning logs</span>
          </div>

          <div className="flex-1 overflow-y-auto font-mono text-xs text-green-400 space-y-2 bg-black/40 p-4 rounded border border-gray-900 leading-relaxed">
            {logs.map((log, i) => (
              <div key={i} className={log.includes('[SQL') ? 'text-blue-400' : log.includes('[Supervisor]') ? 'text-purple-400' : ''}>
                {log}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
