import { z } from "zod";

export const userRoles = ['admin', 'project_manager', 'finance', 'team_member'] as const;
export const leadStatuses = ['new', 'hot', 'cold', 'old', 'closed'] as const;
export const leadSources = ['website', 'referral', 'cold_call', 'social_media', 'other'] as const;
export const projectStatuses = ['active', 'in_progress', 'on_hold', 'completed', 'cancelled'] as const;
export const projectCategories = ['digital_marketing', 'web', 'app', 'logo', 'other'] as const;
export const taskStatuses = ['todo', 'in_progress', 'review', 'completed', 'blocked'] as const;
export const taskPriorities = ['low', 'medium', 'high', 'urgent'] as const;
export const transactionTypes = ['revenue', 'cost', 'expense', 'refund'] as const;
export const transactionCategories = ['development', 'design', 'marketing', 'infrastructure', 'team_salary', 'operational_expenses', 'other'] as const;
export const paymentStatuses = ['pending', 'received', 'overdue'] as const;
export const teamMemberRoles = ['developer', 'designer', 'project_manager', 'marketer', 'qa_tester', 'other'] as const;

export const userSchema = z.object({
  id: z.string(),
  email: z.string().email(),
  name: z.string(),
  password: z.string(),
  role: z.enum(userRoles),
  avatarUrl: z.string().optional(),
  createdAt: z.string(),
});

export const insertUserSchema = userSchema.omit({ id: true, createdAt: true });

export const leadSchema = z.object({
  id: z.string(),
  name: z.string(),
  companyName: z.string().optional(),
  email: z.string().email(),
  phone: z.string().optional(),
  status: z.enum(leadStatuses),
  source: z.enum(leadSources),
  contactPerson: z.string().optional(),
  notes: z.string().optional(),
  convertedToProject: z.boolean(),
  projectId: z.string().optional(),
  createdBy: z.string(),
  createdAt: z.string(),
  updatedAt: z.string(),
  conversionDate: z.string().optional(),
});

export const insertLeadSchema = leadSchema.omit({ id: true, createdAt: true, updatedAt: true });

export const projectSchema = z.object({
  id: z.string(),
  projectNumber: z.string(),
  name: z.string(),
  description: z.string().optional(),
  category: z.enum(projectCategories),
  status: z.enum(projectStatuses),
  budget: z.number(),
  chargedAmount: z.number(),
  actualCost: z.number(),
  profit: z.number(),
  clientName: z.string(),
  startDate: z.string(),
  endDate: z.string().optional(),
  estimatedCompletion: z.string().optional(),
  createdBy: z.string(),
  assignedTo: z.array(z.string()),
  leadId: z.string().optional(),
  totalTasks: z.number(),
  completedTasks: z.number(),
  createdAt: z.string(),
  updatedAt: z.string(),
});

export const insertProjectSchema = projectSchema.omit({ id: true, createdAt: true, updatedAt: true, projectNumber: true, profit: true, totalTasks: true, completedTasks: true, actualCost: true });

export const taskSchema = z.object({
  id: z.string(),
  projectId: z.string(),
  title: z.string(),
  description: z.string().optional(),
  status: z.enum(taskStatuses),
  priority: z.enum(taskPriorities),
  assignedTo: z.string().optional(),
  createdBy: z.string(),
  dueDate: z.string().optional(),
  estimatedHours: z.number().optional(),
  actualHours: z.number(),
  order: z.number(),
  createdAt: z.string(),
  updatedAt: z.string(),
  completedAt: z.string().optional(),
});

export const insertTaskSchema = taskSchema.omit({ id: true, createdAt: true, updatedAt: true });

export const financialRecordSchema = z.object({
  id: z.string(),
  projectId: z.string(),
  transactionType: z.enum(transactionTypes),
  category: z.enum(transactionCategories),
  amount: z.number(),
  description: z.string().optional(),
  invoiceNumber: z.string().optional(),
  paymentStatus: z.enum(paymentStatuses),
  transactionDate: z.string(),
  createdBy: z.string(),
  createdAt: z.string(),
  updatedAt: z.string(),
});

export const insertFinancialRecordSchema = financialRecordSchema.omit({ id: true, createdAt: true, updatedAt: true });

export const teamMemberSchema = z.object({
  id: z.string(),
  name: z.string(),
  email: z.string().email(),
  role: z.enum(teamMemberRoles),
  hourlyRate: z.number().optional(),
  phone: z.string().optional(),
  avatarUrl: z.string().optional(),
  isActive: z.boolean(),
  createdAt: z.string(),
  updatedAt: z.string(),
});

export const insertTeamMemberSchema = teamMemberSchema.omit({ id: true, createdAt: true, updatedAt: true });

export const projectAssignmentSchema = z.object({
  id: z.string(),
  projectId: z.string(),
  teamMemberId: z.string(),
  role: z.string(),
  allocatedHours: z.number().optional(),
  hourlyRate: z.number(),
  totalCost: z.number(),
  assignedAt: z.string(),
  notes: z.string().optional(),
});

export const insertProjectAssignmentSchema = projectAssignmentSchema.omit({ id: true });

export type User = z.infer<typeof userSchema>;
export type InsertUser = z.infer<typeof insertUserSchema>;
export type Lead = z.infer<typeof leadSchema>;
export type InsertLead = z.infer<typeof insertLeadSchema>;
export type Project = z.infer<typeof projectSchema>;
export type InsertProject = z.infer<typeof insertProjectSchema>;
export type Task = z.infer<typeof taskSchema>;
export type InsertTask = z.infer<typeof insertTaskSchema>;
export type FinancialRecord = z.infer<typeof financialRecordSchema>;
export type InsertFinancialRecord = z.infer<typeof insertFinancialRecordSchema>;
export type TeamMember = z.infer<typeof teamMemberSchema>;
export type InsertTeamMember = z.infer<typeof insertTeamMemberSchema>;
export type ProjectAssignment = z.infer<typeof projectAssignmentSchema>;
export type InsertProjectAssignment = z.infer<typeof insertProjectAssignmentSchema>;
