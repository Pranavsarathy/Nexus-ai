import { useState } from 'react';
import { Upload, FileText, Search, Trash2, CheckCircle, Clock, FileWarning, BrainCircuit } from 'lucide-react';

export default function Documents() {
  const [documents, setDocuments] = useState([
    { id: 1, name: 'HR_Policy_2025.pdf', status: 'processed', date: '2 hrs ago', size: '2.4 MB' },
    { id: 2, name: 'Q3_Financial_Report.pdf', status: 'processed', date: '1 day ago', size: '5.1 MB' },
    { id: 3, name: 'System_Architecture_v2.docx', status: 'processing', date: 'Just now', size: '1.2 MB' },
  ]);
  const [query, setQuery] = useState('');
  const [answer, setAnswer] = useState('');
  const [isSearching, setIsSearching] = useState(false);

  const [isDragging, setIsDragging] = useState(false);

  const handleQuery = (e: React.FormEvent) => {
    e.preventDefault();
    if (!query.trim()) return;
    
    setIsSearching(true);
    // Simulate RAG retrieval and generation
    setTimeout(() => {
      setAnswer(`Based on the retrieved documents (HR_Policy_2025.pdf, Q3_Financial_Report.pdf), the requested information indicates a 15% increase in operational budget allocation for the engineering division, while maintaining standard remote work protocols as defined in section 4.2 of the policy handbook.

**Sources Used:**
- Q3_Financial_Report.pdf (Page 12)
- HR_Policy_2025.pdf (Page 8)`);
      setIsSearching(false);
    }, 200);
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      addFile(e.dataTransfer.files[0]);
    }
  };

  const handleFileInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      addFile(e.target.files[0]);
    }
  };

  const addFile = (file: File) => {
    const newDoc = {
      id: Date.now(),
      name: file.name,
      status: 'processing',
      date: 'Just now',
      size: (file.size / (1024 * 1024)).toFixed(1) + ' MB'
    };
    setDocuments(prev => [newDoc, ...prev]);
    
    // Simulate processing completion
    setTimeout(() => {
      setDocuments(prev => prev.map(d => d.id === newDoc.id ? { ...d, status: 'processed' } : d));
    }, 200);
  };

  return (
    <div className="flex h-[calc(100vh-6rem)] gap-6">
      {/* Left Column - Document Management */}
      <div className="w-1/3 flex flex-col gap-6">
        {/* Upload Zone */}
        <div className="bg-white rounded-xl border border-gray-200 p-6 shadow-sm">
          <h3 className="font-semibold text-gray-800 mb-4">Upload Document</h3>
          <label 
            onDragOver={handleDragOver}
            onDragLeave={handleDragLeave}
            onDrop={handleDrop}
            className={`border-2 border-dashed rounded-lg p-8 flex flex-col items-center justify-center text-center transition-colors cursor-pointer
              ${isDragging ? 'border-blue-500 bg-blue-50' : 'border-gray-300 hover:bg-blue-50 hover:border-blue-400'}`}
          >
            <input type="file" className="hidden" onChange={handleFileInput} accept=".pdf,.doc,.docx,.txt" />
            <Upload className={`w-8 h-8 mb-3 ${isDragging ? 'text-blue-600 animate-bounce' : 'text-blue-500'}`} />
            <p className="text-sm font-medium text-gray-700">{isDragging ? 'Drop file here' : 'Click to upload or drag & drop'}</p>
            <p className="text-xs text-gray-500 mt-1">PDF, DOCX, TXT (Max 50MB)</p>
          </label>
        </div>

        {/* Document List */}
        <div className="bg-white rounded-xl border border-gray-200 shadow-sm flex-1 flex flex-col overflow-hidden">
          <div className="p-4 border-b border-gray-100 bg-gray-50/50">
            <h3 className="font-semibold text-gray-800">Knowledge Base</h3>
          </div>
          <div className="overflow-y-auto p-4 space-y-3">
            {documents.map((doc) => (
              <div key={doc.id} className="flex items-center justify-between p-3 border border-gray-100 rounded-lg hover:border-blue-200 transition-colors">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-purple-100 text-purple-600 rounded-lg flex items-center justify-center shrink-0">
                    <FileText className="w-5 h-5" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-sm font-medium text-gray-800 truncate">{doc.name}</p>
                    <div className="flex items-center gap-2 mt-0.5">
                      <span className="text-xs text-gray-500">{doc.size}</span>
                      <span className="text-xs text-gray-300">•</span>
                      <span className="text-xs text-gray-500">{doc.date}</span>
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-3 pl-2">
                  {doc.status === 'processed' ? (
                    <span title="Processed & Vectorized"><CheckCircle className="w-4 h-4 text-green-500" /></span>
                  ) : doc.status === 'processing' ? (
                    <span title="Processing..."><Clock className="w-4 h-4 text-yellow-500 animate-pulse" /></span>
                  ) : (
                    <FileWarning className="w-4 h-4 text-red-500" />
                  )}
                  <button className="text-gray-400 hover:text-red-500 transition-colors">
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Right Column - Semantic Search / RAG */}
      <div className="flex-1 bg-white rounded-xl border border-gray-200 shadow-sm flex flex-col overflow-hidden">
        <div className="p-5 border-b border-gray-100">
          <h3 className="font-semibold text-gray-800">Document Intelligence (RAG)</h3>
          <p className="text-sm text-gray-500">Ask questions across all your ingested documents.</p>
        </div>
        
        <div className="flex-1 p-6 overflow-y-auto bg-gray-50/30">
          {answer ? (
            <div className="bg-blue-50 border border-blue-100 rounded-lg p-5">
              <div className="flex items-center gap-2 mb-3">
                <BrainCircuit className="w-5 h-5 text-blue-600" />
                <h4 className="font-semibold text-blue-900">AI Synthesis</h4>
              </div>
              <div className="text-sm text-blue-800 whitespace-pre-line leading-relaxed">
                {answer}
              </div>
            </div>
          ) : (
            <div className="h-full flex flex-col items-center justify-center text-gray-400">
              <Search className="w-12 h-12 mb-3 opacity-20" />
              <p>Type a query below to search your knowledge base.</p>
            </div>
          )}
        </div>

        <div className="p-5 border-t border-gray-100 bg-white">
          <form onSubmit={handleQuery} className="relative">
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="e.g., What are the remote work policies for engineering?"
              className="w-full bg-gray-50 border border-gray-300 text-gray-800 rounded-xl pl-4 pr-32 py-3.5 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all shadow-sm"
              disabled={isSearching}
            />
            <button
              type="submit"
              disabled={isSearching || !query.trim()}
              className="absolute right-2 top-2 bottom-2 bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400 text-white font-medium rounded-lg px-6 transition-colors flex items-center gap-2"
            >
              {isSearching ? (
                <><span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" /> Thinking...</>
              ) : (
                'Search'
              )}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
