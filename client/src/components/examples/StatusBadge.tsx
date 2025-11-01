import { StatusBadge } from '../StatusBadge';

export default function StatusBadgeExample() {
  return (
    <div className="p-8 space-y-6">
      <div>
        <h3 className="text-sm font-medium mb-3">Lead Statuses</h3>
        <div className="flex flex-wrap gap-2">
          <StatusBadge type="lead" status="new" />
          <StatusBadge type="lead" status="hot" />
          <StatusBadge type="lead" status="cold" />
          <StatusBadge type="lead" status="old" />
          <StatusBadge type="lead" status="closed" />
        </div>
      </div>
      <div>
        <h3 className="text-sm font-medium mb-3">Project Statuses</h3>
        <div className="flex flex-wrap gap-2">
          <StatusBadge type="project" status="active" />
          <StatusBadge type="project" status="in_progress" />
          <StatusBadge type="project" status="on_hold" />
          <StatusBadge type="project" status="completed" />
          <StatusBadge type="project" status="cancelled" />
        </div>
      </div>
      <div>
        <h3 className="text-sm font-medium mb-3">Task Statuses</h3>
        <div className="flex flex-wrap gap-2">
          <StatusBadge type="task" status="todo" />
          <StatusBadge type="task" status="in_progress" />
          <StatusBadge type="task" status="review" />
          <StatusBadge type="task" status="completed" />
          <StatusBadge type="task" status="blocked" />
        </div>
      </div>
    </div>
  );
}
