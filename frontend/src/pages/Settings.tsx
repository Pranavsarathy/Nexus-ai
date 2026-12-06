import { useState } from 'react';
import { Settings, Shield, Key, Sliders, Database, EyeOff } from 'lucide-react';

export default function SettingsPage() {
  const [modelKey, setModelKey] = useState('sk-••••••••••••••••••••••••3a8c');
  const [showKey, setShowKey] = useState(false);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center bg-white p-5 rounded-xl border border-gray-200 shadow-sm">
        <div>
          <h2 className="text-xl font-bold text-gray-800 flex items-center gap-2">
            <Settings className="w-5 h-5 text-blue-600" />
            System Configurations & Settings
          </h2>
          <p className="text-sm text-gray-500 mt-1">Configure global API tokens, database connection clusters, and security policies.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Side: Keys */}
        <div className="lg:col-span-2 space-y-6">
          {/* API keys */}
          <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm space-y-4">
            <h3 className="font-semibold text-gray-800 text-sm border-b border-gray-100 pb-2 flex items-center gap-2">
              <Key className="w-4 h-4 text-blue-500" /> API Keys Configuration
            </h3>
            
            <div>
              <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1.5">OpenAI API Token</label>
              <div className="relative">
                <input
                  type={showKey ? 'text' : 'password'}
                  value={modelKey}
                  onChange={e => setModelKey(e.target.value)}
                  className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 font-mono"
                />
                <button
                  type="button"
                  onClick={() => setShowKey(!showKey)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 text-xs font-semibold"
                >
                  {showKey ? 'Hide' : 'Reveal'}
                </button>
              </div>
            </div>
          </div>

          {/* Infrastructure */}
          <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm space-y-4">
            <h3 className="font-semibold text-gray-800 text-sm border-b border-gray-100 pb-2 flex items-center gap-2">
              <Database className="w-4 h-4 text-blue-500" /> Database Clustering
            </h3>
            
            <div>
              <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1.5">PostgreSQL Connection URI</label>
              <input
                type="text"
                defaultValue="postgresql://admin:nexus_prod_pass@localhost:5432/nexus_ai"
                className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 font-mono text-gray-600 bg-gray-50"
                disabled
              />
            </div>
          </div>
        </div>

        {/* Right Side: Security Policies */}
        <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm space-y-4">
          <h3 className="font-semibold text-gray-800 text-sm border-b border-gray-100 pb-2 flex items-center gap-2">
            <Shield className="w-4 h-4 text-blue-500" /> Security Policies
          </h3>
          
          <div className="space-y-4">
            <label className="flex items-center justify-between cursor-pointer">
              <span className="text-sm font-medium text-gray-700">Audit Logging</span>
              <input type="checkbox" defaultChecked className="text-blue-600 rounded" />
            </label>

            <label className="flex items-center justify-between cursor-pointer">
              <span className="text-sm font-medium text-gray-700">Enforce MFA Policies</span>
              <input type="checkbox" className="text-blue-600 rounded" />
            </label>

            <label className="flex items-center justify-between cursor-pointer">
              <span className="text-sm font-medium text-gray-700">Rate Limiting API</span>
              <input type="checkbox" defaultChecked className="text-blue-600 rounded" />
            </label>
          </div>
        </div>
      </div>
    </div>
  );
}
