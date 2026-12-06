import { useState } from 'react';
import { Database, Plus, Search, Folder, Calendar, ArrowRight, User } from 'lucide-react';

interface Project {
  id: string;
  name: string;
  description: string;
  datasetsCount: number;
  modelsCount: number;
  updatedAt: string;
  owner: string;
}

export default function Projects() {
  const [projects, setProjects] = useState<Project[]>([
    { id: '1', name: 'Nexus AI Chip Production Optimization', description: 'ML-driven yields analysis and predictive modeling for silicon wafer manufacturing.', datasetsCount: 4, modelsCount: 2, updatedAt: '3 hours ago', owner: 'Admin' },
    { id: '2', name: 'Retail Demand Forecasting', description: 'Time-series forecasting on SKU sales across regional supermarkets.', datasetsCount: 2, modelsCount: 3, updatedAt: '1 day ago', owner: 'Analyst Sarah' },
    { id: '3', name: 'Document Ingestion RAG', description: 'Semantic search engine for company compliance guidelines & safety regulations.', datasetsCount: 1, modelsCount: 1, updatedAt: '3 days ago', owner: 'Admin' },
  ]);

  const [search, setSearch] = useState('');
  const [showModal, setShowModal] = useState(false);
  const [newProj, setNewProj] = useState({ name: '', description: '' });

  const handleCreate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newProj.name.trim()) return;

    const project: Project = {
      id: Date.now().toString(),
      name: newProj.name,
      description: newProj.description,
      datasetsCount: 0,
      modelsCount: 0,
      updatedAt: 'Just now',
      owner: 'Admin'
    };

    setProjects([project, ...projects]);
    setNewProj({ name: '', description: '' });
    setShowModal(false);
  };

  const filtered = projects.filter(p => p.name.toLowerCase().includes(search.toLowerCase()));

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center bg-white p-5 rounded-xl border border-gray-200 shadow-sm">
        <div>
          <h2 className="text-xl font-bold text-gray-800 flex items-center gap-2">
            <Folder className="w-5 h-5 text-blue-600" />
            Projects Workspace
          </h2>
          <p className="text-sm text-gray-500 mt-1">Manage and isolate your datasets, RAG document corpuses, and AutoML pipelines.</p>
        </div>
        <button
          onClick={() => setShowModal(true)}
          className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white font-medium px-4 py-2 rounded-lg text-sm transition-colors shadow-sm"
        >
          <Plus className="w-4 h-4" /> New Project
        </button>
      </div>

      {/* Filter and Search */}
      <div className="flex items-center gap-3 bg-white p-4 rounded-xl border border-gray-200 shadow-sm">
        <div className="flex items-center gap-2 bg-gray-50 border border-gray-200 rounded-lg px-3 py-2 w-80 focus-within:ring-2 focus-within:ring-blue-500 focus-within:bg-white transition-all">
          <Search className="w-4 h-4 text-gray-400" />
          <input
            type="text"
            placeholder="Search projects..."
            value={search}
            onChange={e => setSearch(e.target.value)}
            className="bg-transparent text-sm outline-none w-full text-gray-700 placeholder-gray-400"
          />
        </div>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filtered.map(project => (
          <div key={project.id} className="bg-white rounded-xl border border-gray-200 shadow-sm hover:shadow-md transition-shadow flex flex-col justify-between">
            <div className="p-5">
              <div className="w-10 h-10 bg-blue-50 text-blue-600 rounded-lg flex items-center justify-center mb-4">
                <Folder className="w-5 h-5" />
              </div>
              <h3 className="font-semibold text-gray-800 text-lg hover:text-blue-600 transition-colors cursor-pointer">{project.name}</h3>
              <p className="text-sm text-gray-500 mt-2 line-clamp-3 leading-relaxed">{project.description}</p>
            </div>

            <div className="p-5 border-t border-gray-100 bg-gray-50/50 rounded-b-xl flex justify-between items-center">
              <div className="flex gap-4 text-xs text-gray-500 font-medium">
                <span>{project.datasetsCount} Datasets</span>
                <span>{project.modelsCount} Models</span>
              </div>
              <div className="flex items-center gap-1.5 text-xs text-blue-600 hover:text-blue-700 font-semibold cursor-pointer">
                Enter <ArrowRight className="w-3.5 h-3.5" />
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl border border-gray-200 shadow-xl w-full max-w-md overflow-hidden">
            <div className="p-5 border-b border-gray-100 bg-gray-50">
              <h3 className="font-semibold text-gray-800">Create New Project</h3>
            </div>
            <form onSubmit={handleCreate} className="p-5 space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">Project Name</label>
                <input
                  type="text"
                  required
                  value={newProj.name}
                  onChange={e => setNewProj({ ...newProj, name: e.target.value })}
                  placeholder="e.g., Financial Risk Analysis"
                  className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">Description</label>
                <textarea
                  value={newProj.description}
                  onChange={e => setNewProj({ ...newProj, description: e.target.value })}
                  placeholder="Describe project objectives and features..."
                  rows={4}
                  className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <div className="flex justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setShowModal(false)}
                  className="px-4 py-2 border border-gray-300 rounded-lg text-sm text-gray-700 hover:bg-gray-50"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-sm font-medium"
                >
                  Create
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
