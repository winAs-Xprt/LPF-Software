import { Badge } from '@/components/ui/badge';
import type { Lead, Project, Task, FinancialRecord } from '@shared/schema';

interface StatusBadgeProps {
  type: 'lead' | 'project' | 'task' | 'payment';
  status: Lead['status'] | Project['status'] | Task['status'] | FinancialRecord['paymentStatus'];
}

const statusConfig = {
  lead: {
    new: { label: 'New', className: 'bg-blue-500/10 text-blue-700 dark:text-blue-400 border-blue-500/20' },
    hot: { label: 'Hot', className: 'bg-red-500/10 text-red-700 dark:text-red-400 border-red-500/20' },
    cold: { label: 'Cold', className: 'bg-gray-500/10 text-gray-700 dark:text-gray-400 border-gray-500/20' },
    old: { label: 'Old', className: 'bg-purple-500/10 text-purple-700 dark:text-purple-400 border-purple-500/20' },
    closed: { label: 'Closed', className: 'bg-green-500/10 text-green-700 dark:text-green-400 border-green-500/20' },
  },
  project: {
    active: { label: 'Active', className: 'bg-blue-500/10 text-blue-700 dark:text-blue-400 border-blue-500/20' },
    in_progress: { label: 'In Progress', className: 'bg-yellow-500/10 text-yellow-700 dark:text-yellow-400 border-yellow-500/20' },
    on_hold: { label: 'On Hold', className: 'bg-orange-500/10 text-orange-700 dark:text-orange-400 border-orange-500/20' },
    completed: { label: 'Completed', className: 'bg-green-500/10 text-green-700 dark:text-green-400 border-green-500/20' },
    cancelled: { label: 'Cancelled', className: 'bg-red-500/10 text-red-700 dark:text-red-400 border-red-500/20' },
  },
  task: {
    todo: { label: 'To Do', className: 'bg-gray-500/10 text-gray-700 dark:text-gray-400 border-gray-500/20' },
    in_progress: { label: 'In Progress', className: 'bg-blue-500/10 text-blue-700 dark:text-blue-400 border-blue-500/20' },
    review: { label: 'Review', className: 'bg-purple-500/10 text-purple-700 dark:text-purple-400 border-purple-500/20' },
    completed: { label: 'Completed', className: 'bg-green-500/10 text-green-700 dark:text-green-400 border-green-500/20' },
    blocked: { label: 'Blocked', className: 'bg-red-500/10 text-red-700 dark:text-red-400 border-red-500/20' },
  },
  payment: {
    pending: { label: 'Pending', className: 'bg-yellow-500/10 text-yellow-700 dark:text-yellow-400 border-yellow-500/20' },
    received: { label: 'Received', className: 'bg-green-500/10 text-green-700 dark:text-green-400 border-green-500/20' },
    overdue: { label: 'Overdue', className: 'bg-red-500/10 text-red-700 dark:text-red-400 border-red-500/20' },
  },
};

export function StatusBadge({ type, status }: StatusBadgeProps) {
  const config = statusConfig[type][status as keyof typeof statusConfig[typeof type]];
  
  return (
    <Badge variant="outline" className={config.className} data-testid={`badge-status-${status}`}>
      {config.label}
    </Badge>
  );
}
