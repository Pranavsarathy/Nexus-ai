import { useState } from 'react';
import { Database, Play, Sparkles, Terminal, Table, ArrowRight, AlertTriangle } from 'lucide-react';

export default function NLSQL() {
  const [query, setQuery] = useState('');
  const [isExecuting, setIsExecuting] = useState(false);
  const [result, setResult] = useState<{ sql: string; data: any[] } | null>(null);

  const handleRun = (e: React.FormEvent) => {
    e.preventDefault();
    if (!query.trim()) return;

    setIsExecuting(true);
    setResult(null);

    // Simulate SQL translation and execution
    setTimeout(() => {
      setResult({
        sql: `SELECT date, product_name, SUM(sales) AS total_sales, SUM(profit) AS total_profit \nFROM transactions \nWHERE region = 'North' \nGROUP BY date, product_name \nORDER BY total_sales DESC \nLIMIT 5;`,
        data: [
          { date: '2025-01-05', product_name: 'Nexus Chip A1', total_sales: 18200, total_profit: 5460 },
          { date: '2025-01-02', product_name: 'Nexus Board V2', total_sales: 12400, total_profit: 3100 },
          { date: '2025-01-04', product_name: 'Tensor Core Lite', total_sales: 9800, total_profit: 3430 },
        ]
      });
      setIsExecuting(false);
    }, 200);
  };

  return (
    <div className="h-[calc(100vh-6rem)] flex flex-col gap-6">
      {/* Header */}
      <div className="bg-white p-5 rounded-xl border border-gray-200 shadow-sm shrink-0">
        <h2 className="text-xl font-bold text-gray-800 flex items-center gap-2">
          <Database className="w-5 h-5 text-blue-600" />
          Natural Language to SQL Engine
        </h2>
        <p className="text-sm text-gray-500 mt-1">Directly query your database schemas using plain English commands.</p>
      </div>

      <div className="flex-1 flex gap-6 min-h-0">
        {/* Left Column: Editor */}
        <div className="w-2/5 flex flex-col gap-6">
          <div className="bg-white rounded-xl border border-gray-200 p-5 shadow-sm flex flex-col flex-1">
            <h3 className="font-semibold text-gray-800 mb-3 flex items-center gap-2"><Sparkles className="w-4 h-4 text-blue-500" /> Natural Query</h3>
            <form onSubmit={handleRun} className="flex-1 flex flex-col justify-between">
              <textarea
                value={query}
                onChange={e => setQuery(e.target.value)}
                placeholder="e.g., Get top 5 sales in the North region grouped by product and date..."
                className="w-full border border-gray-300 rounded-lg p-3 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 flex-1 resize-none placeholder-gray-400"
              />
              <button
                type="submit"
                disabled={isExecuting || !query.trim()}
                className="w-full mt-4 bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400 text-white font-medium py-2.5 rounded-lg text-sm transition-colors flex items-center justify-center gap-2"
              >
                {isExecuting ? (
                  <><span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" /> Translating & Executing...</>
                ) : (
                  <><Play className="w-4 h-4" /> Run Query</>
                )}
              </button>
            </form>
          </div>
        </div>

        {/* Right Column: SQL & Data Preview */}
        <div className="flex-1 flex flex-col gap-6 overflow-hidden">
          {result ? (
            <>
              {/* Generated SQL Code Block */}
              <div className="bg-gray-900 rounded-xl p-5 shadow-sm border border-gray-800 flex flex-col max-h-[180px] shrink-0">
                <h4 className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2.5 flex items-center gap-2"><Terminal className="w-3.5 h-3.5" /> Generated SQL Dialect (PostgreSQL)</h4>
                <pre className="text-green-400 font-mono text-xs overflow-auto flex-1 leading-relaxed bg-black/30 p-3 rounded border border-gray-800">
                  {result.sql}
                </pre>
              </div>

              {/* Output Data Table */}
              <div className="bg-white rounded-xl border border-gray-200 shadow-sm flex-1 flex flex-col min-h-0">
                <div className="p-4 border-b border-gray-100 bg-gray-50/50 flex items-center gap-2">
                  <Table className="w-4 h-4 text-blue-500" />
                  <h4 className="font-semibold text-gray-800 text-sm">Query Results</h4>
                </div>
                <div className="overflow-auto flex-1">
                  <table className="w-full text-left border-collapse text-xs">
                    <thead className="bg-gray-50 text-gray-600 border-b border-gray-100 sticky top-0">
                      <tr>
                        {Object.keys(result.data[0]).map((key) => (
                          <th key={key} className="p-3 font-semibold">{key.replace('_', ' ').toUpperCase()}</th>
                        ))}
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100 text-gray-700">
                      {result.data.map((row, i) => (
                        <tr key={i} className="hover:bg-gray-50/50 transition-colors">
                          {Object.values(row).map((val: any, j) => (
                            <td key={j} className="p-3 font-mono">
                              {typeof val === 'number' && val > 100 ? `$${val.toLocaleString()}` : val}
                            </td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </>
          ) : (
            <div className="flex-1 bg-white rounded-xl border border-gray-200 shadow-sm flex flex-col items-center justify-center text-gray-400">
              <Database className="w-12 h-12 mb-2 opacity-30" />
              <p className="text-sm">Run a natural query to translate it into a SQL statement and pull database records.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
