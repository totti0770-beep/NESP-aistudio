import { collection, addDoc, getDocs, Timestamp } from 'firebase/firestore';
import { db } from '../lib/firebase';

// Mock API layer simulating Next.js Route Handlers / REST APIs
// We are migrating this to use Firebase Firestore directly

export interface Department {
  id: number;
  name: string;
  headNurse: string;
  bedCapacity: number;
  bedActivity: number;
  currentStaff: number;
  requiredStaff: number;
  gap: number;
}

export interface Employee {
  id?: string | number;
  employeeNumber: string;
  name: string;
  nationality?: string;
  gender?: string;
  jobTitle: string;
  departmentId?: number;
  departmentName: string;
  status?: string;
}

export interface Role {
  id?: string;
  name: string;
  description: string;
}

export interface Post {
  id?: string;
  content: string;
  authorName: string;
  likes: number;
  commentsCount: number;
  createdAt: any;
}

export interface Nomination {
  id?: string;
  nomineeName: string;
  department: string;
  reason: string;
  status: string;
  createdAt: any;
}

const departmentsDB: Department[] = [
  { id: 1, name: 'ICU', headNurse: 'Mr. Abdullah Hassan Qaysi', bedCapacity: 24, bedActivity: 92, currentStaff: 15, requiredStaff: 15.4, gap: -0.4 },
  { id: 2, name: 'Oncology Ward', headNurse: 'Ms. Ahmadia Ghalib', bedCapacity: 25, bedActivity: 85, currentStaff: 24, requiredStaff: 33, gap: -9 },
];

export const mockEmployees: Employee[] = [
  { id: 1, employeeNumber: 'EMP001', name: 'Sara Ali', nationality: 'Saudi', gender: 'Female', jobTitle: 'Registered Nurse', departmentId: 1, departmentName: 'ICU', status: 'Active' },
  { id: 2, employeeNumber: 'EMP002', name: 'John Doe', nationality: 'Filipino', gender: 'Male', jobTitle: 'Staff Nurse', departmentId: 2, departmentName: 'Oncology Ward', status: 'Active' },
];

export const ApiService = {
  // Departments
  getDepartments: async (): Promise<Department[]> => {
    return Promise.resolve(departmentsDB);
  },
  
  // Employees
  getEmployees: async (): Promise<Employee[]> => {
    try {
      const querySnapshot = await getDocs(collection(db, 'employees'));
      const employees: Employee[] = [];
      querySnapshot.forEach((doc) => {
        employees.push({ id: doc.id, ...doc.data() } as Employee);
      });
      if (employees.length > 0) return [...mockEmployees, ...employees];
    } catch (e) {
      console.warn("Failed to fetch employees from Firebase, using mock data", e);
    }
    return Promise.resolve(mockEmployees);
  },

  addEmployee: async (employee: Omit<Employee, 'id'>) => {
    try {
      const docRef = await addDoc(collection(db, 'employees'), employee);
      return { success: true, id: docRef.id };
    } catch (e: any) {
      console.error("Error adding employee:", e);
      return { success: false, error: e.message };
    }
  },

  // RBAC
  getRoles: async (): Promise<Role[]> => {
    try {
      const res = await fetch('/api/roles');
      if (res.ok) {
        return await res.json();
      }
      return [];
    } catch (e) {
      console.warn("Failed to fetch roles", e);
      return [];
    }
  },

  addRole: async (role: Omit<Role, 'id'>) => {
    try {
      const res = await fetch('/api/roles', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(role)
      });
      const data = await res.json();
      if (data.success) {
        return { success: true, id: data.role.id };
      }
      return { success: false, error: data.error };
    } catch (e: any) {
      console.error("Error adding role:", e);
      return { success: false, error: e.message };
    }
  },

  getMatrix: async () => {
    try {
      const res = await fetch('/api/rbac/matrix');
      if (res.ok) {
        return await res.json();
      }
      return null;
    } catch (e) {
      console.warn("Failed to fetch matrix", e);
      return null;
    }
  },

  togglePermission: async (roleId: string, permissionId: string, enabled: boolean) => {
    try {
      const res = await fetch('/api/rbac/toggle', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ roleId, permissionId, enabled })
      });
      return await res.json();
    } catch (e: any) {
      console.error("Error toggling permission:", e);
      return { success: false, error: e.message };
    }
  },

  // Posts
  getPosts: async (): Promise<Post[]> => {
    try {
      const querySnapshot = await getDocs(collection(db, 'posts'));
      const posts: Post[] = [];
      querySnapshot.forEach((doc) => {
        posts.push({ id: doc.id, ...doc.data() } as Post);
      });
      return posts;
    } catch (e) {
      console.warn("Failed to fetch posts", e);
      return [];
    }
  },

  addPost: async (post: Omit<Post, 'id' | 'likes' | 'commentsCount' | 'createdAt'>) => {
    try {
      const newPost = {
        ...post,
        likes: 0,
        commentsCount: 0,
        createdAt: Timestamp.now()
      };
      const docRef = await addDoc(collection(db, 'posts'), newPost);
      return { success: true, id: docRef.id };
    } catch (e: any) {
      console.error("Error adding post:", e);
      return { success: false, error: e.message };
    }
  },

  // Nominations
  getNominations: async (): Promise<Nomination[]> => {
    try {
      const querySnapshot = await getDocs(collection(db, 'nominations'));
      const nominations: Nomination[] = [];
      querySnapshot.forEach((doc) => {
        nominations.push({ id: doc.id, ...doc.data() } as Nomination);
      });
      return nominations;
    } catch (e) {
      console.warn("Failed to fetch nominations", e);
      return [];
    }
  },

  addNomination: async (nomination: Omit<Nomination, 'id' | 'status' | 'createdAt'>) => {
    try {
      const newNomination = {
        ...nomination,
        status: 'Pending',
        createdAt: Timestamp.now()
      };
      const docRef = await addDoc(collection(db, 'nominations'), newNomination);
      return { success: true, id: docRef.id };
    } catch (e: any) {
      console.error("Error adding nomination:", e);
      return { success: false, error: e.message };
    }
  },

  // Dashboard Stats
  getDashboardStats: async () => {
    try {
      const emps = await ApiService.getEmployees();
      if (!emps || emps.length === 0) throw new Error("No employees");
      
      const saudis = emps.filter(e => e.nationality?.toLowerCase() === 'saudi').length;
      const totalWorkforce = emps.length;
      const nonSaudis = totalWorkforce - saudis;
      const saudizationRate = totalWorkforce > 0 ? ((saudis / totalWorkforce) * 100).toFixed(2) : 0;
      
      return {
        totalWorkforce,
        saudis,
        nonSaudis,
        saudizationRate: Number(saudizationRate),
        totalDepartments: departmentsDB.length,
        overallGap: departmentsDB.reduce((acc, curr) => acc + curr.gap, 0),
        resignations: 5,
        transfers: 12,
        endOfService: 3
      };
    } catch (e) {
      return Promise.resolve({
        totalWorkforce: 192,
        saudis: 165,
        nonSaudis: 27,
        saudizationRate: 85.94,
        totalDepartments: departmentsDB.length,
        overallGap: departmentsDB.reduce((acc, curr) => acc + curr.gap, 0),
        resignations: 5,
        transfers: 12,
        endOfService: 3
      });
    }
  }
};
