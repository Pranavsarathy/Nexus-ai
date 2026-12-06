import { useState } from 'react';
import { BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import { TrendingUp, Award, DollarSign, PieChart as PieIcon, RefreshCw, Layers } from 'lucide-react';

const salesTrendData = [
  { month: 'Jan', Sales: 42000, Profit: 12600, Cost: 29400 },
  { month: 'Feb', Sales: 48000, Profit: 14800, Cost: 33200 },
  { month: 'Mar', Sales: 61000, Profit: 21350, Cost: 39650 },
  { month: 'Apr', Sales: 59000, Profit: 19470, Cost: 39530 },
  { month: 'May', Sales: 73000, Profit: 26280, Cost: 46720 },
  { month: 'Jun', Sales: 85000, Profit: 32300, Cost: 52700 },
];

const productDistribution = [
  { name: 'Nexus Chip A1', value: 45 },
  { name: 'Nexus Board V2', value: 30 },
  { name: 'Tensor Core Lite', value: 25 },
];

const COLORS = ['#3b82f6', '#10b981', '#a855f7'];

export default function Analytics() {
  const [metric, setMetric] = useState<'sales' | 'profit'>('sales');

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center bg-white p-5 rounded-xl border border-gray-200 shadow-sm">
        <div>
          <h2 className="text-xl font-bold text-gray-800 flex items-center gap-2">
            <Layers className="w-5 h-5 text-blue-600" />
            Data Analytics Dashboard
          </h2>
          <p className="text-sm text-gray-500 mt-1">Exploratory visual analysis for your active dataset.</p>
        </div>
        <button
          onClick={() => {}}
          className="flex items-center gap-2 border border-gray-300 rounded-lg px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50"
        >
          <RefreshCw className="w-4 h-4" /> Recalculate Metrics
        </button>
      </div>

      {/* Summary KPI Panel */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        <div className="bg-white p-5 rounded-xl border border-gray-200 shadow-sm flex items-center gap-4">
          <div className="w-12 h-12 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center">
            <DollarSign className="w-6 h-6" />
          </div>
          <div>
            <p className="text-xs text-gray-400 uppercase tracking-wider font-semibold">Total Revenue</p>
            <p className="text-2xl font-bold text-gray-800 mt-0.5">$368,000</p>
            <p className="text-xs text-green-600 font-medium mt-1">↑ 14.8% vs last month</p>
          </div>
        </div>

        <div className="bg-white p-5 rounded-xl border border-gray-200 shadow-sm flex items-center gap-4">
          <div className="w-12 h-12 bg-green-100 text-green-600 rounded-full flex items-center justify-center">
            <TrendingUp className="w-6 h-6" />
          </div>
          <div>
            <p className="text-xs text-gray-400 uppercase tracking-wider font-semibold">Average Profit Margin</p>
            <p className="text-2xl font-bold text-gray-800 mt-0.5">34.4%</p>
            <p className="text-xs text-green-600 font-medium mt-1">↑ 2.1% improvement</p>
          </div>
        </div>

        <div className="bg-white p-5 rounded-xl border border-gray-200 shadow-sm flex items-center gap-4">
          <div className="w-12 h-12 bg-purple-100 text-purple-600 rounded-full flex items-center justify-center">
            <Award className="w-6 h-6" />
          </div>
          <div>
            <p className="text-xs text-gray-400 uppercase tracking-wider font-semibold">Top Product Segment</p>
            <p className="text-2xl font-bold text-gray-800 mt-0.5">Nexus Chip A1</p>
            <p className="text-xs text-purple-600 font-medium mt-1">45% total contribution</p>
          </div>
        </div>
      </div>

      {/* Main Analysis Chart Panel */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Trend Area Chart */}
        <div className="lg:col-span-2 bg-white p-5 rounded-xl border border-gray-200 shadow-sm flex flex-col h-[400px]">
          <div className="flex justify-between items-center mb-5">
            <h3 className="font-semibold text-gray-800">Financial Trend Analysis</h3>
            <div className="flex bg-gray-100 p-1 rounded-lg">
              <button
                onClick={() => setMetric('sales')}
                className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-all ${
                  metric === 'sales' ? 'bg-white shadow-sm text-blue-600' : 'text-gray-500'
                }`}
              >
                Revenue Flow
              </button>
              <button
                onClick={() => setMetric('profit')}
                className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-all ${
                  metric === 'profit' ? 'bg-white shadow-sm text-blue-600' : 'text-gray-500'
                }`}
              >
                Net Margin
              </button>
            </div>
          </div>
          
          <div className="flex-1 min-h-0">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={salesTrendData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f3f4f6" />
                <XAxis dataKey="month" tick={{ fontSize: 12, fill: '#6b7280' }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 12, fill: '#6b7280' }} axisLine={false} tickLine={false} />
                <Tooltip formatter={(value: any) => [`$${Number(value || 0).toLocaleString()}`]} contentStyle={{ border: 'none', borderRadius: '8px', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }} />
                <Legend iconType="circle" />
                {metric === 'sales' ? (
                  <>
                    <Line type="monotone" dataKey="Sales" stroke="#3b82f6" strokeWidth={3} activeDot={{ r: 8 }} />
                    <Line type="monotone" dataKey="Cost" stroke="#f43f5e" strokeWidth={2} />
                  </>
                ) : (
                  <Line type="monotone" dataKey="Profit" stroke="#10b981" strokeWidth={3} activeDot={{ r: 8 }} />
                )}
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Product Mix Distribution (Pie Chart) */}
        <div className="bg-white p-5 rounded-xl border border-gray-200 shadow-sm flex flex-col h-[400px]">
          <h3 className="font-semibold text-gray-800 mb-2 flex items-center gap-2">
            <PieIcon className="w-4 h-4" /> Market Share mix
          </h3>
          <p className="text-xs text-gray-400 mb-4">Volume distribution by core hardware modules.</p>
          
          <div className="flex-1 min-h-0 flex items-center justify-center relative">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={productDistribution}
                  cx="50%"
                  cy="50%"
                  innerRadius={70}
                  outerRadius={95}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {productDistribution.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip formatter={(value) => [`${value}%`]} />
              </PieChart>
            </ResponsiveContainer>
            
            {/* Center label */}
            <div className="absolute text-center">
              <p className="text-2xl font-bold text-gray-800">3 Categories</p>
              <p className="text-xs text-gray-400">Total mix</p>
            </div>
          </div>

          {/* Legend Grid */}
          <div className="mt-4 grid grid-cols-3 gap-2 text-center text-xs">
            {productDistribution.map((item, i) => (
              <div key={item.name}>
                <span className="inline-block w-2.5 h-2.5 rounded-full mr-1.5 align-middle" style={{ backgroundColor: COLORS[i] }} />
                <span className="text-gray-600 font-medium">{item.value}%</span>
                <p className="text-gray-400 truncate mt-0.5">{item.name}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
