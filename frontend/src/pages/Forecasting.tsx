import { useState } from 'react';
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid, Legend } from 'recharts';
import { TrendingUp, Calendar, RefreshCw, AlertCircle } from 'lucide-react';

const forecastData = [
  { date: 'Jul 2025', Actual: 45000, Projected: null },
  { date: 'Aug 2025', Actual: 48000, Projected: null },
  { date: 'Sep 2025', Actual: 61000, Projected: null },
  { date: 'Oct 2025', Actual: 59000, Projected: null },
  { date: 'Nov 2025', Actual: 73000, Projected: null },
  { date: 'Dec 2025', Actual: 85000, Projected: 85000 },
  { date: 'Jan 2026', Actual: null, Projected: 92000 },
  { date: 'Feb 2026', Actual: null, Projected: 98000 },
  { date: 'Mar 2026', Actual: null, Projected: 105000 },
  { date: 'Apr 2026', Actual: null, Projected: 102000 },
  { date: 'May 2026', Actual: null, Projected: 114000 },
  { date: 'Jun 2026', Actual: null, Projected: 125000 },
];

export default function Forecasting() {
  const [horizon, setHorizon] = useState('6');
  const [isCalculating, setIsCalculating] = useState(false);
  const [showForecast, setShowForecast] = useState(true);

  const recalculate = () => {
    setIsCalculating(true);
    setTimeout(() => {
      setIsCalculating(false);
      setShowForecast(true);
    }, 200);
  };

  return (
    <div className="h-[calc(100vh-6rem)] flex flex-col gap-6">
      {/* Header */}
      <div className="bg-white p-5 rounded-xl border border-gray-200 shadow-sm shrink-0 flex items-center justify-between">
        <div>
          <h2 className="text-xl font-bold text-gray-800 flex items-center gap-2">
            <TrendingUp className="w-5 h-5 text-blue-600" />
            Time-Series Forecasting Studio
          </h2>
          <p className="text-sm text-gray-500 mt-1">Generate future predictions based on past transactional data points using deep time-series models.</p>
        </div>
        
        <div className="flex gap-3">
          <select 
            value={horizon} 
            onChange={e => setHorizon(e.target.value)}
            className="border border-gray-300 rounded-lg p-2 text-sm focus:ring-2 focus:ring-blue-500 focus:outline-none bg-white"
          >
            <option value="3">3 Months Horizon</option>
            <option value="6">6 Months Horizon</option>
            <option value="12">12 Months Horizon</option>
          </select>
          <button
            onClick={recalculate}
            disabled={isCalculating}
            className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white font-medium px-4 py-2 rounded-lg text-sm transition-colors shadow-sm"
          >
            {isCalculating ? (
              <><span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" /> Recalculating...</>
            ) : (
              <><RefreshCw className="w-4 h-4" /> Forecast</>
            )}
          </button>
        </div>
      </div>

      <div className="flex-1 flex gap-6 min-h-0">
        {/* Left Column: Model Parameters */}
        <div className="w-80 bg-white rounded-xl border border-gray-200 p-5 shadow-sm flex flex-col justify-between shrink-0">
          <div className="space-y-4">
            <h3 className="font-semibold text-gray-800 text-sm border-b border-gray-100 pb-2 flex items-center gap-1.5"><Calendar className="w-4 h-4 text-blue-500" /> Model Configuration</h3>
            
            <div>
              <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1.5">Forecasting Model</label>
              <select className="w-full border border-gray-300 rounded-lg p-2.5 text-sm focus:ring-2 focus:ring-blue-500 focus:outline-none bg-gray-50">
                <option>Prophet (Additive Regression)</option>
                <option>ARIMA (Autoregressive Integrated)</option>
                <option>DeepAR (LSTM Recurrent NN)</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1.5">Seasonality Mode</label>
              <select className="w-full border border-gray-300 rounded-lg p-2.5 text-sm focus:ring-2 focus:ring-blue-500 focus:outline-none bg-gray-50">
                <option>Multiplicative (Recommended)</option>
                <option>Additive</option>
              </select>
            </div>

            <div className="p-4 bg-blue-50 rounded-lg border border-blue-100">
              <h4 className="text-xs font-semibold text-blue-800 flex items-center gap-1.5 mb-1">
                <AlertCircle className="w-4 h-4" /> Confidence Interval
              </h4>
              <p className="text-xs text-blue-700 leading-relaxed">System evaluates prediction margin intervals at 95% threshold accuracy.</p>
            </div>
          </div>

          <div className="text-xs text-gray-400">
            NEXUS Time-Series engine v1.4
          </div>
        </div>

        {/* Right Column: Trend Chart */}
        <div className="flex-1 bg-white rounded-xl border border-gray-200 shadow-sm flex flex-col p-6 overflow-hidden">
          {showForecast ? (
            <div className="flex-1 flex flex-col min-h-0">
              <h3 className="font-semibold text-gray-800 mb-4">Historical vs. Projected Trend Line</h3>
              
              <div className="flex-1 min-h-0 border border-gray-100 rounded-xl bg-gray-50/50 p-4">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={forecastData}>
                    <defs>
                      <linearGradient id="colorActual" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.2}/>
                        <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                      </linearGradient>
                      <linearGradient id="colorProjected" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#a855f7" stopOpacity={0.2}/>
                        <stop offset="95%" stopColor="#a855f7" stopOpacity={0}/>
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f3f4f6" />
                    <XAxis dataKey="date" tick={{ fontSize: 11, fill: '#6b7280' }} axisLine={false} tickLine={false} />
                    <YAxis tick={{ fontSize: 12, fill: '#6b7280' }} axisLine={false} tickLine={false} />
                    <Tooltip formatter={(value: any) => [`$${Number(value || 0).toLocaleString()}`]} contentStyle={{ border: 'none', borderRadius: '8px', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }} />
                    <Legend />
                    <Area type="monotone" dataKey="Actual" stroke="#3b82f6" strokeWidth={3} fill="url(#colorActual)" />
                    <Area type="monotone" dataKey="Projected" stroke="#a855f7" strokeWidth={3} fill="url(#colorProjected)" strokeDasharray="5 5" />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </div>
          ) : (
            <div className="flex-1 flex flex-col items-center justify-center text-gray-400">
              <TrendingUp className="w-12 h-12 mb-2 opacity-30" />
              <p className="text-sm">Click "Forecast" above to generate a future forecast trend model.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
