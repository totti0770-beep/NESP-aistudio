import { useState, useEffect } from 'react';
import { Login } from './components/Login';
import { Layout } from './components/Layout';
import { Dashboard } from './components/Dashboard';
import { ShiftScheduler } from './components/ShiftScheduler';
import { QualityDashboard } from './components/QualityDashboard';
import { GovernanceDashboard } from './components/GovernanceDashboard';
import { DepartmentsDashboard } from './components/DepartmentsDashboard';
import { DevelopmentDashboard } from './components/DevelopmentDashboard';
import { PoliciesDashboard } from './components/PoliciesDashboard';
import { NewsDashboard } from './components/NewsDashboard';
import { AwardsDashboard } from './components/AwardsDashboard';
import { CommunityDashboard } from './components/CommunityDashboard';
import { SurveysDashboard } from './components/SurveysDashboard';
import { SettingsDashboard } from './components/SettingsDashboard';
import { PermissionsDashboard } from './components/PermissionsDashboard';
import { StaffingDashboard } from './components/StaffingDashboard';
import { SaudizationDashboard } from './components/SaudizationDashboard';
import { TurnoverDashboard } from './components/TurnoverDashboard';
import { ReportsDashboard } from './components/ReportsDashboard';
import { EmployeesDashboard } from './components/EmployeesDashboard';
import { Language } from './i18n';
import { ToastProvider } from './components/ToastProvider';

export default function App() {
  const [currentView, setCurrentView] = useState<string>('dashboard');
  const [language, setLanguage] = useState<Language>('ar');
  const [user, setUser] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const storedUser = localStorage.getItem('auth_user');
    if (storedUser) {
      try {
        setUser(JSON.parse(storedUser));
      } catch (e) {
        localStorage.removeItem('auth_user');
      }
    }
    setLoading(false);
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('auth_user');
    setUser(null);
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-950 flex items-center justify-center">
        <div className="w-8 h-8 border-4 border-blue-500 border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  if (!user) {
    return <Login language={language} onLogin={setUser} />;
  }

  return (
    <div dir={language === 'ar' ? 'rtl' : 'ltr'} className="font-sans">
      <Layout 
        user={user}
        currentView={currentView} 
        setCurrentView={setCurrentView}
        language={language}
        setLanguage={setLanguage}
        onLogout={handleLogout}
      >

        {currentView === 'dashboard' ? (
          <Dashboard language={language} />
        ) : currentView === 'schedule' ? (
          <ShiftScheduler language={language} />
        ) : currentView === 'quality' ? (
          <QualityDashboard language={language} />
        ) : currentView === 'governance' ? (
          <GovernanceDashboard language={language} />
        ) : currentView === 'departments' ? (
          <DepartmentsDashboard language={language} />
        ) : currentView === 'staffing' ? (
          <StaffingDashboard />
        ) : currentView === 'saudization' ? (
          <SaudizationDashboard />
        ) : currentView === 'turnover' ? (
          <TurnoverDashboard />
        ) : currentView === 'reports' ? (
          <ReportsDashboard />
        ) : currentView === 'employees' ? (
          <EmployeesDashboard />
        ) : currentView === 'prof_dev' ? (
          <DevelopmentDashboard language={language} />
        ) : currentView === 'policies' ? (
          <PoliciesDashboard language={language} />
        ) : currentView === 'news' ? (
          <NewsDashboard language={language} />
        ) : currentView === 'awards' ? (
          <AwardsDashboard language={language} />
        ) : currentView === 'community' ? (
          <CommunityDashboard language={language} />
        ) : currentView === 'surveys' ? (
          <SurveysDashboard language={language} />
        ) : currentView === 'settings' ? (
          <SettingsDashboard language={language} />
        ) : currentView === 'permissions' ? (
          <PermissionsDashboard language={language} />
        ) : (
          <div className="flex flex-col items-center justify-center h-full text-slate-500 gap-4">
            <div className="w-16 h-16 rounded-full bg-slate-900 border border-slate-800 flex items-center justify-center">
              <span className="text-2xl">🚧</span>
            </div>
            <p className="text-lg font-medium">{language === 'ar' ? 'قريباً...' : 'Coming Soon...'}</p>
            <p className="text-sm text-slate-600">{language === 'ar' ? 'هذه الوحدة قيد التطوير' : 'This module is under development'}</p>
          </div>
        )}
      </Layout>
      <ToastProvider />
    </div>
  );
}
