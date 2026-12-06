import { useState } from 'react';
import { Upload, Database, Eye, Trash2, CheckCircle, BarChart3, AlertCircle } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

interface Dataset {
  id: string;
  name: string;
  rows: number;
  cols: number;
  size: string;
  uploadedAt: string;
  data: any[];
}

export default function Datasets() {
  const navigate = useNavigate();
  const [datasets, setDatasets] = useState<Dataset[]>([
    {
      id: '1',
      name: 'sales_performance_2025.csv',
      rows: 1250,
      cols: 6,
      size: '142 KB',
      uploadedAt: '2 hours ago',
      data: [
        { Date: '2025-01-01', Product: 'Nexus Chip A1', Sales: 5200, Profit: 1560, Region: 'North', Status: 'Completed' },
        { Date: '2025-01-02', Product: 'Nexus Board V2', Sales: 3400, Profit: 850, Region: 'East', Status: 'Completed' },
        { Date: '2025-01-03', Product: 'Tensor Core Lite', Sales: 7800, Profit: 2730, Region: 'West', Status: 'Completed' },
        { Date: '2025-01-04', Product: 'Nexus Chip A1', Sales: 6100, Profit: 1830, Region: 'South', Status: 'Pending' },
        { Date: '2025-01-05', Product: 'Nexus Board V2', Sales: 2900, Profit: 725, Region: 'North', Status: 'Completed' },
      ]
    }
  ]);

  const [selectedDataset, setSelectedDataset] = useState<Dataset | null>(datasets[0]);
  const [isDragging, setIsDragging] = useState(false);

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      processUploadedFile(e.dataTransfer.files[0]);
    }
  };

  const handleFileInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      processUploadedFile(e.target.files[0]);
    }
  };

  const processUploadedFile = (file: File) => {
    // Simulated upload processing
    const newDataset: Dataset = {
      id: Date.now().toString(),
      name: file.name,
      rows: Math.floor(Math.random() * 500) + 100,
      cols: 5,
      size: (file.size / 1024).toFixed(1) + ' KB',
      uploadedAt: 'Just now',
      data: [
        { Date: '2025-01-01', Product: 'AI Chipset Beta', Sales: 4500, Profit: 1100, Region: 'East' },
        { Date: '2025-01-02', Product: 'Compute Module', Sales: 6200, Profit: 1900, Region: 'West' },
        { Date: '2025-01-03', Product: 'AI Chipset Beta', Sales: 3100, Profit: 620, Region: 'North' },
      ]
    };
    setDatasets(prev => [newDataset, ...prev]);
    setSelectedDataset(newDataset);
  };

  const handleDelete = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    const updated = datasets.filter(d => d.id !== id);
    setDatasets(updated);
    if (selectedDataset?.id === id) {
      setSelectedDataset(updated[0] || null);
    }
  };

  return (
    <div className="flex h-[calc(100vh-6rem)] gap-6">
      {/* Sidebar / Upload Panel */}
      <div className="w-1/3 flex flex-col gap-6">
        {/* Upload Card */}
        <div className="bg-white rounded-xl border border-gray-200 p-5 shadow-sm">
          <h3 className="font-semibold text-gray-800 mb-4">Upload Dataset</h3>
          <label
            onDragOver={handleDragOver}
            onDragLeave={handleDragLeave}
            onDrop={handleDrop}
            className={`border-2 border-dashed rounded-lg p-6 flex flex-col items-center justify-center text-center cursor-pointer transition-all ${
              isDragging ? 'border-blue-500 bg-blue-50' : 'border-gray-300 hover:border-blue-400 hover:bg-gray-50'
            }`}
          >
            <input type="file" className="hidden" accept=".csv" onChange={handleFileInput} />
            <Upload className={`w-8 h-8 mb-2 ${isDragging ? 'text-blue-600 animate-bounce' : 'text-blue-500'}`} />
            <p className="text-sm font-semibold text-gray-700">Drag & Drop CSV dataset</p>
            <p className="text-xs text-gray-400 mt-1">Accepts tabular .csv files up to 50MB</p>
          </label>
        </div>

        {/* Datasets List */}
        <div className="bg-white rounded-xl border border-gray-200 shadow-sm flex-1 flex flex-col min-h-0">
          <div className="p-4 border-b border-gray-100 bg-gray-50/50">
            <h3 className="font-semibold text-gray-800">Available Datasets</h3>
          </div>
          <div className="overflow-y-auto p-4 flex-1 space-y-3">
            {datasets.map((dataset) => (
              <div
                key={dataset.id}
                onClick={() => setSelectedDataset(dataset)}
                className={`p-3 border rounded-lg cursor-pointer flex items-center justify-between transition-all ${
                  selectedDataset?.id === dataset.id
                    ? 'border-blue-500 bg-blue-50/40 shadow-sm'
                    : 'border-gray-100 hover:border-gray-300 hover:bg-gray-50'
                }`}
              >
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 bg-blue-100 text-blue-600 rounded-lg flex items-center justify-center">
                    <Database className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-gray-800 truncate max-w-[150px]">{dataset.name}</p>
                    <p className="text-xs text-gray-400 mt-0.5">{dataset.rows} rows • {dataset.size}</p>
                  </div>
                </div>
                <button
                  onClick={(e) => handleDelete(dataset.id, e)}
                  className="text-gray-400 hover:text-red-500 transition-colors p-1"
                  aria-label="Delete dataset"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Preview Section */}
      <div className="flex-1 bg-white rounded-xl border border-gray-200 shadow-sm flex flex-col min-h-0">
        {selectedDataset ? (
          <>
            <div className="p-5 border-b border-gray-100 flex justify-between items-center bg-gray-50/30">
              <div>
                <h3 className="font-semibold text-gray-800">{selectedDataset.name}</h3>
                <p className="text-xs text-gray-500 mt-1">Uploaded {selectedDataset.uploadedAt}</p>
              </div>
              <button
                onClick={() => navigate('/analytics')}
                className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white font-medium px-4 py-2 rounded-lg text-sm transition-colors"
              >
                <BarChart3 className="w-4 h-4" /> Analyze Dataset
              </button>
            </div>

            {/* Quick Stats Banner */}
            <div className="grid grid-cols-3 border-b border-gray-100 bg-gray-50/20 text-center py-4">
              <div>
                <p className="text-xs text-gray-500 uppercase tracking-wider font-semibold">Total Records</p>
                <p className="text-xl font-bold text-gray-800 mt-0.5">{selectedDataset.rows}</p>
              </div>
              <div className="border-x border-gray-100">
                <p className="text-xs text-gray-500 uppercase tracking-wider font-semibold">Attributes</p>
                <p className="text-xl font-bold text-gray-800 mt-0.5">{selectedDataset.cols} columns</p>
              </div>
              <div>
                <p className="text-xs text-gray-500 uppercase tracking-wider font-semibold">Quality Index</p>
                <p className="text-xl font-bold text-green-600 mt-0.5 flex items-center justify-center gap-1">
                  <CheckCircle className="w-4 h-4" /> 100% Valid
                </p>
              </div>
            </div>

            {/* Table Area */}
            <div className="flex-1 overflow-auto">
              <table className="w-full text-left border-collapse text-sm">
                <thead className="bg-gray-50 text-gray-600 border-b border-gray-100 sticky top-0">
                  <tr>
                    {Object.keys(selectedDataset.data[0]).map((key) => (
                      <th key={key} className="p-4 font-semibold">{key}</th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100 text-gray-700">
                  {selectedDataset.data.map((row, i) => (
                    <tr key={i} className="hover:bg-gray-50/55 transition-colors">
                      {Object.values(row).map((val: any, j) => (
                        <td key={j} className="p-4">
                          {typeof val === 'number' && val > 100 ? `$${val.toLocaleString()}` : val}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </>
        ) : (
          <div className="flex-1 flex flex-col items-center justify-center text-gray-400">
            <AlertCircle className="w-12 h-12 mb-2 opacity-30" />
            <p>No dataset selected. Ingest a CSV dataset to get started.</p>
          </div>
        )}
      </div>
    </div>
  );
}
