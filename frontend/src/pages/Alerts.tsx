import { useState } from 'react';
import { Bell, RefreshCw, AlertTriangle, ShieldCheck, HelpCircle } from 'lucide-react';

interface Alert {
  id: string;
  title: string;
  description: string;
  source: string;
  time: string;
  read: boolean;
  severity: 'critical' | 'warning' | 'info';
}

export default function Alerts() {
  const [alerts, setAlerts] = useState<Alert[]>([
    { id: '1', title: 'Wafer Defect Probability Threshold Exceeded', description: 'Real-time inference on Wafer Batch #445 flagged a 94.2% defect probability index.', source: 'Inference Engine', time: '5 mins ago', read: false, severity: 'critical' },
    { id: '2', title: 'Model Performance Degradation (Data Drift)', description: 'Production model v2.1.0-xgboost reports accuracy index drop from 94.2% to 92.8% on recent datasets.', source: 'Model Registry', time: '1 hour ago', read: false, severity: 'warning' },
    { id: '3', title: 'New RAG Document Vectorized Successfully', description: 'HR_Policy_2025.pdf is successfully ingested, chunked, and mapped to the pgvector storage index.', source: 'Document Intelligence', time: '2 hours ago', read: true, severity: 'info' },
  ]);

  const markAllRead = () => {
    setAlerts(prev => prev.map(a => ({ ...a, read: true })));
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center bg-white p-5 rounded-xl border border-gray-200 shadow-sm">
        <div>
          <h2 className="text-xl font-bold text-gray-800 flex items-center gap-2">
            <Bell className="w-5 h-5 text-blue-600" />
            Alerts & System Notifications
          </h2>
          <p className="text-sm text-gray-500 mt-1">Review active system alerts, database deviations, and deployment updates.</p>
        </div>
        <div className="flex gap-3">
          <button
            onClick={markAllRead}
            className="border border-gray-300 rounded-lg px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50 transition-colors"
          >
            Mark all as read
          </button>
        </div>
      </div>

      {/* List */}
      <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden divide-y divide-gray-100">
        {alerts.map((alert) => (
          <div 
            key={alert.id} 
            className={`p-5 flex gap-4 transition-colors ${alert.read ? 'bg-white' : 'bg-blue-50/15'}`}
          >
            <div className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 ${
              alert.severity === 'critical' ? 'bg-red-100 text-red-600' :
              alert.severity === 'warning' ? 'bg-yellow-100 text-yellow-600' :
              'bg-blue-100 text-blue-600'
            }`}>
              {alert.severity === 'critical' ? <AlertTriangle className="w-5 h-5" /> :
               alert.severity === 'warning' ? <AlertTriangle className="w-5 h-5" /> :
               <ShieldCheck className="w-5 h-5" />}
            </div>

            <div className="flex-1 min-w-0">
              <div className="flex items-center justify-between">
                <h3 className={`text-sm font-semibold truncate ${alert.read ? 'text-gray-700' : 'text-gray-900'}`}>
                  {alert.title}
                </h3>
                <span className="text-xs text-gray-400 font-medium shrink-0">{alert.time}</span>
              </div>
              <p className="text-sm text-gray-500 mt-1 leading-relaxed">{alert.description}</p>
              <div className="flex gap-2.5 items-center mt-3 text-xs font-semibold text-gray-400">
                <span>Source: {alert.source}</span>
                {!alert.read && (
                  <>
                    <span>•</span>
                    <span className="text-blue-600">New Alert</span>
                  </>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
