import React, { useState, useEffect } from 'react';
import { Shield, Key, Users, Check, X, Plus } from 'lucide-react';
import { Language, translations } from '../i18n';
import { showToast } from './ToastProvider';

export function PermissionsDashboard({ language }: { language: Language }) {
  const t = translations[language];
  const [isAddRoleModalOpen, setIsAddRoleModalOpen] = useState(false);

  const [newRole, setNewRole] = useState({ name: "", description: "" });
  const [roles, setRoles] = useState<any[]>([]);
  const [matrixData, setMatrixData] = useState<any>(null);

  const fetchData = async () => {
    const { ApiService } = await import("../services/api");
    const rolesData = await ApiService.getRoles();
    setRoles(rolesData);
    const matrix = await ApiService.getMatrix();
    if (matrix) {
      setMatrixData(matrix);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleAddRole = async (e: React.FormEvent) => {
    e.preventDefault();
    const { ApiService } = await import("../services/api");
    const res = await ApiService.addRole({ name: newRole.name, description: newRole.description });
    if (res.success) {
      setIsAddRoleModalOpen(false);
      showToast(language === "ar" ? "تم إضافة الدور بنجاح" : "Role added successfully");
      fetchData();
      setNewRole({ name: "", description: "" });
    } else {
      showToast("Error adding role");
    }
  };

  const handleToggle = async (roleId: string, permissionId: string, currentVal: boolean) => {
    const { ApiService } = await import("../services/api");
    const res = await ApiService.togglePermission(roleId, permissionId, !currentVal);
    if (res.success) {
      fetchData();
    } else {
      showToast("Error toggling permission");
    }
  };

  const defaultRoles = [
    { name: 'System Administrator', users: 3, level: 'Full Access', color: 'bg-red-500/10 text-red-400 border-red-500/20' },
    { name: 'Director of Nursing (DON)', users: 2, level: 'Executive', color: 'bg-purple-500/10 text-purple-400 border-purple-500/20' },
    { name: 'Head Nurse', users: 15, level: 'Managerial', color: 'bg-blue-500/10 text-blue-400 border-blue-500/20' },
    { name: 'Staff Nurse', users: 340, level: 'Standard', color: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20' },
  ];

  return (
    <div className="space-y-6 relative">
      {/* Add Role Modal */}
      {isAddRoleModalOpen && (
        <div className="fixed inset-0 bg-slate-950/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-slate-800 rounded-2xl w-full max-w-md shadow-2xl overflow-hidden" dir={language === 'ar' ? 'rtl' : 'ltr'}>
            <div className="p-5 border-b border-slate-800 flex justify-between items-center bg-slate-800/50">
              <h3 className="text-lg font-bold text-white flex items-center gap-2">
                <Shield className="w-5 h-5 text-blue-400" />
                {t.add_role}
              </h3>
              <button onClick={() => setIsAddRoleModalOpen(false)} className="text-slate-400 hover:text-white transition-colors">
                <X className="w-5 h-5" />
              </button>
            </div>
            <form onSubmit={handleAddRole} className="p-6 space-y-4">
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-1">
                  {language === 'ar' ? 'اسم الدور' : 'Role Name'}
                </label>
                <input required type="text" value={newRole.name} onChange={e => setNewRole({...newRole, name: e.target.value})} className="w-full bg-slate-950 border border-slate-800 rounded-lg p-2.5 text-white text-sm focus:ring-blue-500 focus:border-blue-500 outline-none" placeholder={language === 'ar' ? 'أدخل اسم الدور' : 'Enter role name'} />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-1">
                  {language === 'ar' ? 'مستوى الصلاحية' : 'Access Level'}
                </label>
                <select value={newRole.description} onChange={e => setNewRole({...newRole, description: e.target.value})} className="w-full bg-slate-950 border border-slate-800 rounded-lg p-2.5 text-white text-sm focus:ring-blue-500 focus:border-blue-500 outline-none">
                  <option>Full Access</option>
                  <option>Executive</option>
                  <option>Managerial</option>
                  <option>Standard</option>
                </select>
              </div>
              <div className="pt-2 flex gap-3">
                <button type="submit" className="flex-1 bg-blue-600 hover:bg-blue-500 text-white py-2.5 rounded-lg font-medium transition-colors">
                  {language === 'ar' ? 'حفظ الدور' : 'Save Role'}
                </button>
                <button type="button" onClick={() => setIsAddRoleModalOpen(false)} className="px-6 bg-slate-800 hover:bg-slate-700 text-white py-2.5 rounded-lg font-medium transition-colors border border-slate-700">
                  {language === 'ar' ? 'إلغاء' : 'Cancel'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-white tracking-tight">{t.permissions_title}</h1>
          <p className="mt-1 text-slate-400">{t.permissions_desc}</p>
        </div>
        <div className="flex gap-3">
          <button 
            onClick={() => showToast(language === 'ar' ? 'جاري فتح شاشة المستخدمين...' : 'Opening users screen...')}
            className="inline-flex items-center px-4 py-2 bg-slate-800 hover:bg-slate-700 text-white text-sm font-medium rounded-lg transition-colors gap-2"
          >
            <Users className="w-4 h-4" />
            {t.add_user}
          </button>
          <button 
            onClick={() => setIsAddRoleModalOpen(true)}
            className="inline-flex items-center px-4 py-2 bg-gradient-to-tr from-blue-600 to-cyan-400 hover:from-blue-500 hover:to-cyan-300 text-white text-sm font-medium rounded-lg shadow-lg shadow-blue-500/20 transition-all gap-2"
          >
            <Plus className="w-4 h-4" />
            {t.add_role}
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {roles.length === 0 ? defaultRoles.map((role, idx) => (
          <div key={idx} className="bg-slate-900 rounded-2xl border border-slate-800 p-5 hover:border-slate-700 transition-colors">
            <div className="flex justify-between items-start mb-4">
              <div className={`p-2.5 rounded-lg border ${role.color}`}>
                <Shield className="w-5 h-5" />
              </div>
              <span className={`text-xs font-medium px-2 py-1 rounded border ${role.color}`}>
                {role.level}
              </span>
            </div>
            <h3 className="text-white font-medium mb-1">{role.name}</h3>
            <div className="flex items-center gap-1.5 text-sm text-slate-400">
              <Users className="w-4 h-4" />
              <span>{role.users} {t.users}</span>
            </div>
          </div>
        )) : roles.map((role, idx) => (
          <div key={idx} className="bg-slate-900 rounded-2xl border border-slate-800 p-5 hover:border-slate-700 transition-colors">
            <div className="flex justify-between items-start mb-4">
              <div className={`p-2.5 rounded-lg border bg-blue-500/10 text-blue-400 border-blue-500/20`}>
                <Shield className="w-5 h-5" />
              </div>
              <span className={`text-xs font-medium px-2 py-1 rounded border bg-blue-500/10 text-blue-400 border-blue-500/20`}>
                {role.description || 'Custom'}
              </span>
            </div>
            <h3 className="text-white font-medium mb-1">{role.name}</h3>
            <div className="flex items-center gap-1.5 text-sm text-slate-400">
              <Users className="w-4 h-4" />
              <span>-- {t.users}</span>
            </div>
          </div>
        ))}
      </div>

      {matrixData && (
        <div className="bg-slate-900 rounded-2xl border border-slate-800 overflow-hidden">
          <div className="px-6 py-5 border-b border-slate-800 flex justify-between items-center bg-slate-900/50">
            <h3 className="text-lg leading-6 font-semibold text-white flex items-center gap-2">
              <Key className="w-5 h-5 text-blue-400" />
              {language === 'ar' ? 'مصفوفة الصلاحيات' : 'Permissions Matrix'}
            </h3>
          </div>
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-slate-800">
              <thead className="bg-slate-950/50">
                <tr>
                  <th scope="col" className={`py-3.5 px-4 text-sm font-semibold text-slate-300 ${language === 'ar' ? 'text-right' : 'text-left'}`}>
                    {t.roles}
                  </th>
                  {matrixData.featuresData.map((feature: any) => (
                    <th key={feature.id} scope="col" className="px-3 py-3.5 text-center text-xs font-medium text-slate-400 tracking-wider">
                      <span className="-rotate-45 sm:rotate-0 inline-block truncate max-w-[80px] sm:max-w-none" title={feature.description || feature.name}>
                        {feature.name}
                      </span>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800 bg-slate-900">
                {matrixData.matrix.map((row: any) => (
                  <tr key={row.id} className="hover:bg-slate-800/30 transition-colors">
                    <td className={`whitespace-nowrap py-4 px-4 text-sm font-medium text-white`}>
                      {row.role}
                    </td>
                    {matrixData.featuresData.map((perm: any, permIdx: number) => {
                      const hasPerm = row.perms[permIdx];
                      return (
                        <td key={perm.id} className="whitespace-nowrap px-3 py-4 text-center">
                          <button
                            onClick={() => handleToggle(row.id, perm.id, hasPerm)}
                            className="focus:outline-none focus:ring-2 focus:ring-blue-500 rounded-full transition-transform hover:scale-110 mx-auto"
                          >
                            {hasPerm ? (
                              <div className="w-6 h-6 rounded-full bg-emerald-500/10 text-emerald-400 flex items-center justify-center hover:bg-emerald-500/20">
                                <Check className="w-3.5 h-3.5" />
                              </div>
                            ) : (
                              <div className="w-6 h-6 rounded-full bg-slate-800 text-slate-500 flex items-center justify-center hover:bg-slate-700 hover:text-slate-300">
                                <X className="w-3.5 h-3.5" />
                              </div>
                            )}
                          </button>
                        </td>
                      );
                    })}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
