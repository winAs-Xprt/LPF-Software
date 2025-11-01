import type { User, Lead, Project, Task, FinancialRecord, TeamMember, ProjectAssignment } from "@shared/schema";

const STORAGE_KEYS = {
  CURRENT_USER: 'bms_current_user',
  USERS: 'bms_users',
  LEADS: 'bms_leads',
  PROJECTS: 'bms_projects',
  TASKS: 'bms_tasks',
  FINANCIAL_RECORDS: 'bms_financial_records',
  TEAM_MEMBERS: 'bms_team_members',
  PROJECT_ASSIGNMENTS: 'bms_project_assignments',
} as const;

export const localStorageService = {
  getCurrentUser: (): User | null => {
    const data = localStorage.getItem(STORAGE_KEYS.CURRENT_USER);
    return data ? JSON.parse(data) : null;
  },

  setCurrentUser: (user: User | null): void => {
    if (user) {
      localStorage.setItem(STORAGE_KEYS.CURRENT_USER, JSON.stringify(user));
    } else {
      localStorage.removeItem(STORAGE_KEYS.CURRENT_USER);
    }
  },

  getUsers: (): User[] => {
    const data = localStorage.getItem(STORAGE_KEYS.USERS);
    return data ? JSON.parse(data) : [];
  },

  setUsers: (users: User[]): void => {
    localStorage.setItem(STORAGE_KEYS.USERS, JSON.stringify(users));
  },

  getLeads: (): Lead[] => {
    const data = localStorage.getItem(STORAGE_KEYS.LEADS);
    return data ? JSON.parse(data) : [];
  },

  setLeads: (leads: Lead[]): void => {
    localStorage.setItem(STORAGE_KEYS.LEADS, JSON.stringify(leads));
  },

  getProjects: (): Project[] => {
    const data = localStorage.getItem(STORAGE_KEYS.PROJECTS);
    return data ? JSON.parse(data) : [];
  },

  setProjects: (projects: Project[]): void => {
    localStorage.setItem(STORAGE_KEYS.PROJECTS, JSON.stringify(projects));
  },

  getTasks: (): Task[] => {
    const data = localStorage.getItem(STORAGE_KEYS.TASKS);
    return data ? JSON.parse(data) : [];
  },

  setTasks: (tasks: Task[]): void => {
    localStorage.setItem(STORAGE_KEYS.TASKS, JSON.stringify(tasks));
  },

  getFinancialRecords: (): FinancialRecord[] => {
    const data = localStorage.getItem(STORAGE_KEYS.FINANCIAL_RECORDS);
    return data ? JSON.parse(data) : [];
  },

  setFinancialRecords: (records: FinancialRecord[]): void => {
    localStorage.setItem(STORAGE_KEYS.FINANCIAL_RECORDS, JSON.stringify(records));
  },

  getTeamMembers: (): TeamMember[] => {
    const data = localStorage.getItem(STORAGE_KEYS.TEAM_MEMBERS);
    return data ? JSON.parse(data) : [];
  },

  setTeamMembers: (members: TeamMember[]): void => {
    localStorage.setItem(STORAGE_KEYS.TEAM_MEMBERS, JSON.stringify(members));
  },

  getProjectAssignments: (): ProjectAssignment[] => {
    const data = localStorage.getItem(STORAGE_KEYS.PROJECT_ASSIGNMENTS);
    return data ? JSON.parse(data) : [];
  },

  setProjectAssignments: (assignments: ProjectAssignment[]): void => {
    localStorage.setItem(STORAGE_KEYS.PROJECT_ASSIGNMENTS, JSON.stringify(assignments));
  },

  clearAll: (): void => {
    Object.values(STORAGE_KEYS).forEach(key => {
      localStorage.removeItem(key);
    });
  },
};
