import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import MainLayout from './layouts/MainLayout';
import Dashboard from './pages/Dashboard';
import Login from './pages/Login';
import Register from './pages/Register';
import Documents from './pages/Documents';
import AIChat from './pages/AIChat';
import MLStudio from './pages/MLStudio';
import Datasets from './pages/Datasets';
import Analytics from './pages/Analytics';
import Projects from './pages/Projects';
import NLSQL from './pages/NLSQL';
import Models from './pages/Models';
import Predictions from './pages/Predictions';
import Forecasting from './pages/Forecasting';
import Anomalies from './pages/Anomalies';
import Vision from './pages/Vision';
import Agents from './pages/Agents';
import Reports from './pages/Reports';
import Alerts from './pages/Alerts';
import SettingsPage from './pages/Settings';
import Admin from './pages/Admin';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Auth Routes */}
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* App Routes */}
        <Route path="/" element={<MainLayout />}>
          <Route index element={<Navigate to="/dashboard" replace />} />
          <Route path="dashboard" element={<Dashboard />} />
          <Route path="projects" element={<Projects />} />
          <Route path="chat" element={<AIChat />} />
          <Route path="documents" element={<Documents />} />
          <Route path="datasets" element={<Datasets />} />
          <Route path="analytics" element={<Analytics />} />
          <Route path="sql" element={<NLSQL />} />
          <Route path="ml-studio" element={<MLStudio />} />
          <Route path="models" element={<Models />} />
          <Route path="predictions" element={<Predictions />} />
          <Route path="forecasting" element={<Forecasting />} />
          <Route path="anomalies" element={<Anomalies />} />
          <Route path="vision" element={<Vision />} />
          <Route path="agents" element={<Agents />} />
          <Route path="reports" element={<Reports />} />
          <Route path="alerts" element={<Alerts />} />
          <Route path="settings" element={<SettingsPage />} />
          <Route path="admin" element={<Admin />} />
        </Route>

        <Route path="*" element={<Navigate to="/login" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

function Placeholder({ title }: { title: string }) {
  return (
    <div className="flex items-center justify-center h-64">
      <div className="text-center">
        <h2 className="text-2xl font-bold text-gray-700">{title}</h2>
        <p className="text-gray-400 mt-2">This module is under active development.</p>
      </div>
    </div>
  );
}

export default App;
