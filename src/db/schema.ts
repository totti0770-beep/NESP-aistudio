import { pgTable, serial, varchar, integer, timestamp, date, boolean, numeric, uuid, text, jsonb } from 'drizzle-orm/pg-core';
import { relations } from 'drizzle-orm';

export const departments = pgTable('departments', {
  id: serial('id').primaryKey(),
  name: varchar('name', { length: 255 }).notNull(),
  headNurse: varchar('head_nurse', { length: 255 }),
  bedCapacity: integer('bed_capacity').default(0),
  bedActivity: numeric('bed_activity', { precision: 5, scale: 2 }).default('0'),
  createdAt: timestamp('created_at').defaultNow(),
  updatedAt: timestamp('updated_at').defaultNow(),
});

export const nationalities = pgTable('nationalities', {
  id: serial('id').primaryKey(),
  name: varchar('name', { length: 100 }).notNull().unique(),
  region: varchar('region', { length: 100 }),
});

export const employees = pgTable('employees', {
  id: serial('id').primaryKey(),
  employeeNumber: varchar('employee_number', { length: 50 }).notNull().unique(),
  name: varchar('name', { length: 255 }).notNull(),
  nationalityId: integer('nationality_id').references(() => nationalities.id),
  nationality: varchar('nationality', { length: 100 }).notNull(), // kept for legacy / easy query
  gender: varchar('gender', { length: 20 }),
  jobTitle: varchar('job_title', { length: 255 }).notNull(),
  departmentId: integer('department_id').references(() => departments.id),
  email: varchar('email', { length: 255 }),
  mobile: varchar('mobile', { length: 50 }),
  hireDate: date('hire_date'),
  employmentStatus: varchar('employment_status', { length: 50 }).default('Active'),
  createdAt: timestamp('created_at').defaultNow(),
  updatedAt: timestamp('updated_at').defaultNow(),
});

export const staffingNeeds = pgTable('staffing_needs', {
  id: serial('id').primaryKey(),
  departmentId: integer('department_id').references(() => departments.id).notNull(),
  currentStaff: integer('current_staff').notNull().default(0),
  requiredStaff: numeric('required_staff', { precision: 6, scale: 2 }).notNull(),
  gap: numeric('gap', { precision: 6, scale: 2 }).notNull(),
  fte: numeric('fte', { precision: 6, scale: 2 }),
  updatedAt: timestamp('updated_at').defaultNow(),
});

export const staffingDistribution = pgTable('staffing_distribution', {
  id: serial('id').primaryKey(),
  departmentId: integer('department_id').references(() => departments.id).notNull(),
  shift: varchar('shift', { length: 50 }), // Day, Night
  nurseCount: integer('nurse_count').default(0),
  patientCount: integer('patient_count').default(0),
  ratio: numeric('ratio', { precision: 5, scale: 2 }),
  recordedAt: timestamp('recorded_at').defaultNow(),
});

export const fte = pgTable('fte', {
  id: serial('id').primaryKey(),
  departmentId: integer('department_id').references(() => departments.id).notNull(),
  availableFTE: numeric('available_fte', { precision: 6, scale: 2 }),
  requiredFTE: numeric('required_fte', { precision: 6, scale: 2 }),
  varianceFTE: numeric('variance_fte', { precision: 6, scale: 2 }),
  month: date('month'),
  createdAt: timestamp('created_at').defaultNow(),
});

export const bedCapacity = pgTable('bed_capacity', {
  id: serial('id').primaryKey(),
  departmentId: integer('department_id').references(() => departments.id).notNull(),
  totalBeds: integer('total_beds').default(0),
  occupiedBeds: integer('occupied_beds').default(0),
  availableBeds: integer('available_beds').default(0),
  occupancyRate: numeric('occupancy_rate', { precision: 5, scale: 2 }),
  recordedAt: timestamp('recorded_at').defaultNow(),
});

export const census = pgTable('census', {
  id: serial('id').primaryKey(),
  departmentId: integer('department_id').references(() => departments.id).notNull(),
  date: date('date').notNull(),
  admissions: integer('admissions').default(0),
  discharges: integer('discharges').default(0),
  transfersIn: integer('transfers_in').default(0),
  transfersOut: integer('transfers_out').default(0),
  totalPatients: integer('total_patients').default(0),
  createdAt: timestamp('created_at').defaultNow(),
});

export const criticalDepartments = pgTable('critical_departments', {
  id: serial('id').primaryKey(),
  departmentId: integer('department_id').references(() => departments.id).notNull(),
  severity: varchar('severity', { length: 50 }), // High, Medium, Low
  reason: text('reason'),
  actionTaken: text('action_taken'),
  status: varchar('status', { length: 50 }).default('Open'),
  createdAt: timestamp('created_at').defaultNow(),
});

export const kpis = pgTable('kpis', {
  id: serial('id').primaryKey(),
  name: varchar('name', { length: 255 }).notNull(),
  category: varchar('category', { length: 100 }),
  targetValue: numeric('target_value', { precision: 10, scale: 2 }),
  currentValue: numeric('current_value', { precision: 10, scale: 2 }),
  unit: varchar('unit', { length: 50 }),
  measuredAt: timestamp('measured_at').defaultNow(),
});

export const dashboardMetrics = pgTable('dashboard_metrics', {
  id: serial('id').primaryKey(),
  metricKey: varchar('metric_key', { length: 100 }).notNull().unique(),
  metricValue: jsonb('metric_value'),
  lastCalculated: timestamp('last_calculated').defaultNow(),
});

export const resignations = pgTable('resignations', {
  id: serial('id').primaryKey(),
  employeeId: integer('employee_id').references(() => employees.id).notNull(),
  resignationDate: date('resignation_date').notNull(),
  reason: varchar('reason', { length: 500 }),
  status: varchar('status', { length: 50 }).default('Pending'),
});

export const transfers = pgTable('transfers', {
  id: serial('id').primaryKey(),
  employeeId: integer('employee_id').references(() => employees.id).notNull(),
  fromDepartmentId: integer('from_department_id').references(() => departments.id),
  toDepartmentId: integer('to_department_id').references(() => departments.id),
  transferDate: date('transfer_date').notNull(),
  status: varchar('status', { length: 50 }).default('Approved'),
});

export const endOfService = pgTable('end_of_service', {
  id: serial('id').primaryKey(),
  employeeId: integer('employee_id').references(() => employees.id).notNull(),
  endDate: date('end_date').notNull(),
  type: varchar('type', { length: 100 }), // Retirement, Termination, Contract Expiry
});

export const studyLeave = pgTable('study_leave', {
  id: serial('id').primaryKey(),
  employeeId: integer('employee_id').references(() => employees.id).notNull(),
  startDate: date('start_date').notNull(),
  endDate: date('end_date').notNull(),
  programName: varchar('program_name', { length: 255 }),
  status: varchar('status', { length: 50 }).default('Active'),
});

export const roles = pgTable('roles', {
  id: serial('id').primaryKey(),
  name: varchar('name', { length: 100 }).notNull().unique(),
  description: varchar('description', { length: 255 }),
});

export const permissions = pgTable('permissions', {
  id: serial('id').primaryKey(),
  name: varchar('name', { length: 100 }).notNull().unique(),
  description: varchar('description', { length: 255 }),
});

export const rolePermissions = pgTable('role_permissions', {
  roleId: integer('role_id').references(() => roles.id).notNull(),
  permissionId: integer('permission_id').references(() => permissions.id).notNull(),
});

export const users = pgTable('users', {
  id: uuid('id').primaryKey().defaultRandom(), // Firebase UID or Custom UID
  employeeId: integer('employee_id').references(() => employees.id),
  email: varchar('email', { length: 255 }).notNull().unique(),
  roleId: integer('role_id').references(() => roles.id),
  isActive: boolean('is_active').default(true),
  createdAt: timestamp('created_at').defaultNow(),
  lastLogin: timestamp('last_login'),
});

// Relations
export const employeesRelations = relations(employees, ({ one, many }) => ({
  department: one(departments, {
    fields: [employees.departmentId],
    references: [departments.id],
  }),
  nationalityInfo: one(nationalities, {
    fields: [employees.nationalityId],
    references: [nationalities.id],
  }),
  user: one(users, {
    fields: [employees.id],
    references: [users.employeeId],
  }),
}));

export const departmentsRelations = relations(departments, ({ many }) => ({
  employees: many(employees),
  staffingNeeds: many(staffingNeeds),
  staffingDistribution: many(staffingDistribution),
  bedCapacity: many(bedCapacity),
  fte: many(fte),
  census: many(census),
  criticalDepartments: many(criticalDepartments),
}));

export const posts = pgTable('posts', {
  id: serial('id').primaryKey(),
  content: text('content').notNull(),
  authorId: uuid('author_id').references(() => users.id),
  authorName: varchar('author_name', { length: 255 }),
  likes: integer('likes').default(0),
  commentsCount: integer('comments_count').default(0),
  createdAt: timestamp('created_at').defaultNow(),
});

export const nominations = pgTable('nominations', {
  id: serial('id').primaryKey(),
  nomineeName: varchar('nominee_name', { length: 255 }).notNull(),
  department: varchar('department', { length: 255 }),
  reason: text('reason').notNull(),
  nominatedBy: uuid('nominated_by').references(() => users.id),
  status: varchar('status', { length: 50 }).default('Pending'),
  createdAt: timestamp('created_at').defaultNow(),
});
