import { useState } from 'react';
import { LoginPage } from './pages/LoginPage';
import { SignupPage } from './pages/SignupPage';
import { OverviewPage } from './pages/OverviewPage';
import { SettingsPage } from './pages/SettingsPage';
import { NewPredictionPage } from './pages/NewPredictionPage';
import { PredictionHistoryPage } from './pages/PredictionHistoryPage';
import { DashboardSidebar } from './components/DashboardSidebar';
import { DashboardHeader } from './components/DashboardHeader';

export default function App() {
  const [authState, setAuthState] = useState<'login' | 'signup' | 'authenticated'>('login');
  const [userRole, setUserRole] = useState<'doctor' | 'patient' | null>(null);
  const [currentPage, setCurrentPage] = useState('overview');

  const handleLogin = (role: 'doctor' | 'patient') => {
    setUserRole(role);
    setAuthState('authenticated');
    setCurrentPage('overview');
  };

  const handleSignup = (role: 'doctor' | 'patient') => {
    setUserRole(role);
    setAuthState('authenticated');
    setCurrentPage('overview');
  };

  const handleLogout = () => {
    setAuthState('login');
    setUserRole(null);
    setCurrentPage('overview');
  };

  // Show login page
  if (authState === 'login') {
    return <LoginPage onLogin={handleLogin} onSignup={() => setAuthState('signup')} />;
  }

  // Show signup page
  if (authState === 'signup') {
    return <SignupPage onSignup={handleSignup} onLogin={() => setAuthState('login')} />;
  }

  // Render page content based on current page
  const renderPage = () => {
    switch (currentPage) {
      case 'overview':
        return <OverviewPage userRole={userRole} />;
      case 'new-prediction':
        return <NewPredictionPage />;
      case 'history':
        return <PredictionHistoryPage userRole={userRole} />;
      case 'settings':
        return <SettingsPage userRole={userRole} />;
      default:
        return <OverviewPage userRole={userRole} />;
    }
  };

  return (
    <div className="min-h-screen bg-[#F7F9FC]">
      {/* Sidebar */}
      <DashboardSidebar
        currentPage={currentPage}
        onNavigate={setCurrentPage}
        userRole={userRole}
        onLogout={handleLogout}
      />

      {/* Main Content */}
      <div className="ml-56">
        {/* Header */}
        <DashboardHeader userRole={userRole} />

        {/* Page Content */}
        {renderPage()}
      </div>
    </div>
  );
}
