import { useState } from 'react';
import { Activity, Play, AlertCircle, Sparkles, TrendingUp, CheckCircle } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from 'recharts';

export default function Predictions() {
  const [inputs, setInputs] = useState({
    temperature: '85',
    pressure: '120',
    voltage: '5.2',
  });
  const [isPredicting, setIsPredicting] = useState(false);
  const [result, setResult] = useState<{ score: number; label: string; explanation: any[] } | null>(null);

  const handlePredict = (e: React.FormEvent) => {
    e.preventDefault();
    setIsPredicting(true);
    setResult(null);

    // Simulate predictions and SHAP/LIME explainability calculations
    setTimeout(() => {
      setResult({
        score: 0.94,
        label: 'High Defect Risk',
        explanation: [
          { feature: 'Voltage', impact: 0.45 },
          { feature: 'Temperature', impact: 0.32 },
          { feature: 'Pressure', impact: -0.12 },
        ]
      });
      setIsPredicting(false);
    }, 200);
  };

  return (
    <div className="h-[calc(100vh-6rem)] flex flex-col gap-6">
      {/* Header */}
      <div className="bg-white p-5 rounded-xl border border-gray-200 shadow-sm shrink-0">
        <h2 className="text-xl font-bold text-gray-800 flex items-center gap-2">
          <Activity className="w-5 h-5 text-blue-600" />
          Real-time Inference Engine & Explainability
        </h2>
        <p className="text-sm text-gray-500 mt-1">Submit parameters to evaluate active production model predictions alongside feature impact scores.</p>
      </div>

      <div className="flex-1 flex gap-6 min-h-0">
        {/* Left Column: Form */}
        <div className="w-80 bg-white rounded-xl border border-gray-200 p-5 shadow-sm flex flex-col justify-between shrink-0">
          <form onSubmit={handlePredict} className="space-y-5 flex-1 flex flex-col justify-between">
            <div className="space-y-4">
              <h3 className="font-semibold text-gray-800 text-sm border-b border-gray-100 pb-2">Inference parameters</h3>
              
              <div>
                <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1.5">Wafer Temperature (°C)</label>
                <input
                  type="number"
                  value={inputs.temperature}
                  onChange={e => setInputs({ ...inputs, temperature: e.target.value })}
                  className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1.5">Gas Chamber Pressure (psi)</label>
                <input
                  type="number"
                  value={inputs.pressure}
                  onChange={e => setInputs({ ...inputs, pressure: e.target.value })}
                  className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1.5">Electrostatic Voltage (V)</label>
                <input
                  type="number"
                  step="0.1"
                  value={inputs.voltage}
                  onChange={e => setInputs({ ...inputs, voltage: e.target.value })}
                  className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={isPredicting}
              className="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400 text-white font-medium py-2.5 rounded-lg text-sm transition-colors flex items-center justify-center gap-2"
            >
              {isPredicting ? (
                <><span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" /> Evaluating...</>
              ) : (
                <><Play className="w-4 h-4" /> Run Inference</>
              )}
            </button>
          </form>
        </div>

        {/* Right Column: Prediction Results */}
        <div className="flex-1 bg-white rounded-xl border border-gray-200 shadow-sm flex flex-col p-6 overflow-hidden">
          {result ? (
            <div className="flex-1 flex flex-col gap-6 min-h-0">
              {/* Score Display */}
              <div className="flex items-center justify-between bg-red-50/50 border border-red-200/50 p-5 rounded-xl">
                <div>
                  <h4 className="text-xs font-semibold text-red-700 uppercase tracking-wider">Defect Probability</h4>
                  <p className="text-3xl font-extrabold text-red-600 mt-1">{(result.score * 100).toFixed(1)}%</p>
                </div>
                <div className="bg-red-600 text-white px-4 py-2 rounded-lg font-bold text-sm flex items-center gap-1.5">
                  <AlertCircle className="w-4 h-4" /> {result.label}
                </div>
              </div>

              {/* Explainability Chart (LIME / SHAP) */}
              <div className="flex-1 flex flex-col min-h-0">
                <div className="mb-4">
                  <h4 className="font-semibold text-gray-800 text-sm flex items-center gap-2">
                    <Sparkles className="w-4 h-4 text-blue-500" /> Feature Importances (SHAP Impact)
                  </h4>
                  <p className="text-xs text-gray-400 mt-0.5">Positive values increase likelihood of the prediction, negative values decrease it.</p>
                </div>

                <div className="flex-1 min-h-0 border border-gray-100 rounded-xl bg-gray-50/50 p-4">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={result.explanation} layout="vertical">
                      <XAxis type="number" domain={[-1, 1]} tick={{ fontSize: 11, fill: '#9ca3af' }} axisLine={false} tickLine={false} />
                      <YAxis type="category" dataKey="feature" tick={{ fontSize: 12, fill: '#374151' }} axisLine={false} tickLine={false} width={80} />
                      <Tooltip contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }} />
                      <Bar dataKey="impact" radius={4}>
                        {result.explanation.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={entry.impact > 0 ? '#ef4444' : '#3b82f6'} />
                        ))}
                      </Bar>
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>
            </div>
          ) : (
            <div className="flex-1 flex flex-col items-center justify-center text-gray-400">
              <TrendingUp className="w-12 h-12 mb-2 opacity-30" />
              <p className="text-sm">Submit inference parameters on the left to analyze real-time prediction output.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
