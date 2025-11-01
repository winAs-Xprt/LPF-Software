import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Plus, Search, Mail, Phone, TrendingUp, DollarSign, Award } from 'lucide-react';
import { localStorageService } from '@/lib/localStorage';
import { useToast } from '@/hooks/use-toast';
import type { TeamMember, ProjectAssignment, Project } from '@shared/schema';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';

export default function TeamPage() {
  const [teamMembers, setTeamMembers] = useState<TeamMember[]>([]);
  const [projectAssignments, setProjectAssignments] = useState<ProjectAssignment[]>([]);
  const [projects, setProjects] = useState<Project[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [assignDialogOpen, setAssignDialogOpen] = useState(false);
  const [selectedMember, setSelectedMember] = useState<TeamMember | null>(null);
  const { toast } = useToast();

  useEffect(() => {
    loadData();
  }, []);

  const loadData = () => {
    setTeamMembers(localStorageService.getTeamMembers());
    setProjectAssignments(localStorageService.getProjectAssignments());
    setProjects(localStorageService.getProjects());
  };

  const handleCreateMember = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    
    const newMember: TeamMember = {
      id: `tm-${Date.now()}`,
      name: formData.get('name') as string,
      email: formData.get('email') as string,
      role: formData.get('role') as TeamMember['role'],
      hourlyRate: Number(formData.get('hourlyRate')),
      phone: formData.get('phone') as string || undefined,
      isActive: true,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    const members = localStorageService.getTeamMembers();
    members.push(newMember);
    localStorageService.setTeamMembers(members);
    loadData();
    setIsDialogOpen(false);
    
    toast({
      title: 'Team member added',
      description: `${newMember.name} has been added successfully`,
    });
  };

  const handleAssignToProject = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!selectedMember) return;

    const formData = new FormData(e.currentTarget);
    const projectId = formData.get('projectId') as string;
    const allocatedHours = Number(formData.get('allocatedHours'));
    const hourlyRate = Number(formData.get('hourlyRate'));
    const role = formData.get('role') as string;
    
    const newAssignment: ProjectAssignment = {
      id: `pa-${Date.now()}`,
      projectId,
      teamMemberId: selectedMember.id,
      role,
      allocatedHours,
      hourlyRate,
      totalCost: allocatedHours * hourlyRate,
      assignedAt: new Date().toISOString(),
    };

    const assignments = localStorageService.getProjectAssignments();
    assignments.push(newAssignment);
    localStorageService.setProjectAssignments(assignments);
    loadData();
    setAssignDialogOpen(false);
    setSelectedMember(null);
    
    const project = projects.find(p => p.id === projectId);
    toast({
      title: 'Member assigned',
      description: `${selectedMember.name} assigned to ${project?.name}`,
    });
  };

  const getMemberAssignments = (memberId: string) => {
    return projectAssignments.filter(a => a.teamMemberId === memberId);
  };

  const getMemberTotalEarnings = (memberId: string) => {
    return projectAssignments
      .filter(a => a.teamMemberId === memberId)
      .reduce((sum, a) => sum + a.totalCost, 0);
  };

  const filteredMembers = teamMembers.filter(member => 
    member.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    member.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
    member.role.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const topEarners = [...teamMembers]
    .map(member => ({
      ...member,
      totalEarnings: getMemberTotalEarnings(member.id),
      projectCount: getMemberAssignments(member.id).length,
    }))
    .sort((a, b) => b.totalEarnings - a.totalEarnings)
    .slice(0, 5);

  const roleColors: Record<TeamMember['role'], string> = {
    developer: 'bg-blue-500/10 text-blue-700 dark:text-blue-400 border-blue-500/20',
    designer: 'bg-pink-500/10 text-pink-700 dark:text-pink-400 border-pink-500/20',
    project_manager: 'bg-purple-500/10 text-purple-700 dark:text-purple-400 border-purple-500/20',
    marketer: 'bg-green-500/10 text-green-700 dark:text-green-400 border-green-500/20',
    qa_tester: 'bg-orange-500/10 text-orange-700 dark:text-orange-400 border-orange-500/20',
    other: 'bg-gray-500/10 text-gray-700 dark:text-gray-400 border-gray-500/20',
  };

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-semibold">Team</h1>
          <p className="text-muted-foreground mt-1">Manage team members and project assignments</p>
        </div>
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogTrigger asChild>
            <Button data-testid="button-create-member">
              <Plus className="h-4 w-4 mr-2" />
              Add Team Member
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-xl">
            <form onSubmit={handleCreateMember}>
              <DialogHeader>
                <DialogTitle>Add Team Member</DialogTitle>
                <DialogDescription>Add a new team member to your organization</DialogDescription>
              </DialogHeader>
              <div className="grid gap-4 py-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="name">Full Name *</Label>
                    <Input id="name" name="name" required data-testid="input-member-name" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="email">Email *</Label>
                    <Input id="email" name="email" type="email" required data-testid="input-member-email" />
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="role">Role *</Label>
                    <Select name="role" defaultValue="developer" required>
                      <SelectTrigger id="role" data-testid="select-member-role">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="developer">Developer</SelectItem>
                        <SelectItem value="designer">Designer</SelectItem>
                        <SelectItem value="project_manager">Project Manager</SelectItem>
                        <SelectItem value="marketer">Marketer</SelectItem>
                        <SelectItem value="qa_tester">QA Tester</SelectItem>
                        <SelectItem value="other">Other</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="hourlyRate">Hourly Rate ($)</Label>
                    <Input
                      id="hourlyRate"
                      name="hourlyRate"
                      type="number"
                      min="0"
                      step="0.01"
                      defaultValue="100"
                      data-testid="input-member-rate"
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="phone">Phone</Label>
                  <Input id="phone" name="phone" type="tel" data-testid="input-member-phone" />
                </div>
              </div>
              <DialogFooter>
                <Button type="submit" data-testid="button-save-member">Add Member</Button>
              </DialogFooter>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      <div className="flex items-center gap-4">
        <div className="flex-1">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search team members..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-9"
              data-testid="input-search-members"
            />
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-4">
          <h2 className="text-xl font-semibold">Team Members ({filteredMembers.length})</h2>
          <div className="grid grid-cols-1 gap-4">
            {filteredMembers.map((member) => {
              const earnings = getMemberTotalEarnings(member.id);
              const assignments = getMemberAssignments(member.id);
              
              return (
                <Card key={member.id} className="hover-elevate" data-testid={`card-member-${member.id}`}>
                  <CardHeader className="pb-3">
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex items-center gap-3">
                        <Avatar className="h-12 w-12">
                          <AvatarFallback>
                            {member.name.split(' ').map(n => n[0]).join('')}
                          </AvatarFallback>
                        </Avatar>
                        <div>
                          <CardTitle className="text-lg">{member.name}</CardTitle>
                          <Badge variant="outline" className={roleColors[member.role]}>
                            {member.role.replace('_', ' ')}
                          </Badge>
                        </div>
                      </div>
                      <Button
                        size="sm"
                        onClick={() => {
                          setSelectedMember(member);
                          setAssignDialogOpen(true);
                        }}
                        data-testid={`button-assign-${member.id}`}
                      >
                        Assign to Project
                      </Button>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <div className="flex items-center gap-6 text-sm">
                      <div className="flex items-center gap-2">
                        <Mail className="h-4 w-4 text-muted-foreground" />
                        <span>{member.email}</span>
                      </div>
                      {member.phone && (
                        <div className="flex items-center gap-2">
                          <Phone className="h-4 w-4 text-muted-foreground" />
                          <span>{member.phone}</span>
                        </div>
                      )}
                    </div>
                    <div className="grid grid-cols-3 gap-4 pt-2 border-t">
                      <div>
                        <div className="text-xs text-muted-foreground">Hourly Rate</div>
                        <div className="text-lg font-semibold tabular-nums">
                          ${member.hourlyRate || 0}/hr
                        </div>
                      </div>
                      <div>
                        <div className="text-xs text-muted-foreground">Total Earnings</div>
                        <div className="text-lg font-semibold tabular-nums text-green-600 dark:text-green-400">
                          ${earnings.toLocaleString()}
                        </div>
                      </div>
                      <div>
                        <div className="text-xs text-muted-foreground">Projects</div>
                        <div className="text-lg font-semibold">{assignments.length}</div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>

        <div className="space-y-4">
          <h2 className="text-xl font-semibold flex items-center gap-2">
            <Award className="h-5 w-5 text-yellow-500" />
            Top Earners
          </h2>
          <Card>
            <CardContent className="p-0">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Rank</TableHead>
                    <TableHead>Member</TableHead>
                    <TableHead className="text-right">Earnings</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {topEarners.map((member, index) => (
                    <TableRow key={member.id} data-testid={`row-earner-${member.id}`}>
                      <TableCell className="font-medium">
                        {index === 0 && <span className="text-yellow-500">🥇</span>}
                        {index === 1 && <span className="text-gray-400">🥈</span>}
                        {index === 2 && <span className="text-orange-600">🥉</span>}
                        {index > 2 && `#${index + 1}`}
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <Avatar className="h-6 w-6">
                            <AvatarFallback className="text-xs">
                              {member.name.split(' ').map(n => n[0]).join('')}
                            </AvatarFallback>
                          </Avatar>
                          <div>
                            <div className="font-medium text-sm">{member.name}</div>
                            <div className="text-xs text-muted-foreground">
                              {member.projectCount} {member.projectCount === 1 ? 'project' : 'projects'}
                            </div>
                          </div>
                        </div>
                      </TableCell>
                      <TableCell className="text-right font-mono font-semibold text-green-600 dark:text-green-400">
                        ${member.totalEarnings.toLocaleString()}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </div>
      </div>

      {filteredMembers.length === 0 && (
        <Card className="p-12 text-center">
          <p className="text-muted-foreground">No team members found</p>
        </Card>
      )}

      <Dialog open={assignDialogOpen} onOpenChange={(open) => {
        setAssignDialogOpen(open);
        if (!open) setSelectedMember(null);
      }}>
        <DialogContent>
          <form onSubmit={handleAssignToProject}>
            <DialogHeader>
              <DialogTitle>Assign to Project</DialogTitle>
              <DialogDescription>
                Assigning: {selectedMember?.name}
              </DialogDescription>
            </DialogHeader>
            <div className="grid gap-4 py-4">
              <div className="space-y-2">
                <Label htmlFor="projectId">Project *</Label>
                <Select name="projectId" required>
                  <SelectTrigger id="projectId" data-testid="select-assign-project">
                    <SelectValue placeholder="Select a project" />
                  </SelectTrigger>
                  <SelectContent>
                    {projects.filter(p => p.status !== 'completed' && p.status !== 'cancelled').map(project => (
                      <SelectItem key={project.id} value={project.id}>
                        {project.projectNumber} - {project.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="role">Role on Project *</Label>
                <Input
                  id="role"
                  name="role"
                  required
                  placeholder="e.g., Lead Developer, UI Designer"
                  data-testid="input-assign-role"
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="allocatedHours">Allocated Hours</Label>
                  <Input
                    id="allocatedHours"
                    name="allocatedHours"
                    type="number"
                    min="0"
                    step="0.5"
                    defaultValue="160"
                    data-testid="input-assign-hours"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="hourlyRate">Hourly Rate ($) *</Label>
                  <Input
                    id="hourlyRate"
                    name="hourlyRate"
                    type="number"
                    min="0"
                    step="0.01"
                    defaultValue={selectedMember?.hourlyRate || 100}
                    required
                    data-testid="input-assign-rate"
                  />
                </div>
              </div>
            </div>
            <DialogFooter>
              <Button type="button" variant="outline" onClick={() => setAssignDialogOpen(false)}>
                Cancel
              </Button>
              <Button type="submit" data-testid="button-confirm-assign">
                Assign Member
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
}
