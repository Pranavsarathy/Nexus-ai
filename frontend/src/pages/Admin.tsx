import { useState } from 'react';
import { ShieldCheck, User, Users, ShieldAlert, FileText, CheckCircle } from 'lucide-react';

interface AuditLog {
  id: string;
  user: string;
  action: string;
  ip: string;
  time: string;
}

export default function Admin() {
  const [users, setUsers] = useState([
    { id: 1, name: 'Admin Account', email: 'admin@nexus-ai.com', role: 'ADMIN', status: 'active' },
    { id: 2, name: 'Sarah Analyst', email: 'sarah@nexus-ai.com', role: 'ANALYST', status: 'active' },
    { id: 3, name: 'Guest account', email: 'guest@nexus-ai.com', role: 'USER', status: 'active' },
  ]);

  const [auditLogs, setAuditLogs] = useState<AuditLog[]>([
    { id: '1', user: 'admin@nexus-ai.com', action: 'Modified PostgreSQL Connection parameters.', ip: '192.168.1.1', time: '10 mins ago' },
    { id: '2', user: 'guest@nexus-ai.com', action: 'Successful JWT login token generation.', ip: '192.168.1.14', time: '12 mins ago' },
    { id: '3', user: 'admin@nexus-ai.com', action: 'Deployed model version v2.1.0-xgboost to prod endpoint.', ip: '192.168.1.1', time: '2 hours ago' },
  ]);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center bg-white p-5 rounded-xl border border-gray-200 shadow-sm">
        <div>
          <h2 className="text-xl font-bold text-gray-800 flex items-center gap-2">
            <ShieldCheck className="w-5 h-5 text-blue-600" />
            Admin Panel & Governance
          </h2>
          <p className="text-sm text-gray-500 mt-1">Review active system users, manage RBAC privileges, and audit governance actions.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Users (RBAC) */}
        <div className="lg:col-span-2 bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden flex flex-col">
          <div className="p-4 border-b border-gray-100 bg-gray-50/50 flex justify-between items-center">
            <h3 className="font-semibold text-gray-800 text-sm flex items-center gap-2"><Users className="w-4 h-4 text-blue-500" /> Active System Users</h3>
          </div>
          <table className="w-full text-left border-collapse text-sm">
            <thead className="bg-gray-50 text-gray-600 border-b border-gray-100">
              <tr>
                <th className="p-4 font-semibold">User Details</th>
                <th className="p-4 font-semibold">Role</th>
                <th className="p-4 font-semibold">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100 text-gray-700">
              {users.map((user) => (
                <tr key={user.id} className="hover:bg-gray-50/50 transition-colors">
                  <td className="p-4">
                    <p className="font-medium text-gray-800">{user.name}</p>
                    <p className="text-xs text-gray-400 mt-0.5">{user.email}</p>
                  </td>
                  <td className="p-4">
                    <span className="font-mono text-xs font-semibold">{user.role}</span>
                  </td>
                  <td className="p-4">
                    <span className="inline-flex items-center gap-1 bg-green-100 text-green-800 text-xs px-2 py-0.5 rounded-full font-medium">
                      <CheckCircle className="w-3 h-3" /> ACTIVE
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Audit Trail */}
        <div className="bg-white rounded-xl border border-gray-200 shadow-sm flex flex-col">
          <div className="p-4 border-b border-gray-100 bg-gray-50/50">
            <h3 className="font-semibold text-gray-800 text-sm flex items-center gap-2"><FileText className="w-4 h-4 text-blue-500" /> Audit Trail Log</h3>
          </div>
          <div className="p-4 space-y-4 overflow-y-auto max-h-[350px]">
            {auditLogs.map((log) => (
              <div key={log.id} className="p-3 border border-gray-100 rounded-lg space-y-1.5 bg-gray-50/20">
                <div className="flex justify-between items-center text-xs font-semibold text-gray-400">
                  <span className="text-gray-600">{log.user}</span>
                  <span>{log.time}</span>
                </div>
                <p className="text-xs text-gray-500 leading-relaxed font-mono">{log.action}</p>
                <p className="text-[10px] text-gray-400 font-mono">IP Address: {log.ip}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
