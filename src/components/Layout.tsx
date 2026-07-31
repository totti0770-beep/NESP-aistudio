import React, { useState } from 'react';
import {
  Home, LayoutDashboard, Landmark, Building2, CalendarDays, Rocket,
  GraduationCap, ShieldCheck, FileText, Users, Trophy, ClipboardList,
  Newspaper, Settings, Key, Bell, Activity, Menu, Globe, X, TrendingDown, LogOut
} from 'lucide-react';
import { Language, translations } from '../i18n';

interface LayoutProps {
  children: React.ReactNode;
  user?: any;
  currentView: string;
  setCurrentView: (view: string) => void;
  language: Language;
  setLanguage: (lang: Language) => void;
  onLogout: () => void;
}

type NavItem = {
  id: string;
  icon: any;
  labelKey: string;
  fallback?: string;
};

const NAV_ITEMS: NavItem[] = [
  { id: 'dashboard', icon: LayoutDashboard, labelKey: 'dashboard' },
  { id: 'employees', icon: Users, labelKey: 'employees', fallback: 'Employees' },
  { id: 'departments', icon: Building2, labelKey: 'departments' },
  { id: 'staffing', icon: Activity, labelKey: 'staffing', fallback: 'Staffing Gap' },
  { id: 'saudization', icon: Landmark, labelKey: 'saudization', fallback: 'Saudization' },
  { id: 'turnover', icon: TrendingDown, labelKey: 'turnover', fallback: 'Turnover' },
  { id: 'reports', icon: FileText, labelKey: 'reports', fallback: 'Reports' },
  { id: 'governance', icon: Landmark, labelKey: 'governance' },
  { id: 'schedule', icon: CalendarDays, labelKey: 'schedule' },
  { id: 'prof_dev', icon: GraduationCap, labelKey: 'prof_dev' },
  { id: 'quality', icon: ShieldCheck, labelKey: 'quality' },
  { id: 'policies', icon: FileText, labelKey: 'policies' },
  { id: 'awards', icon: Trophy, labelKey: 'awards' },
  { id: 'surveys', icon: ClipboardList, labelKey: 'surveys' },
];

export function Layout({ children, currentView, setCurrentView, language, setLanguage, onLogout, user }: LayoutProps) {
  const t = translations[language];
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [notificationsOpen, setNotificationsOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);

  const getVisibleNavItems = () => {
    const role = user?.role || user?.roleName || 'Viewer';
    if (role === 'Administrator') return NAV_ITEMS;
    if (role === 'HR Manager') return NAV_ITEMS.filter(i => ['dashboard', 'employees', 'departments', 'staffing', 'saudization', 'turnover', 'reports'].includes(i.id));
    if (role === 'Head Nurse') return NAV_ITEMS.filter(i => ['dashboard', 'schedule', 'quality', 'awards', 'surveys', 'departments'].includes(i.id));
    return NAV_ITEMS.filter(i => ['dashboard', 'awards', 'surveys'].includes(i.id));
  };

  const hasSettingsAccess = () => {
    const role = user?.role || user?.roleName || 'Viewer';
    return role === 'Administrator' || role === 'HR Manager';
  };

  const visibleNavItems = getVisibleNavItems();

  const handleNavClick = (view: string) => {
    setCurrentView(view);
    setMobileMenuOpen(false);
  };

  return (
    <div className="h-screen bg-slate-950 text-slate-200 flex flex-col overflow-hidden">
      {/* Top Navigation */}
      <nav className="h-16 border-b border-slate-800 flex items-center justify-between px-4 sm:px-8 bg-slate-900/50 backdrop-blur-xl shrink-0 z-30 relative">
        <div className="flex items-center gap-4">
          <div className="flex items-center md:hidden">
            <button 
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 -ms-2 me-2 text-slate-400 hover:text-white"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
          <div className="w-8 h-8 bg-gradient-to-tr from-blue-600 to-cyan-400 rounded-lg flex items-center justify-center shrink-0">
            <Activity className="w-4 h-4 text-white" />
          </div>
          <span className="text-xl font-bold tracking-tight text-white hidden sm:block truncate">
            {t.app_title}<span className="text-blue-400 font-medium ms-1">{t.app_subtitle}</span>
          </span>
        </div>
        <div className="flex items-center gap-4 sm:gap-6">
          <button 
            onClick={() => setLanguage(language === 'en' ? 'ar' : 'en')}
            className="flex items-center gap-2 text-sm font-medium text-slate-400 hover:text-white transition-colors"
          >
            <Globe className="w-4 h-4" />
            <span className="hidden sm:inline">{language === 'en' ? 'عربي' : 'English'}</span>
          </button>
          
          <div className="flex items-center gap-3 ps-4 sm:ps-6 border-s border-slate-800">
            <div className="relative">
              <button onClick={() => setNotificationsOpen(!notificationsOpen)} className="p-1.5 rounded-full text-slate-400 hover:text-white hover:bg-slate-800 transition-colors focus:outline-none relative">
                <Bell className="h-5 w-5" />
                <span className="absolute top-1.5 right-1.5 block h-2 w-2 rounded-full bg-emerald-500 ring-2 ring-slate-900" />
              </button>

              {notificationsOpen && (
                <div className="absolute right-0 mt-2 w-80 bg-slate-900 border border-slate-800 rounded-xl shadow-2xl z-50 overflow-hidden animate-in fade-in slide-in-from-top-2">
                  <div className="p-4 border-b border-slate-800 flex justify-between items-center bg-slate-950/50">
                    <h3 className="font-semibold text-white">{language === 'ar' ? 'الإشعارات' : 'Notifications'}</h3>
                    <button onClick={() => window.dispatchEvent(new CustomEvent('show-toast', { detail: { message: 'سيتم توفير هذه الخاصية قريباً / This feature will be available soon' } }))} className="text-xs text-blue-400 hover:text-blue-300">{language === 'ar' ? 'تحديد الكل كمقروء' : 'Mark all as read'}</button>
                  </div>
                  <div className="max-h-[300px] overflow-y-auto">
                    {[
                      { title: language === 'ar' ? 'تحديث النظام' : 'System Update', time: '10m', type: 'info' },
                      { title: language === 'ar' ? 'طلب إجازة جديد' : 'New Leave Request', time: '1h', type: 'alert' },
                      { title: language === 'ar' ? 'تذكير: اجتماع الأقسام' : 'Reminder: Department Meeting', time: '3h', type: 'normal' }
                    ].map((notif, i) => (
                      <div key={i} className="p-4 border-b border-slate-800/50 hover:bg-slate-800/50 transition-colors cursor-pointer flex gap-3">
                        <div className={`w-2 h-2 mt-1.5 rounded-full shrink-0 ${notif.type === 'alert' ? 'bg-amber-400' : notif.type === 'info' ? 'bg-blue-400' : 'bg-slate-600'}`} />
                        <div>
                          <p className="text-sm text-white mb-1">{notif.title}</p>
                          <p className="text-xs text-slate-500">{notif.time}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                  <div className="p-3 border-t border-slate-800 text-center bg-slate-950/50">
                    <button onClick={() => window.dispatchEvent(new CustomEvent('show-toast', { detail: { message: 'سيتم توفير هذه الخاصية قريباً / This feature will be available soon' } }))} className="text-sm text-blue-400 hover:text-blue-300">{language === 'ar' ? 'عرض كل الإشعارات' : 'View all notifications'}</button>
                  </div>
                </div>
              )}
            </div>
            <div className="relative">
              <button 
                onClick={() => setProfileOpen(!profileOpen)}
                className="flex items-center gap-3 p-1 pr-3 rounded-full hover:bg-slate-800 transition-colors focus:outline-none"
              >
                <div className="w-8 h-8 rounded-full bg-slate-700 flex items-center justify-center text-sm font-medium border border-slate-600 shrink-0 uppercase">
                  {user?.name ? user.name.substring(0, 2) : 'U'}
                </div>
                <div className="hidden sm:flex flex-col text-left">
                  <span className="text-sm font-medium truncate leading-tight text-white">{user?.name || t.admin_user}</span>
                  <span className="text-xs text-slate-400 leading-tight">{user?.role || user?.roleName || 'Viewer'}</span>
                </div>
              </button>

              {profileOpen && (
                <div className="absolute right-0 mt-2 w-56 bg-slate-900 border border-slate-800 rounded-xl shadow-2xl z-50 overflow-hidden animate-in fade-in slide-in-from-top-2">
                  <div className="p-3 border-b border-slate-800 bg-slate-950/50">
                    <p className="text-sm font-medium text-white">{user?.name || t.admin_user}</p>
                    <p className="text-xs text-slate-400 mt-0.5">{user?.email || 'admin@hospital.local'}</p>
                  </div>
                  <div className="p-1">
                    <button onClick={() => { setProfileOpen(false); handleNavClick('settings'); }} className="w-full text-left px-3 py-2 text-sm text-slate-300 hover:text-white hover:bg-slate-800 rounded-lg transition-colors flex items-center gap-2">
                      <Settings className="w-4 h-4" />
                      {language === 'ar' ? 'الإعدادات' : 'Settings'}
                    </button>
                    <button onClick={() => { setProfileOpen(false); onLogout(); }} className="w-full text-left px-3 py-2 text-sm text-rose-400 hover:bg-rose-500/10 rounded-lg transition-colors flex items-center gap-2 mt-1">
                      <LogOut className="w-4 h-4" />
                      {language === 'ar' ? 'تسجيل الخروج' : 'Logout'}
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </nav>

      {/* Main Content Area */}
      <main className="flex-1 flex overflow-hidden relative">
        {/* Mobile Sidebar Overlay */}
        {mobileMenuOpen && (
          <div 
            className="fixed inset-0 bg-slate-950/80 backdrop-blur-sm z-20 md:hidden"
            onClick={() => setMobileMenuOpen(false)}
          />
        )}

        {/* Sidebar Navigation */}
        <aside className={`fixed md:static inset-y-0 start-0 z-30 w-64 border-e border-slate-800 bg-slate-900/95 md:bg-slate-900/30 backdrop-blur-xl p-4 flex flex-col gap-6 shrink-0 overflow-y-auto custom-scrollbar transition-transform duration-300 ease-in-out ${mobileMenuOpen ? 'translate-x-0' : 'translate-x-[-100%] md:translate-x-0 rtl:translate-x-[100%] rtl:md:translate-x-0'}`}>
          <section>
            <h3 className="text-xs font-bold text-slate-500 uppercase tracking-widest mb-3 px-2">{t.workspace}</h3>
            <div className="space-y-1">
              {visibleNavItems.map(({ id, icon: Icon, labelKey, fallback }) => (
                <button
                  key={id}
                  onClick={() => handleNavClick(id)}
                  className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg transition-colors ${
                    currentView === id ? 'bg-blue-500/10 text-blue-400' : 'text-slate-400 hover:text-white hover:bg-slate-800/50'
                  }`}
                >
                  <Icon className="w-4 h-4 shrink-0" />
                  <span className={`text-sm truncate ${currentView === id ? 'font-medium' : ''}`}>
                    {(t as any)[labelKey] || fallback || labelKey}
                  </span>
                </button>
              ))}
            </div>
          </section>

          <div className="mt-auto space-y-1 pt-4 border-t border-slate-800/50">
            {hasSettingsAccess() && (
              <>
                <button 
                  onClick={() => handleNavClick('settings')}
                  className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg transition-colors ${
                    currentView === 'settings' ? 'bg-blue-500/10 text-blue-400' : 'text-slate-400 hover:text-white hover:bg-slate-800/50'
                  }`}
                >
                  <Settings className="w-4 h-4 shrink-0" />
                  <span className="text-sm truncate">{t.settings}</span>
                </button>
                <button 
                  onClick={() => handleNavClick('permissions')}
                  className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg transition-colors ${
                    currentView === 'permissions' ? 'bg-blue-500/10 text-blue-400' : 'text-slate-400 hover:text-white hover:bg-slate-800/50'
                  }`}
                >
                  <Key className="w-4 h-4 shrink-0" />
                  <span className="text-sm truncate">{t.permissions}</span>
                </button>
              </>
            )}
            <button 
              onClick={onLogout}
              className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg transition-colors text-slate-400 hover:text-rose-400 hover:bg-rose-500/10"
            >
              <LogOut className="w-4 h-4 shrink-0" />
              <span className="text-sm truncate">{language === 'ar' ? 'تسجيل الخروج' : 'Log out'}</span>
            </button>
          </div>
        </aside>

        {/* Central Workspace */}
        <section className="flex-1 p-4 sm:p-6 md:p-8 lg:p-10 flex flex-col overflow-y-auto">
          {children}
        </section>
      </main>
    </div>
  );
}
