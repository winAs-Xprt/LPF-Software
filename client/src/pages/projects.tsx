import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { StatusBadge } from '@/components/StatusBadge';
import { Plus, Search, Calendar, DollarSign, TrendingUp, Users } from 'lucide-react';
import { Progress } from '@/components/ui/progress';
import { localStorageService } from '@/lib/localStorage';
import type { Project, TeamMember, ProjectAssignment } from '@shared/schema';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';

const categoryLabels: Record<Project['category'], string> = {
  digital_marketing: 'Digital Marketing',
  web: 'Web Development',
  app: 'App Development',
  logo: 'Logo & Branding',
  other: 'Other',
};

const categoryColors: Record<Project['category'], string> = {
  digital_marketing: 'bg-purple-500/10 text-purple-700 dark:text-purple-400 border-purple-500/20',
  web: 'bg-blue-500/10 text-blue-700 dark:text-blue-400 border-blue-500/20',
  app: 'bg-green-500/10 text-green-700 dark:text-green-400 border-green-500/20',
  logo: 'bg-pink-500/10 text-pink-700 dark:text-pink-400 border-pink-500/20',
  other: 'bg-gray-500/10 text-gray-700 dark:text-gray-400 border-gray-500/20',
};

export default function ProjectsPage() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [teamMembers, setTeamMembers] = useState<TeamMember[]>([]);
  const [projectAssignments, setProjectAssignments] = useState<ProjectAssignment[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [filterStatus, setFilterStatus] = useState<string>('all');

  useEffect(() => {
    setProjects(localStorageService.getProjects());
    setTeamMembers(localStorageService.getTeamMembers());
    setProjectAssignments(localStorageService.getProjectAssignments());
  }, []);

  const getProjectTeam = (projectId: string) => {
    const assignments = projectAssignments.filter(a => a.projectId === projectId);
    return assignments.map(assignment => {
      const member = teamMembers.find(m => m.id === assignment.teamMemberId);
      return {
        ...assignment,
        member,
      };
    });
  };

  const getProjectTeamCost = (projectId: string) => {
    return projectAssignments
      .filter(a => a.projectId === projectId)
      .reduce((sum, a) => sum + a.totalCost, 0);
  };

  const filteredProjects = projects.filter(project => {
    const matchesSearch = project.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      project.projectNumber.toLowerCase().includes(searchQuery.toLowerCase()) ||
      project.clientName.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus = filterStatus === 'all' || project.status === filterStatus;
    return matchesSearch && matchesStatus;
  });

  const statusCounts = {
    all: projects.length,
    active: projects.filter(p => p.status === 'active').length,
    in_progress: projects.filter(p => p.status === 'in_progress').length,
    on_hold: projects.filter(p => p.status === 'on_hold').length,
    completed: projects.filter(p => p.status === 'completed').length,
  };

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-semibold">Projects</h1>
          <p className="text-muted-foreground mt-1">Manage your active and completed projects</p>
        </div>
        <Button data-testid="button-create-project">
          <Plus className="h-4 w-4 mr-2" />
          New Project
        </Button>
      </div>

      <div className="flex items-center gap-4 flex-wrap">
        <div className="flex-1 min-w-64">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search projects..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-9"
              data-testid="input-search-projects"
            />
          </div>
        </div>
        <div className="flex gap-2 flex-wrap">
          {Object.entries(statusCounts).map(([status, count]) => (
            <Button
              key={status}
              variant={filterStatus === status ? 'default' : 'outline'}
              size="sm"
              onClick={() => setFilterStatus(status)}
              data-testid={`button-filter-${status}`}
            >
              {status.charAt(0).toUpperCase() + status.replace('_', ' ').slice(1)} ({count})
            </Button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {filteredProjects.map((project) => {
          const completionPercentage = project.totalTasks > 0 
            ? (project.completedTasks / project.totalTasks) * 100 
            : 0;
          const profitMargin = project.chargedAmount > 0 
            ? ((project.profit / project.chargedAmount) * 100).toFixed(1) 
            : 0;
          const teamCost = getProjectTeamCost(project.id);
          const team = getProjectTeam(project.id);

          return (
            <Card key={project.id} className="hover-elevate" data-testid={`card-project-${project.id}`}>
              <CardHeader className="space-y-0 pb-4">
                <div className="flex items-start justify-between gap-2 mb-2">
                  <div>
                    <div className="text-xs font-mono text-muted-foreground mb-1">
                      {project.projectNumber}
                    </div>
                    <CardTitle className="text-xl">{project.name}</CardTitle>
                  </div>
                  <StatusBadge type="project" status={project.status} />
                </div>
                <div className="flex items-center gap-2">
                  <Badge variant="outline" className={categoryColors[project.category]}>
                    {categoryLabels[project.category]}
                  </Badge>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <div className="text-xs text-muted-foreground">Client</div>
                    <div className="text-sm font-medium">{project.clientName}</div>
                  </div>
                  <div className="space-y-1">
                    <div className="text-xs text-muted-foreground">Start Date</div>
                    <div className="text-sm font-medium flex items-center gap-1">
                      <Calendar className="h-3 w-3" />
                      {new Date(project.startDate).toLocaleDateString()}
                    </div>
                  </div>
                </div>

                {team.length > 0 && (
                  <div className="space-y-2">
                    <div className="text-xs text-muted-foreground">Team Members ({team.length})</div>
                    <div className="flex items-center gap-2 flex-wrap">
                      {team.map(({ member, totalCost }) => member && (
                        <div
                          key={member.id}
                          className="flex items-center gap-1 text-xs bg-muted px-2 py-1 rounded-md"
                          title={`${member.name} - $${totalCost.toLocaleString()}`}
                        >
                          <Avatar className="h-5 w-5">
                            <AvatarFallback className="text-xs">
                              {member.name.split(' ').map(n => n[0]).join('')}
                            </AvatarFallback>
                          </Avatar>
                          <span>{member.name.split(' ')[0]}</span>
                        </div>
                      ))}
                    </div>
                    <div className="text-xs text-muted-foreground">
                      Team Cost: ${teamCost.toLocaleString()}
                    </div>
                  </div>
                )}

                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Budget vs Actual</span>
                    <span className="font-medium">${project.actualCost.toLocaleString()} / ${project.budget.toLocaleString()}</span>
                  </div>
                  <Progress value={(project.actualCost / project.budget) * 100} />
                </div>

                <div className="grid grid-cols-2 gap-4 pt-2">
                  <div className="space-y-1">
                    <div className="flex items-center gap-1 text-xs text-muted-foreground">
                      <TrendingUp className="h-3 w-3" />
                      Profit
                    </div>
                    <div className="text-lg font-bold tabular-nums text-green-600 dark:text-green-400">
                      ${project.profit.toLocaleString()}
                    </div>
                    <div className="text-xs text-muted-foreground">{profitMargin}% margin</div>
                  </div>
                  <div className="space-y-1">
                    <div className="flex items-center gap-1 text-xs text-muted-foreground">
                      <DollarSign className="h-3 w-3" />
                      Charged
                    </div>
                    <div className="text-lg font-bold tabular-nums">
                      ${project.chargedAmount.toLocaleString()}
                    </div>
                  </div>
                </div>

                <div className="space-y-2 pt-2 border-t">
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Task Completion</span>
                    <span className="font-medium">{project.completedTasks} / {project.totalTasks}</span>
                  </div>
                  <Progress value={completionPercentage} />
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {filteredProjects.length === 0 && (
        <Card className="p-12 text-center">
          <p className="text-muted-foreground">No projects found matching your criteria</p>
        </Card>
      )}
    </div>
  );
}
