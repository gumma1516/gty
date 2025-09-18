import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { useAuth } from './context/AuthContext';
import Sidebar from './components/common/Sidebar';
import ReceptionDashboard from './pages/ReceptionDashboard';
import DoctorDashboard from './pages/DoctorDashboard';
import NurseDashboard from './pages/NurseDashboard';
import LabDashboard from './pages/LabDashboard';
import PatientPortal from './pages/PatientPortal';
import BillingDashboard from './pages/BillingDashboard';
import HomePage from './pages/HomePage';
import LoginPage from './pages/LoginPage';

const App: React.FC = () => {
  const { isAuthenticated, currentUserRole } = useAuth();

  if (!isAuthenticated) {
    return (
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    );
  }

  // If authenticated, show the main layout
  return (
    <div className="flex h-full bg-background text-text-primary">
      {currentUserRole && <Sidebar currentUserRole={currentUserRole} />}
      <main className="flex-1 overflow-y-auto">
        <div className="p-4 sm:p-6 lg:p-8">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/reception" element={<ReceptionDashboard />} />
            <Route path="/doctor" element={<DoctorDashboard />} />
            <Route path="/nurse" element={<NurseDashboard />} />
            <Route path="/lab" element={<LabDashboard />} />
            <Route path="/patient-portal" element={<PatientPortal />} />
            <Route path="/billing" element={<BillingDashboard />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </div>
      </main>
    </div>
  );
};

export default App;
