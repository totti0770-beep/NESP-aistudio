import React, { useState, useEffect } from 'react';
import { ApiService, Employee } from '../services/api';
import { Search, Filter, Download, Plus, X, User } from 'lucide-react';
import { ExcelImport } from './ExcelImport';
import { showToast } from './ToastProvider';

export function EmployeesDashboard() {
  const [employees, setEmployees] = useState<Employee[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [showImport, setShowImport] = useState(false);
  const [isAddEmployeeModalOpen, setIsAddEmployeeModalOpen] = useState(false);

  const [newEmp, setNewEmp] = useState({ name: "", employeeNumber: "", departmentName: "ICU", jobTitle: "Staff Nurse" });

  const handleAddEmployee = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = await ApiService.addEmployee({
      name: newEmp.name,
      employeeNumber: newEmp.employeeNumber,
      departmentName: newEmp.departmentName,
      jobTitle: newEmp.jobTitle
    });
    if (res.success) {
      setIsAddEmployeeModalOpen(false);
      showToast("تمت إضافة الموظف بنجاح / Employee added successfully");
      ApiService.getEmployees().then(setEmployees);
      setNewEmp({ name: "", employeeNumber: "", departmentName: "ICU", jobTitle: "Staff Nurse" });
    } else {
      showToast("حدث خطأ أثناء الإضافة / Error adding employee");
    }
  };

  useEffect(() => {
    ApiService.getEmployees().then(setEmployees);
  }, []);

  const filteredEmployees = employees.filter(emp => 
    emp.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
    emp.employeeNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
    emp.departmentName.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-6 relative">
      {/* Add Employee Modal */}
      {isAddEmployeeModalOpen && (
        <div className="fixed inset-0 bg-slate-950/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-slate-800 rounded-2xl w-full max-w-lg shadow-2xl overflow-hidden">
            <div className="p-5 border-b border-slate-800 flex justify-between items-center bg-slate-800/50">
              <h3 className="text-lg font-bold text-white flex items-center gap-2">
                <User className="w-5 h-5 text-blue-400" />
                Add New Employee
              </h3>
              <button onClick={() => setIsAddEmployeeModalOpen(false)} className="text-slate-400 hover:text-white transition-colors">
                <X className="w-5 h-5" />
              </button>
            </div>
            <form onSubmit={handleAddEmployee} className="p-6 space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-1">Full Name</label>
                  <input required type="text" value={newEmp.name} onChange={e => setNewEmp({...newEmp, name: e.target.value})} className="w-full bg-slate-950 border border-slate-800 rounded-lg p-2.5 text-white text-sm focus:ring-blue-500 focus:border-blue-500 outline-none" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-1">Employee ID</label>
                  <input required type="text" value={newEmp.name} onChange={e => setNewEmp({...newEmp, name: e.target.value})} className="w-full bg-slate-950 border border-slate-800 rounded-lg p-2.5 text-white text-sm focus:ring-blue-500 focus:border-blue-500 outline-none" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-1">Department</label>
                  <select value={newEmp.departmentName} onChange={e => setNewEmp({...newEmp, departmentName: e.target.value})} className="w-full bg-slate-950 border border-slate-800 rounded-lg p-2.5 text-white text-sm focus:ring-blue-500 focus:border-blue-500 outline-none">
                    <option>ICU</option>
                    <option>ER</option>
                    <option>Pediatrics</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-1">Role</label>
                  <select value={newEmp.jobTitle} onChange={e => setNewEmp({...newEmp, jobTitle: e.target.value})} className="w-full bg-slate-950 border border-slate-800 rounded-lg p-2.5 text-white text-sm focus:ring-blue-500 focus:border-blue-500 outline-none">
                    <option>Head Nurse</option>
                    <option>Staff Nurse</option>
                  </select>
                </div>
              </div>
              <div className="pt-2 flex gap-3">
                <button type="submit" className="flex-1 bg-blue-600 hover:bg-blue-500 text-white py-2.5 rounded-lg font-medium transition-colors">
                  Save Employee
                </button>
                <button type="button" onClick={() => setIsAddEmployeeModalOpen(false)} className="px-6 bg-slate-800 hover:bg-slate-700 text-white py-2.5 rounded-lg font-medium transition-colors border border-slate-700">
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold text-white tracking-tight">Employee Directory</h2>
          <p className="text-slate-400">Manage nursing staff profiles and records</p>
        </div>
        <div className="flex gap-3">
          <button 
            onClick={() => setShowImport(!showImport)}
            className="bg-slate-800 hover:bg-slate-700 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors border border-slate-700 flex items-center gap-2"
          >
            <Download className="w-4 h-4" /> {showImport ? 'Close Import' : 'Import Excel'}
          </button>
          <button 
            onClick={() => setIsAddEmployeeModalOpen(true)}
            className="bg-blue-600 hover:bg-blue-500 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors flex items-center gap-2 shadow-lg shadow-blue-500/20"
          >
            <Plus className="w-4 h-4" /> Add Employee
          </button>
        </div>
      </div>

      {showImport && <ExcelImport />}

      <div className="bg-slate-900/50 backdrop-blur-xl border border-slate-800 rounded-2xl overflow-hidden">
        <div className="p-4 border-b border-slate-800 flex gap-4">
          <div className="relative flex-1">
            <Search className="w-5 h-5 text-slate-500 absolute left-3 top-1/2 -translate-y-1/2" />
            <input 
              type="text"
              placeholder="Search by name, ID, or department..."
              className="w-full bg-slate-950 border border-slate-800 rounded-lg pl-10 pr-4 py-2 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-blue-500 transition-colors"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <button onClick={() => window.dispatchEvent(new CustomEvent('show-toast', { detail: { message: 'سيتم توفير هذه الخاصية قريباً / This feature will be available soon' } }))} className="bg-slate-950 border border-slate-800 text-slate-300 px-4 py-2 rounded-lg text-sm font-medium hover:bg-slate-800 transition-colors flex items-center gap-2">
            <Filter className="w-4 h-4" /> Filters
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-slate-950 text-slate-400 border-b border-slate-800">
              <tr>
                <th className="px-6 py-4 font-medium">Employee ID</th>
                <th className="px-6 py-4 font-medium">Name</th>
                <th className="px-6 py-4 font-medium">Job Title</th>
                <th className="px-6 py-4 font-medium">Department</th>
                <th className="px-6 py-4 font-medium">Nationality</th>
                <th className="px-6 py-4 font-medium">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/50">
              {filteredEmployees.map((emp) => (
                <tr key={emp.id} className="hover:bg-slate-800/30 transition-colors">
                  <td className="px-6 py-4 font-medium text-slate-300">{emp.employeeNumber}</td>
                  <td className="px-6 py-4 font-medium text-white">{emp.name}</td>
                  <td className="px-6 py-4 text-slate-300">{emp.jobTitle}</td>
                  <td className="px-6 py-4 text-slate-300">{emp.departmentName}</td>
                  <td className="px-6 py-4 text-slate-300">
                    <span className={`inline-flex items-center px-2 py-0.5 rounded text-xs font-medium ${emp.nationality === 'Saudi' ? 'bg-emerald-500/10 text-emerald-500' : 'bg-blue-500/10 text-blue-500'}`}>
                      {emp.nationality}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <span className="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-emerald-500/10 text-emerald-500">
                      {emp.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {filteredEmployees.length === 0 && (
            <div className="p-8 text-center text-slate-500">
              No employees found.
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
