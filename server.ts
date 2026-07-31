import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { db } from "./src/db/index";
import * as schema from "./src/db/schema";
import { eq, and } from "drizzle-orm";
import { z } from "zod";

const EmployeeRowSchema = z.object({
  'Employee Number': z.union([z.string(), z.number()]).transform(String),
  'Name': z.string().min(1),
  'Nationality': z.string().optional(),
  'Gender': z.string().optional(),
  'Job Title': z.string().optional(),
  'Department': z.string().optional(),
});

const DepartmentRowSchema = z.object({
  'Department Name': z.string().optional(),
  'Department': z.string().optional(),
  'Head Nurse': z.string().optional(),
});

const StaffingNeedsRowSchema = z.object({
  'Department': z.string(),
  'Shift': z.string().optional(),
  'Current Staff': z.union([z.string(), z.number()]).optional(),
  'Nurse Count': z.union([z.string(), z.number()]).optional(),
  'Patient Count': z.union([z.string(), z.number()]).optional(),
  'Ratio': z.union([z.string(), z.number()]).optional(),
});

async function startServer() {
  const app = express();
  const PORT = 3000;

  // Middleware to parse large JSON payloads for the imported data
  app.use(express.json({ limit: "50mb" }));

  // API Route for ETL Import
  app.post("/api/import", async (req, res) => {
    try {
      const { workbookData } = req.body;
      if (!workbookData) {
        return res.status(400).json({ success: false, error: "No workbook data provided." });
      }

      console.log("Processing ETL Import...");
      let processedRecords = 0;
      const errors: string[] = [];

      // 1. Process Departments
      const deptMap: Record<string, number> = {};
      if (workbookData['Departments'] && workbookData['Departments'].length > 0) {
        for (const row of workbookData['Departments']) {
          const parsed = DepartmentRowSchema.safeParse(row);
          if (!parsed.success) {
            errors.push(`Invalid department row: ${parsed.error.message}`);
            continue;
          }
          const name = parsed.data['Department Name'] || parsed.data['Department'];
          if (!name) continue;
          
          try {
            // Upsert Department (Since we don't have true upsert easily, we check then insert)
            const existing = await db.select().from(schema.departments).where(eq(schema.departments.name, name));
            let deptId;
            if (existing.length > 0) {
              deptId = existing[0].id;
              await db.update(schema.departments)
                .set({ headNurse: parsed.data['Head Nurse'] || null })
                .where(eq(schema.departments.id, deptId));
            } else {
              const inserted = await db.insert(schema.departments)
                .values({ name, headNurse: parsed.data['Head Nurse'] || null })
                .returning({ id: schema.departments.id });
              deptId = inserted[0].id;
              processedRecords++;
            }
            deptMap[name] = deptId;
          } catch (e: any) {
            errors.push(`Error saving department ${name}: ${e.message}`);
          }
        }
      }

      // 2. Process Employees
      if (workbookData['Employees'] && workbookData['Employees'].length > 0) {
        for (const row of workbookData['Employees']) {
          try {
            const parsed = EmployeeRowSchema.safeParse(row);
            if (!parsed.success) {
              errors.push(`Invalid employee row for ${row['Employee Number'] || 'Unknown'}: ${parsed.error.message}`);
              continue;
            }
            const employeeNum = parsed.data['Employee Number'];
            if (!employeeNum || employeeNum === 'undefined') continue;

            const deptName = parsed.data['Department'] || '';
            const deptId = deptName ? (deptMap[deptName] || null) : null;

            // Handle Nationality
            let nationalityId = null;
            const nationalityName = parsed.data['Nationality'];
            if (nationalityName) {
              const existingNat = await db.select().from(schema.nationalities).where(eq(schema.nationalities.name, nationalityName));
              if (existingNat.length > 0) {
                nationalityId = existingNat[0].id;
              } else {
                const insertedNat = await db.insert(schema.nationalities)
                  .values({ name: nationalityName })
                  .returning({ id: schema.nationalities.id });
                nationalityId = insertedNat[0].id;
              }
            }

            // Check if employee exists
            const existingEmp = await db.select().from(schema.employees).where(eq(schema.employees.employeeNumber, employeeNum));
            
            const empData = {
              name: parsed.data['Name'] || 'Unknown',
              nationalityId,
              nationality: nationalityName || 'Unknown',
              gender: parsed.data['Gender'] || null,
              jobTitle: parsed.data['Job Title'] || 'Nurse',
              departmentId: deptId,
            };

            if (existingEmp.length > 0) {
              await db.update(schema.employees)
                .set(empData)
                .where(eq(schema.employees.id, existingEmp[0].id));
            } else {
              await db.insert(schema.employees).values({
                ...empData,
                employeeNumber: employeeNum,
              });
              processedRecords++;
            }
          } catch (e: any) {
            errors.push(`Error saving employee ${row['Employee Number']}: ${e.message}`);
          }
        }
      }

      // 3. Process Staffing Needs / Distribution
      const staffingSheet = workbookData['StaffingNeeds'] || workbookData['Staffing Distribution'];
      if (staffingSheet && staffingSheet.length > 0) {
        for (const row of staffingSheet) {
          try {
            const parsed = StaffingNeedsRowSchema.safeParse(row);
            if (!parsed.success) {
              errors.push(`Invalid staffing row for ${row['Department'] || 'Unknown'}: ${parsed.error.message}`);
              continue;
            }
            const deptName = parsed.data['Department'];
            const deptId = deptMap[deptName];
            if (deptId) {
              await db.insert(schema.staffingDistribution).values({
                departmentId: deptId,
                shift: parsed.data['Shift'] || 'Day',
                nurseCount: parseInt(String(parsed.data['Current Staff'] || parsed.data['Nurse Count'] || '0'), 10),
                patientCount: parseInt(String(parsed.data['Patient Count'] || '0'), 10),
                ratio: String(parsed.data['Ratio'] || '0')
              });
              processedRecords++;
            }
          } catch (e: any) {
            errors.push(`Error saving staffing data for ${row['Department']}: ${e.message}`);
          }
        }
      }

      return res.json({ success: true, processedRecords, errors });
    } catch (err: any) {
      console.error(err);
      res.status(500).json({ success: false, error: err.message });
    }
  });

  // RBAC API Routes
  
  // App Data APIs
  app.post("/api/login/employee", async (req, res) => {
    try {
      const { employeeNumber } = req.body;
      if (!employeeNumber) {
        return res.status(400).json({ success: false, error: "Missing employee number" });
      }

      // Hardcoded admin bypass
      if (employeeNumber.toLowerCase() === 'admin') {
        return res.json({ success: true, employee: { id: 0, name: 'Admin', employeeNumber: 'admin', email: 'admin@system.local', role: 'Administrator' } });
      }

      const existingEmp = await db.select().from(schema.employees).where(eq(schema.employees.employeeNumber, employeeNumber));
      if (existingEmp.length > 0) {
        const emp = existingEmp[0];
        
        // Ensure user record exists
        const email = emp.email || `${emp.employeeNumber}@hospital.local`;
        let userRec = await db.select().from(schema.users).where(eq(schema.users.email, email));
        
        if (userRec.length === 0) {
           const newUser = await db.insert(schema.users).values({
             employeeId: emp.id,
             email: email,
             isActive: true
           }).returning();
           userRec = [newUser[0]];
        }
        
        // Update last login
        await db.update(schema.users).set({ lastLogin: new Date() }).where(eq(schema.users.id, userRec[0].id));

        res.json({ success: true, employee: { ...emp, userId: userRec[0].id, roleId: userRec[0].roleId, email: email } });
      } else {
        res.status(401).json({ success: false, error: "Employee not found" });
      }
    } catch (err: any) {
      res.status(500).json({ error: err.message });
    }
  });

  app.get("/api/departments", async (req, res) => {
    try {
      const allDepts = await db.select().from(schema.departments);
      res.json(allDepts);
    } catch (err: any) {
      res.status(500).json({ error: err.message });
    }
  });

  app.get("/api/employees", async (req, res) => {
    try {
      const allEmps = await db.select({
        id: schema.employees.id,
        employeeNumber: schema.employees.employeeNumber,
        name: schema.employees.name,
        nationality: schema.employees.nationality,
        gender: schema.employees.gender,
        jobTitle: schema.employees.jobTitle,
        departmentId: schema.employees.departmentId,
        departmentName: schema.departments.name,
        status: schema.employees.employmentStatus
      })
      .from(schema.employees)
      .leftJoin(schema.departments, eq(schema.employees.departmentId, schema.departments.id));
      res.json(allEmps);
    } catch (err: any) {
      res.status(500).json({ error: err.message });
    }
  });

  app.get("/api/stats", async (req, res) => {
    try {
      const emps = await db.select().from(schema.employees);
      const depts = await db.select().from(schema.departments);
      
      const totalWorkforce = emps.length;
      
      // If DB is completely empty, provide fallback mock data for the MVP dashboard
      if (totalWorkforce === 0) {
        return res.json({
          totalWorkforce: 192,
          saudis: 165,
          nonSaudis: 27,
          saudizationRate: 85.94,
          totalDepartments: 8,
          overallGap: -101.2,
          resignations: 5,
          transfers: 12,
          endOfService: 3
        });
      }

      const saudis = emps.filter(e => e.nationality?.toLowerCase() === 'saudi').length;
      const nonSaudis = totalWorkforce - saudis;
      const saudizationRate = totalWorkforce > 0 ? ((saudis / totalWorkforce) * 100).toFixed(2) : 0;
      
      // Calculate realistic metrics based on current DB
      res.json({
        totalWorkforce,
        saudis,
        nonSaudis,
        saudizationRate: Number(saudizationRate),
        totalDepartments: depts.length,
        overallGap: 0, // Placeholder until FTE logic is implemented
        resignations: 0,
        transfers: 0,
        endOfService: 0
      });
    } catch (err: any) {
      res.status(500).json({ error: err.message });
    }
  });

  // Get all roles
  app.get("/api/roles", async (req, res) => {
    try {
      const allRoles = await db.select().from(schema.roles);
      res.json(allRoles);
    } catch (err: any) {
      res.status(500).json({ error: err.message });
    }
  });

  // Add role
  app.post("/api/roles", async (req, res) => {
    try {
      const { name, description } = req.body;
      const newRole = await db.insert(schema.roles).values({ name, description }).returning();
      res.json({ success: true, role: newRole[0] });
    } catch (err: any) {
      res.status(500).json({ success: false, error: err.message });
    }
  });

  // Get all permissions
  app.get("/api/permissions", async (req, res) => {
    try {
      const allPermissions = await db.select().from(schema.permissions);
      res.json(allPermissions);
    } catch (err: any) {
      res.status(500).json({ error: err.message });
    }
  });

  // Get permissions matrix
  app.get("/api/rbac/matrix", async (req, res) => {
    try {
      const roles = await db.select().from(schema.roles);
      const perms = await db.select().from(schema.permissions);
      const rolePerms = await db.select().from(schema.rolePermissions);
      
      const matrix = roles.map((role: any) => {
        const rp = rolePerms.filter((r: any) => r.roleId === role.id).map((r: any) => r.permissionId);
        return {
          id: role.id,
          role: role.name,
          perms: perms.map((p: any) => rp.includes(p.id))
        };
      });

      res.json({
        features: perms.map((p: any) => p.name),
        featuresData: perms,
        matrix
      });
    } catch (err: any) {
      res.status(500).json({ error: err.message });
    }
  });

  // Toggle permission
  app.post("/api/rbac/toggle", async (req, res) => {
    try {
      const { roleId, permissionId, enabled } = req.body;
      if (enabled) {
        const existing = await db.select().from(schema.rolePermissions)
          .where(and(eq(schema.rolePermissions.roleId, roleId), eq(schema.rolePermissions.permissionId, permissionId)));
        if (existing.length === 0) {
           await db.insert(schema.rolePermissions).values({ roleId, permissionId });
        }
      } else {
        await db.delete(schema.rolePermissions)
          .where(and(eq(schema.rolePermissions.roleId, roleId), eq(schema.rolePermissions.permissionId, permissionId)));
      }
      res.json({ success: true });
    } catch(err: any) {
      res.status(500).json({ error: err.message });
    }
  });

  // Get users with roles
  app.get("/api/users", async (req, res) => {
    try {
      const allUsers = await db.select({
        id: schema.users.id,
        email: schema.users.email,
        isActive: schema.users.isActive,
        roleId: schema.users.roleId,
        roleName: schema.roles.name
      })
      .from(schema.users)
      .leftJoin(schema.roles, eq(schema.users.roleId, schema.roles.id));
      
      res.json(allUsers);
    } catch (err: any) {
      res.status(500).json({ error: err.message });
    }
  });

  // Assign role to user
  app.post("/api/users/:id/role", async (req, res) => {
    try {
      const { id } = req.params;
      const { roleId } = req.body;
      
      await db.update(schema.users)
        .set({ roleId })
        .where(eq(schema.users.id, id));
        
      res.json({ success: true });
    } catch (err: any) {
      res.status(500).json({ error: err.message });
    }
  });

  // Seed default roles and permissions
  app.post("/api/rbac/seed", async (req, res) => {
    try {
      // Create Permissions
      const defaultPermissions = [
        { name: "view_dashboard", description: "View dashboard metrics" },
        { name: "manage_users", description: "Manage users and roles" },
        { name: "import_data", description: "Import Excel data" },
        { name: "edit_staff", description: "Edit staff details" },
      ];

      for (const perm of defaultPermissions) {
        const existing = await db.select().from(schema.permissions).where(eq(schema.permissions.name, perm.name));
        if (existing.length === 0) {
          await db.insert(schema.permissions).values(perm);
        }
      }

      // Create Roles
      const defaultRoles = [
        { name: "Administrator", description: "Full access to all system features" },
        { name: "HR Manager", description: "Manage staff and data imports" },
        { name: "Head Nurse", description: "View dashboards and staff distribution" },
        { name: "Viewer", description: "View-only access" }
      ];

      for (const role of defaultRoles) {
        const existing = await db.select().from(schema.roles).where(eq(schema.roles.name, role.name));
        if (existing.length === 0) {
          await db.insert(schema.roles).values(role);
        }
      }

      res.json({ success: true, message: "RBAC seeded successfully" });
    } catch (err: any) {
      res.status(500).json({ error: err.message });
    }
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    // Support Express 4 / Express 5 differences: Express 4 allows '*' for all routes
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
