import { useState } from 'react';
import { Activity, Play, StopCircle, RefreshCw, ChevronRight, Settings2, BarChart3, Database } from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';

const trainingData = Array.from({ length: 20 }).map((_, i) => ({
  epoch: i + 1,
  loss: Math.exp(-i / 5) + (Math.random() * 0.1),
  val_loss: Math.exp(-i / 5) + 0.2 + (Math.random() * 0.1)
}));

export default function MLStudio() {
  const [status, setStatus] = useState<'idle' | 'training' | 'completed'>('idle');
  const [progress, setProgress] = useState(0);

  const startTraining = () => {
    setStatus('training');
    setProgress(0);
    
    let current = 0;
    const interval = setInterval(() => {
      current += 5;
      setProgress(current);
      if (current >= 100) {
        clearInterval(interval);
        setStatus('completed');
      }
    }, 20);
  };

  return (
    <div className="h-[calc(100vh-6rem)] flex flex-col gap-6">
      {/* Header */}
      <div className="flex items-center justify-between bg-white p-5 rounded-xl border border-gray-200 shadow-sm shrink-0">
        <div>
          <h2 className="text-xl font-bold text-gray-800 flex items-center gap-2">
            <Activity className="w-5 h-5 text-blue-600" />
            ML Studio: Auto-ML Pipeline
          </h2>
          <p className="text-sm text-gray-500 mt-1">Configure, train, and deploy models directly from your datasets.</p>
        </div>
        <div className="flex gap-3">
          <button 
            onClick={() => setStatus('idle')}
            disabled={status !== 'completed'}
            className="flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-50 disabled:opacity-50"
          >
            <RefreshCw className="w-4 h-4" /> Reset
          </button>
          {status === 'training' ? (
            <button className="flex items-center gap-2 px-6 py-2 bg-red-600 hover:bg-red-700 text-white rounded-lg text-sm font-medium transition-colors">
              <StopCircle className="w-4 h-4" /> Stop Training
            </button>
          ) : (
            <button 
              onClick={startTraining}
              className="flex items-center gap-2 px-6 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-sm font-medium transition-colors"
            >
              <Play className="w-4 h-4" /> {status === 'completed' ? 'Retrain Model' : 'Start Auto-ML'}
            </button>
          )}
        </div>
      </div>

      <div className="flex-1 flex gap-6 min-h-0">
        {/* Left Col - Config */}
        <div className="w-80 bg-white rounded-xl border border-gray-200 shadow-sm flex flex-col overflow-y-auto shrink-0 p-5 space-y-6">
          
          <div>
            <h3 className="font-semibold text-gray-800 mb-3 flex items-center gap-2"><Database className="w-4 h-4" /> Data Source</h3>
            <select className="w-full border border-gray-300 rounded-lg p-2.5 text-sm focus:ring-2 focus:ring-blue-500 focus:outline-none bg-gray-50">
              <option>sales_transactions_2025.csv</option>
              <option>customer_churn_dataset.csv</option>
              <option>inventory_logs.json</option>
            </select>
          </div>

          <div>
            <h3 className="font-semibold text-gray-800 mb-3 flex items-center gap-2"><Settings2 className="w-4 h-4" /> Target Variable</h3>
            <select className="w-full border border-gray-300 rounded-lg p-2.5 text-sm focus:ring-2 focus:ring-blue-500 focus:outline-none bg-gray-50">
              <option>Churn (Categorical)</option>
              <option>Revenue (Continuous)</option>
              <option>Fraud (Binary)</option>
            </select>
          </div>

          <div>
            <h3 className="font-semibold text-gray-800 mb-3">Model Type</h3>
            <div className="space-y-2">
              <label className="flex items-center gap-3 p-3 border border-blue-500 bg-blue-50 rounded-lg cursor-pointer">
                <input type="radio" name="model" className="text-blue-600" defaultChecked />
                <div>
                  <div className="text-sm font-medium text-blue-900">Auto-ML (Recommended)</div>
                  <div className="text-xs text-blue-700 mt-0.5">Tests XGBoost, Random Forest, & NNs</div>
                </div>
              </label>
              <label className="flex items-center gap-3 p-3 border border-gray-200 rounded-lg cursor-pointer hover:bg-gray-50">
                <input type="radio" name="model" className="text-blue-600" />
                <div className="text-sm font-medium text-gray-700">XGBoost Classifier</div>
              </label>
              <label className="flex items-center gap-3 p-3 border border-gray-200 rounded-lg cursor-pointer hover:bg-gray-50">
                <input type="radio" name="model" className="text-blue-600" />
                <div className="text-sm font-medium text-gray-700">Deep Neural Network</div>
              </label>
            </div>
          </div>
        </div>

        {/* Right Col - Visualizer */}
        <div className="flex-1 bg-white rounded-xl border border-gray-200 shadow-sm flex flex-col p-6 overflow-hidden">
          <div className="flex justify-between items-center mb-6 shrink-0">
            <h3 className="font-semibold text-gray-800 flex items-center gap-2">
              <BarChart3 className="w-5 h-5 text-gray-500" /> Training Metrics
            </h3>
            
            {status !== 'idle' && (
              <div className="flex items-center gap-4 text-sm font-medium">
                <span className="text-blue-600">Epoch: {Math.floor(progress / 5)}/20</span>
                <span className="text-gray-400">|</span>
                <span className="text-green-600">Best Accuracy: 94.2%</span>
              </div>
            )}
          </div>

          {status === 'idle' ? (
            <div className="flex-1 flex flex-col items-center justify-center text-gray-400">
              <Activity className="w-16 h-16 mb-4 opacity-20" />
              <p className="text-lg">Configure settings and click "Start Auto-ML" to begin training.</p>
            </div>
          ) : (
            <>
              {/* Progress Bar */}
              <div className="mb-6 shrink-0">
                <div className="flex justify-between text-xs text-gray-500 mb-2">
                  <span>Training Progress</span>
                  <span>{progress}%</span>
                </div>
                <div className="w-full bg-gray-100 rounded-full h-2.5 overflow-hidden">
                  <div 
                    className="bg-blue-600 h-2.5 rounded-full transition-all duration-300 ease-out"
                    style={{ width: `${progress}%` }}
                  />
                </div>
              </div>

              {/* Chart */}
              <div className="flex-1 min-h-0 border border-gray-100 rounded-xl bg-gray-50/50 p-4">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={trainingData.slice(0, Math.max(1, Math.floor(progress / 5)))}>
                    <defs>
                      <linearGradient id="colorLoss" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3}/>
                        <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                      </linearGradient>
                      <linearGradient id="colorVal" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#10b981" stopOpacity={0.3}/>
                        <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
                      </linearGradient>
                    </defs>
                    <XAxis dataKey="epoch" tick={{fontSize: 12, fill: '#9ca3af'}} axisLine={false} tickLine={false} />
                    <YAxis tick={{fontSize: 12, fill: '#9ca3af'}} axisLine={false} tickLine={false} />
                    <Tooltip contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }} />
                    <Area type="monotone" dataKey="loss" stroke="#3b82f6" strokeWidth={3} fill="url(#colorLoss)" name="Training Loss" />
                    <Area type="monotone" dataKey="val_loss" stroke="#10b981" strokeWidth={3} fill="url(#colorVal)" name="Validation Loss" />
                  </AreaChart>
                </ResponsiveContainer>
              </div>

              {/* Logs */}
              <div className="mt-6 h-32 bg-gray-900 rounded-xl p-4 overflow-y-auto font-mono text-xs text-gray-300 shrink-0">
                <div className="text-blue-400">[SYSTEM] Initializing distributed training cluster...</div>
                <div className="text-green-400">[DATA] Loaded 145,200 rows. Feature engineering complete.</div>
                {progress > 10 && <div>[EPOCH 1] loss: 0.8423 - val_loss: 0.7912 - accuracy: 0.65</div>}
                {progress > 30 && <div>[EPOCH 5] loss: 0.4102 - val_loss: 0.3801 - accuracy: 0.81</div>}
                {progress > 60 && <div>[EPOCH 12] loss: 0.2215 - val_loss: 0.2100 - accuracy: 0.89</div>}
                {progress > 90 && <div>[EPOCH 18] loss: 0.1402 - val_loss: 0.1550 - accuracy: 0.93</div>}
                {status === 'completed' && <div className="text-yellow-400 mt-2">[AUTO-ML] Best model identified: XGBoost. Deployed to production endpoint.</div>}
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
