import { useState } from 'react';
import { BrainCircuit, CheckCircle, Tag, GitCommit, ChevronRight, Activity, Cpu } from 'lucide-react';

interface ModelVersion {
  version: string;
  accuracy: string;
  f1: string;
  status: 'production' | 'staging' | 'archived';
  trainedAt: string;
  framework: string;
}

export default function Models() {
  const [activeTab, setActiveTab] = useState<'registry' | 'comparison'>('registry');

  const models: ModelVersion[] = [
    { version: 'v2.1.0-xgboost', accuracy: '94.2%', f1: '93.8%', status: 'production', trainedAt: '2 hours ago', framework: 'XGBoost v1.7' },
    { version: 'v2.0.0-randomforest', accuracy: '91.8%', f1: '91.1%', status: 'staging', trainedAt: '1 day ago', framework: 'Scikit-Learn v1.2' },
    { version: 'v1.0.0-linear', accuracy: '78.3%', f1: '76.4%', status: 'archived', trainedAt: '1 week ago', framework: 'Scikit-Learn v1.2' },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center bg-white p-5 rounded-xl border border-gray-200 shadow-sm">
        <div>
          <h2 className="text-xl font-bold text-gray-800 flex items-center gap-2">
            <BrainCircuit className="w-5 h-5 text-blue-600" />
            Model Registry
          </h2>
          <p className="text-sm text-gray-500 mt-1">Audit, compare, and manage deployment environments for your trained AutoML models.</p>
        </div>
        <div className="flex bg-gray-100 p-1 rounded-lg">
          <button
            onClick={() => setActiveTab('registry')}
            className={`px-4 py-1.5 text-xs font-semibold rounded-md transition-all ${
              activeTab === 'registry' ? 'bg-white shadow-sm text-blue-600' : 'text-gray-500'
            }`}
          >
            Registered Models
          </button>
          <button
            onClick={() => setActiveTab('comparison')}
            className={`px-4 py-1.5 text-xs font-semibold rounded-md transition-all ${
              activeTab === 'comparison' ? 'bg-white shadow-sm text-blue-600' : 'text-gray-500'
            }`}
          >
            Compare Matrix
          </button>
        </div>
      </div>

      {activeTab === 'registry' ? (
        <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
          <table className="w-full text-left border-collapse text-sm">
            <thead className="bg-gray-50 text-gray-600 border-b border-gray-100">
              <tr>
                <th className="p-4 font-semibold">Model ID</th>
                <th className="p-4 font-semibold">Framework</th>
                <th className="p-4 font-semibold">Accuracy</th>
                <th className="p-4 font-semibold">F1 Score</th>
                <th className="p-4 font-semibold">Status</th>
                <th className="p-4 font-semibold">Trained At</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100 text-gray-700">
              {models.map((model) => (
                <tr key={model.version} className="hover:bg-gray-50/50 transition-colors">
                  <td className="p-4 font-mono font-semibold text-gray-800 flex items-center gap-2">
                    <Cpu className="w-4 h-4 text-blue-500" />
                    {model.version}
                  </td>
                  <td className="p-4">{model.framework}</td>
                  <td className="p-4 font-bold text-gray-900">{model.accuracy}</td>
                  <td className="p-4">{model.f1}</td>
                  <td className="p-4">
                    <span className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-medium ${
                      model.status === 'production' ? 'bg-green-100 text-green-800' :
                      model.status === 'staging' ? 'bg-blue-100 text-blue-800' :
                      'bg-gray-100 text-gray-800'
                    }`}>
                      {model.status.toUpperCase()}
                    </span>
                  </td>
                  <td className="p-4 text-gray-500">{model.trainedAt}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-white p-5 rounded-xl border border-gray-200 shadow-sm">
            <h3 className="font-semibold text-gray-800 mb-4 flex items-center gap-2"><GitCommit className="w-4 h-4 text-blue-500" /> Performance Matrix</h3>
            <div className="space-y-4">
              {[
                { metric: 'Accuracy', v1: '78.3%', v2: '94.2%', improvement: '+15.9%' },
                { metric: 'Precision', v1: '80.1%', v2: '93.5%', improvement: '+13.4%' },
                { metric: 'Recall', v1: '75.2%', v2: '92.9%', improvement: '+17.7%' },
                { metric: 'F1 Score', v1: '76.4%', v2: '93.8%', improvement: '+17.4%' },
              ].map(m => (
                <div key={m.metric} className="flex justify-between items-center py-2.5 border-b border-gray-100 last:border-0">
                  <span className="text-sm text-gray-600">{m.metric}</span>
                  <div className="flex gap-4 items-center">
                    <span className="text-xs text-gray-400 font-mono line-through">{m.v1}</span>
                    <span className="text-sm font-bold text-gray-800 font-mono">{m.v2}</span>
                    <span className="text-xs font-semibold px-2 py-0.5 rounded bg-green-100 text-green-700">{m.improvement}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white p-5 rounded-xl border border-gray-200 shadow-sm flex flex-col justify-between">
            <div>
              <h3 className="font-semibold text-gray-800 mb-2 flex items-center gap-2"><Activity className="w-4 h-4 text-blue-500" /> Active Deployment Status</h3>
              <p className="text-xs text-gray-400">Endpoint latency logs.</p>
              
              <div className="mt-5 space-y-3">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-500">API Endpoint</span>
                  <span className="font-mono text-gray-800 font-semibold">/api/ml/predict</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-500">Latency</span>
                  <span className="font-mono text-green-600 font-semibold">18ms (Avg)</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-500">System Overhead</span>
                  <span className="font-mono text-gray-800 font-semibold">0.45% CPU</span>
                </div>
              </div>
            </div>

            <button className="w-full mt-6 bg-blue-600 hover:bg-blue-700 text-white font-medium py-2 rounded-lg text-sm transition-colors">
              Deploy to Production
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
