import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { StatusBadge } from '@/components/StatusBadge';
import { localStorageService } from '@/lib/localStorage';
import type { Task, Project } from '@shared/schema';
import { DragDropContext, Droppable, Draggable, DropResult } from '@hello-pangea/dnd';
import { Clock, Calendar, User } from 'lucide-react';
import { Badge } from '@/components/ui/badge';

const priorityColors: Record<Task['priority'], string> = {
  low: 'border-l-gray-500',
  medium: 'border-l-blue-500',
  high: 'border-l-orange-500',
  urgent: 'border-l-red-500',
};

const statusColumns: Task['status'][] = ['todo', 'in_progress', 'review', 'completed'];

export default function TasksPage() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [projects, setProjects] = useState<Project[]>([]);

  useEffect(() => {
    setTasks(localStorageService.getTasks());
    setProjects(localStorageService.getProjects());
  }, []);

  const getProjectName = (projectId: string) => {
    return projects.find(p => p.id === projectId)?.name || 'Unknown Project';
  };

  const getTasksByStatus = (status: Task['status']) => {
    return tasks.filter(task => task.status === status);
  };

  const onDragEnd = (result: DropResult) => {
    const { source, destination, draggableId } = result;

    if (!destination) return;
    if (source.droppableId === destination.droppableId && source.index === destination.index) return;

    const taskId = draggableId;
    const newStatus = destination.droppableId as Task['status'];

    const updatedTasks = tasks.map(task => 
      task.id === taskId 
        ? { ...task, status: newStatus, updatedAt: new Date().toISOString() }
        : task
    );

    setTasks(updatedTasks);
    localStorageService.setTasks(updatedTasks);
  };

  return (
    <div className="p-6 space-y-6">
      <div>
        <h1 className="text-3xl font-semibold">Tasks</h1>
        <p className="text-muted-foreground mt-1">Kanban board for task management</p>
      </div>

      <DragDropContext onDragEnd={onDragEnd}>
        <div className="flex gap-6 overflow-x-auto pb-4">
          {statusColumns.map((status) => {
            const columnTasks = getTasksByStatus(status);
            return (
              <div key={status} className="flex-shrink-0 w-80">
                <div className="mb-3 flex items-center justify-between">
                  <h3 className="font-semibold capitalize flex items-center gap-2">
                    {status.replace('_', ' ')}
                    <Badge variant="secondary" className="text-xs">
                      {columnTasks.length}
                    </Badge>
                  </h3>
                </div>

                <Droppable droppableId={status}>
                  {(provided, snapshot) => (
                    <div
                      ref={provided.innerRef}
                      {...provided.droppableProps}
                      className={`space-y-3 min-h-[500px] p-3 rounded-lg transition-colors ${
                        snapshot.isDraggingOver ? 'bg-accent' : 'bg-muted/30'
                      }`}
                      data-testid={`column-${status}`}
                    >
                      {columnTasks.map((task, index) => (
                        <Draggable key={task.id} draggableId={task.id} index={index}>
                          {(provided, snapshot) => (
                            <Card
                              ref={provided.innerRef}
                              {...provided.draggableProps}
                              {...provided.dragHandleProps}
                              className={`${priorityColors[task.priority]} border-l-4 cursor-move ${
                                snapshot.isDragging ? 'opacity-50 shadow-lg' : ''
                              }`}
                              data-testid={`task-${task.id}`}
                            >
                              <CardHeader className="p-4 pb-3 space-y-0">
                                <div className="flex items-start justify-between gap-2 mb-2">
                                  <CardTitle className="text-sm font-medium leading-tight">
                                    {task.title}
                                  </CardTitle>
                                  <Badge
                                    variant="outline"
                                    className={`text-xs ${
                                      task.priority === 'urgent'
                                        ? 'bg-red-500/10 text-red-700 dark:text-red-400 border-red-500/20'
                                        : task.priority === 'high'
                                        ? 'bg-orange-500/10 text-orange-700 dark:text-orange-400 border-orange-500/20'
                                        : task.priority === 'medium'
                                        ? 'bg-blue-500/10 text-blue-700 dark:text-blue-400 border-blue-500/20'
                                        : 'bg-gray-500/10 text-gray-700 dark:text-gray-400 border-gray-500/20'
                                    }`}
                                  >
                                    {task.priority}
                                  </Badge>
                                </div>
                                <div className="text-xs text-muted-foreground">
                                  {getProjectName(task.projectId)}
                                </div>
                              </CardHeader>
                              <CardContent className="p-4 pt-0 space-y-2">
                                {task.description && (
                                  <p className="text-xs text-muted-foreground line-clamp-2">
                                    {task.description}
                                  </p>
                                )}
                                <div className="flex items-center justify-between text-xs text-muted-foreground pt-2">
                                  {task.dueDate && (
                                    <div className="flex items-center gap-1">
                                      <Calendar className="h-3 w-3" />
                                      {new Date(task.dueDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                                    </div>
                                  )}
                                  {task.estimatedHours && (
                                    <div className="flex items-center gap-1">
                                      <Clock className="h-3 w-3" />
                                      {task.estimatedHours}h
                                    </div>
                                  )}
                                </div>
                              </CardContent>
                            </Card>
                          )}
                        </Draggable>
                      ))}
                      {provided.placeholder}
                    </div>
                  )}
                </Droppable>
              </div>
            );
          })}
        </div>
      </DragDropContext>
    </div>
  );
}
