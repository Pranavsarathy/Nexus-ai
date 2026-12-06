import { useState } from 'react';
import { FileText, Download, Check, RefreshCw } from 'lucide-react';

export default function Reports() {
  const [isGenerating, setIsGenerating] = useState(false);
  const [reportReady, setReportReady] = useState(false);

  const generateReport = () => {
    setIsGenerating(true);
    setReportReady(false);
    setTimeout(() => {
      setIsGenerating(false);
      setReportReady(true);
    }, 200);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center bg-white p-5 rounded-xl border border-gray-200 shadow-sm">
        <div>
          <h2 className="text-xl font-bold text-gray-800 flex items-center gap-2">
            <FileText className="w-5 h-5 text-blue-600" />
            Professional Report Generator
          </h2>
          <p className="text-sm text-gray-500 mt-1">Select key metrics, anomaly logs, and model performance matrixes to export a structured PDF report.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Report Settings */}
        <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm space-y-6">
          <h3 className="font-semibold text-gray-800 text-sm border-b border-gray-100 pb-2">Export Parameters</h3>
          
          <div className="space-y-4">
            <label className="flex items-start gap-3 cursor-pointer">
              <input type="checkbox" defaultChecked className="mt-1 text-blue-600 rounded" />
              <div>
                <span className="text-sm font-medium text-gray-800">AutoML Model Comparison Metrics</span>
                <p className="text-xs text-gray-400 mt-0.5">Includes Accuracy, F1 score, and confusion matrix data.</p>
              </div>
            </label>

            <label className="flex items-start gap-3 cursor-pointer">
              <input type="checkbox" defaultChecked className="mt-1 text-blue-600 rounded" />
              <div>
                <span className="text-sm font-medium text-gray-800">Detected System Anomalies Logs</span>
                <p className="text-xs text-gray-400 mt-0.5">Lists all telemetry deviations scanned during active windows.</p>
              </div>
            </label>

            <label className="flex items-start gap-3 cursor-pointer">
              <input type="checkbox" className="mt-1 text-blue-600 rounded" />
              <div>
                <span className="text-sm font-medium text-gray-800">Interactive Analytics Graphs</span>
                <p className="text-xs text-gray-400 mt-0.5">Captures revenue trend lines and market mix donut distributions.</p>
              </div>
            </label>
          </div>

          <button
            onClick={generateReport}
            disabled={isGenerating}
            className="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-blue-300 text-white font-medium py-2.5 rounded-lg text-sm transition-colors flex items-center justify-center gap-2"
          >
            {isGenerating ? (
              <><RefreshCw className="w-4 h-4 animate-spin" /> Synthesizing PDF...</>
            ) : (
              'Compile Enterprise Report'
            )}
          </button>
        </div>

        {/* Output Download Status */}
        <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm flex flex-col items-center justify-center text-center">
          {reportReady ? (
            <div className="space-y-4 max-w-sm">
              <div className="w-16 h-16 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto">
                <Check className="w-8 h-8" />
              </div>
              <h3 className="font-bold text-gray-800 text-lg">Report Compiled Successfully</h3>
              <p className="text-sm text-gray-500">The PDF report is generated containing all selected metrics, analytics graphs, and anomaly telemetry reports.</p>
              
              <a
                href="#"
                onClick={(e) => e.preventDefault()}
                className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white font-semibold px-6 py-2.5 rounded-lg text-sm transition-colors shadow-sm w-full justify-center"
              >
                <Download className="w-4 h-4" /> Download PDF Report
              </a>
            </div>
          ) : (
            <div className="text-gray-400 space-y-2">
              <FileText className="w-12 h-12 mx-auto opacity-30" />
              <p className="text-sm">Click "Compile Enterprise Report" on the left to review download links.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
