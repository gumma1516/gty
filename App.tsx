import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { useAuth } from './context/AuthContext';
import { UserRole } from './types';
import Sidebar from './components/common/Sidebar';
import ReceptionDashboard from './pages/ReceptionDashboard';
import DoctorDashboard from './pages/DoctorDashboard';
import NurseDashboard from './pages/NurseDashboard';
import LabDashboard from './pages/LabDashboard';
import PatientPortal from './pages/PatientPortal';
import BillingDashboard from './pages/BillingDashboard';
import HomePage from './pages/HomePage';
import LoginPage from './pages/LoginPage';

const ROLE_ROUTES: Record<string, UserRole[]> = {
  '/reception': [UserRole.Reception],
  '/doctor': [UserRole.Doctor],
  '/nurse': [UserRole.Nurse],
  '/lab': [UserRole.LabTechnician],
  '/patient-portal': [UserRole.Patient],
  '/billing': [UserRole.Billing],
};

const RoleGuard: React.FC<{ allowedRoles: UserRole[]; children: React.ReactNode }> = ({ allowedRoles, children }) => {
  const { currentUserRole } = useAuth();
  if (!currentUserRole || !allowedRoles.includes(currentUserRole)) {
    return <Navigate to="/" replace />;
  }
  return <>{children}</>;
};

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

  return (
    <div className="flex h-full bg-background text-text-primary">
      {currentUserRole && <Sidebar currentUserRole={currentUserRole} />}
      <main className="flex-1 overflow-y-auto">
        <div className="p-4 sm:p-6 lg:p-8">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/reception" element={<RoleGuard allowedRoles={ROLE_ROUTES['/reception']}><ReceptionDashboard /></RoleGuard>} />
            <Route path="/doctor" element={<RoleGuard allowedRoles={ROLE_ROUTES['/doctor']}><DoctorDashboard /></RoleGuard>} />
            <Route path="/nurse" element={<RoleGuard allowedRoles={ROLE_ROUTES['/nurse']}><NurseDashboard /></RoleGuard>} />
            <Route path="/lab" element={<RoleGuard allowedRoles={ROLE_ROUTES['/lab']}><LabDashboard /></RoleGuard>} />
            <Route path="/patient-portal" element={<RoleGuard allowedRoles={ROLE_ROUTES['/patient-portal']}><PatientPortal /></RoleGuard>} />
            <Route path="/billing" element={<RoleGuard allowedRoles={ROLE_ROUTES['/billing']}><BillingDashboard /></RoleGuard>} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </div>
      </main>
    </div>
  );
};

export default App;
