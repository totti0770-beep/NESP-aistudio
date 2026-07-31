import React, { useState, useEffect } from 'react';
import { Shield, Key, Users, CheckCircle, AlertTriangle } from 'lucide-react';
import { Language, translations } from '../i18n';

export function AccessManagement({ language }: { language: Language }) {
  const [roles, setRoles] = useState<any[]>([]);
  const [users, setUsers] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [seedStatus, setSeedStatus] = useState<'idle' | 'loading' | 'success'>('idle');

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    setLoading(true);
    try {
      const [rolesRes, usersRes] = await Promise.all([
        fetch('/api/roles'),
        fetch('/api/users')
      ]);
      const rolesData = await rolesRes.json();
      const usersData = await usersRes.json();
      
      setRoles(Array.isArray(rolesData) ? rolesData : []);
      setUsers(Array.isArray(usersData) ? usersData : []);
    } catch (err) {
      console.error(err);
    }
    setLoading(false);
  };

  const seedRbac = async () => {
    setSeedStatus('loading');
    try {
      await fetch('/api/rbac/seed', { method: 'POST' });
      await fetchData();
      setSeedStatus('success');
      setTimeout(() => setSeedStatus('idle'), 3000);
    } catch (err) {
      console.error(err);
      setSeedStatus('idle');
    }
  };

  const assignRole = async (userId: string, roleId: number) => {
    try {
      await fetch(`/api/users/${userId}/role`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ roleId })
      });
      await fetchData();
    } catch (err) {
      console.error(err);
    }
  };

  if (loading) {
    return <div className="text-slate-400 p-8 flex justify-center">{language === 'ar' ? 'جاري التحميل...' : 'Loading...'}</div>;
  }

  return (
    <div className="space-y-8">
      {/* Initialization Banner */}
      {roles.length === 0 && (
        <div className="p-4 border border-blue-500/20 bg-blue-500/10 rounded-xl flex items-start gap-3">
          <AlertTriangle className="w-5 h-5 text-blue-400 shrink-0 mt-0.5" />
          <div className="w-full flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h4 className="text-sm font-medium text-blue-400 mb-1">
                {language === 'ar' ? 'تهيئة الصلاحيات' : 'Initialize Roles'}
              </h4>
              <p className="text-xs text-slate-300">
                {language === 'ar' 
                  ? 'لم يتم العثور على أدوار في قاعدة البيانات. قم بتهيئة الأدوار الأساسية للبدء.' 
                  : 'No roles found in the database. Initialize default roles to get started.'}
              </p>
            </div>
            <button 
              onClick={seedRbac}
              disabled={seedStatus === 'loading'}
              className="px-4 py-2 bg-blue-600 hover:bg-blue-500 text-white text-sm font-medium rounded-lg transition-colors whitespace-nowrap"
            >
              {seedStatus === 'loading' ? '...' : (language === 'ar' ? 'تهيئة الأدوار' : 'Seed Default Roles')}
            </button>
          </div>
        </div>
      )}

      {/* Roles Overview */}
      <div>
        <h3 className="text-lg font-bold text-white flex items-center gap-2 mb-4">
          <Shield className="w-5 h-5 text-blue-400" />
          {language === 'ar' ? 'الأدوار والصلاحيات (RBAC)' : 'Roles & Permissions (RBAC)'}
        </h3>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {roles.map((role) => (
            <div key={role.id} className="bg-slate-950 border border-slate-800 rounded-xl p-4 flex flex-col gap-2">
              <div className="flex items-center gap-2">
                <Key className="w-4 h-4 text-emerald-400" />
                <span className="font-semibold text-white">{role.name}</span>
              </div>
              <p className="text-xs text-slate-400">{role.description}</p>
            </div>
          ))}
          {roles.length === 0 && (
            <div className="col-span-full text-sm text-slate-500 text-center py-8 bg-slate-950/50 rounded-xl border border-dashed border-slate-800">
              {language === 'ar' ? 'لا يوجد أدوار معرفة' : 'No roles defined'}
            </div>
          )}
        </div>
      </div>

      {/* Users Assignment */}
      <div>
        <h3 className="text-lg font-bold text-white flex items-center gap-2 mb-4">
          <Users className="w-5 h-5 text-cyan-400" />
          {language === 'ar' ? 'إدارة المستخدمين' : 'User Access Management'}
        </h3>
        
        <div className="bg-slate-950 rounded-xl border border-slate-800 overflow-hidden">
          <table className="w-full text-left text-sm">
            <thead className="bg-slate-900 border-b border-slate-800 text-slate-400">
              <tr>
                <th className="px-4 py-3 font-medium">{language === 'ar' ? 'المستخدم' : 'User'}</th>
                <th className="px-4 py-3 font-medium">{language === 'ar' ? 'الدور' : 'Role'}</th>
                <th className="px-4 py-3 font-medium">{language === 'ar' ? 'الحالة' : 'Status'}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/50">
              {users.map((user) => (
                <tr key={user.id} className="hover:bg-slate-900/50 transition-colors">
                  <td className="px-4 py-3 text-slate-200">{user.email}</td>
                  <td className="px-4 py-3">
                    <select 
                      className="bg-slate-900 border border-slate-700 text-white rounded-lg px-3 py-1.5 focus:outline-none focus:ring-1 focus:ring-blue-500 text-xs w-full max-w-[200px]"
                      value={user.roleId || ''}
                      onChange={(e) => assignRole(user.id, parseInt(e.target.value))}
                    >
                      <option value="">{language === 'ar' ? 'بدون دور' : 'No Role'}</option>
                      {roles.map(r => (
                        <option key={r.id} value={r.id}>{r.name}</option>
                      ))}
                    </select>
                  </td>
                  <td className="px-4 py-3">
                    {user.isActive ? (
                      <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-500/10 text-emerald-400 text-xs font-medium">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
                        {language === 'ar' ? 'نشط' : 'Active'}
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-slate-500/10 text-slate-400 text-xs font-medium">
                        <span className="w-1.5 h-1.5 rounded-full bg-slate-500"></span>
                        {language === 'ar' ? 'غير نشط' : 'Inactive'}
                      </span>
                    )}
                  </td>
                </tr>
              ))}
              {users.length === 0 && (
                <tr>
                  <td colSpan={3} className="px-4 py-8 text-center text-slate-500">
                    {language === 'ar' ? 'لا يوجد مستخدمين. سيتم إضافة المستخدمين عند تسجيل الدخول أو إضافتهم للنظام.' : 'No users found. Users will appear here when they register or are added.'}
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
