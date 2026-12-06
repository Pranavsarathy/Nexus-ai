import { useState } from 'react';
import { AlertTriangle, ShieldAlert, CheckCircle, RefreshCw, BarChart2 } from 'lucide-react';

interface Anomaly {
  id: string;
  source: string;
  metric: string;
  expected: string;
  actual: string;
  severity: 'high' | 'medium' | 'low';
  time: string;
}

export default function Anomalies() {
  const [anomalies, setAnomalies] = useState<Anomaly[]>([
    { id: '1', source: 'Nexus Wafer Batch #445', metric: 'Chamber Temperature', expected: '85.0 °C', actual: '112.4 °C', severity: 'high', time: '5 mins ago' },
    { id: '2', source: 'Retail Database Sync', metric: 'Transaction Peak Flow', expected: '< 500 req/s', actual: '1,420 req/s', severity: 'medium', time: '1 hour ago' },
    { id: '3', source: 'Electrostatic Wafer Placer', metric: 'Actuator Voltage', expected: '5.2 V', actual: '5.9 V', severity: 'low', time: '4 hours ago' },
  ]);

  const [filter, setFilter] = useState<'all' | 'high' | 'medium'>('all');

  const filtered = anomalies.filter(a => filter === 'all' || a.severity === filter);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center bg-white p-5 rounded-xl border border-gray-200 shadow-sm">
        <div>
          <h2 className="text-xl font-bold text-gray-800 flex items-center gap-2">
            <AlertTriangle className="w-5 h-5 text-red-500" />
            Anomaly Detection Engine
          </h2>
          <p className="text-sm text-gray-500 mt-1">Identify outlying patterns or system telemetry deviations across active stream channels.</p>
        </div>
        <div className="flex gap-3">
          <select
            value={filter}
            onChange={e => setFilter(e.target.value as any)}
            className="border border-gray-300 rounded-lg p-2 text-sm focus:ring-2 focus:ring-blue-500 focus:outline-none bg-white"
          >
            <option value="all">All Severities</option>
            <option value="high">High Severity</option>
            <option value="medium">Medium Severity</option>
          </select>
          <button className="flex items-center gap-2 border border-gray-300 rounded-lg px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50">
            <RefreshCw className="w-4 h-4" /> Rescan Logs
          </button>
        </div>
      </div>

      {/* Analytics Summary */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        <div className="bg-white p-5 rounded-xl border border-gray-200 shadow-sm flex items-center justify-between">
          <div>
            <p className="text-xs text-gray-400 uppercase tracking-wider font-semibold">Total Scanned Channels</p>
            <p className="text-2xl font-bold text-gray-800 mt-0.5">24 Streams</p>
          </div>
          <div className="w-10 h-10 bg-blue-50 text-blue-600 rounded-lg flex items-center justify-center">
            <BarChart2 className="w-5 h-5" />
          </div>
        </div>

        <div className="bg-white p-5 rounded-xl border border-gray-200 shadow-sm flex items-center justify-between">
          <div>
            <p className="text-xs text-gray-400 uppercase tracking-wider font-semibold">Flagged Deviations</p>
            <p className="text-2xl font-bold text-red-600 mt-0.5">{anomalies.filter(a => a.severity === 'high').length} Critical</p>
          </div>
          <div className="w-10 h-10 bg-red-50 text-red-500 rounded-lg flex items-center justify-center">
            <ShieldAlert className="w-5 h-5" />
          </div>
        </div>

        <div className="bg-white p-5 rounded-xl border border-gray-200 shadow-sm flex items-center justify-between">
          <div>
            <p className="text-xs text-gray-400 uppercase tracking-wider font-semibold">Status Index</p>
            <p className="text-2xl font-bold text-green-600 mt-0.5 flex items-center gap-1.5">
              <CheckCircle className="w-5 h-5" /> Operational
            </p>
          </div>
        </div>
      </div>

      {/* Outliers Table */}
      <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
        <div className="p-4 border-b border-gray-100 bg-gray-50/50">
          <h3 className="font-semibold text-gray-800 text-sm">Active Anomalies Feed</h3>
        </div>
        <table className="w-full text-left border-collapse text-sm">
          <thead className="bg-gray-50 text-gray-600 border-b border-gray-100">
            <tr>
              <th className="p-4 font-semibold">Telemetry Source</th>
              <th className="p-4 font-semibold">Target Metric</th>
              <th className="p-4 font-semibold">Baseline Range</th>
              <th className="p-4 font-semibold">Detected Value</th>
              <th className="p-4 font-semibold">Severity</th>
              <th className="p-4 font-semibold">Flagged Time</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100 text-gray-700">
            {filtered.map((anomaly) => (
              <tr key={anomaly.id} className="hover:bg-gray-50/50 transition-colors">
                <td className="p-4 font-semibold text-gray-800">{anomaly.source}</td>
                <td className="p-4 font-mono">{anomaly.metric}</td>
                <td className="p-4 text-gray-500 font-mono">{anomaly.expected}</td>
                <td className="p-4 text-red-600 font-bold font-mono">{anomaly.actual}</td>
                <td className="p-4">
                  <span className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-semibold ${
                    anomaly.severity === 'high' ? 'bg-red-100 text-red-800' :
                    anomaly.severity === 'medium' ? 'bg-yellow-100 text-yellow-800' :
                    'bg-blue-100 text-blue-800'
                  }`}>
                    {anomaly.severity.toUpperCase()}
                  </span>
                </td>
                <td className="p-4 text-gray-400 text-xs">{anomaly.time}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
