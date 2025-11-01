import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { StatusBadge } from '@/components/StatusBadge';
import { Plus, Search, Mail, Phone, Building2, LayoutGrid, List, ArrowRight, Edit2, Check, X } from 'lucide-react';
import { localStorageService } from '@/lib/localStorage';
import { useToast } from '@/hooks/use-toast';
import type { Lead, Project, FinancialRecord } from '@shared/schema';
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
import { Textarea } from '@/components/ui/textarea';
import { useAuthStore } from '@/stores/authStore';
import { Badge } from '@/components/ui/badge';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';

export default function LeadsPage() {
  const [leads, setLeads] = useState<Lead[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [filterStatus, setFilterStatus] = useState<string>('all');
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [editingLead, setEditingLead] = useState<string | null>(null);
  const [convertingLead, setConvertingLead] = useState<Lead | null>(null);
  const [editValues, setEditValues] = useState<Partial<Lead>>({});
  const { toast } = useToast();
  const { user } = useAuthStore();

  useEffect(() => {
    loadLeads();
  }, []);

  const loadLeads = () => {
    setLeads(localStorageService.getLeads());
  };

  const filteredLeads = leads.filter(lead => {
    const matchesSearch = lead.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      lead.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (lead.companyName?.toLowerCase().includes(searchQuery.toLowerCase()) || false);
    const matchesStatus = filterStatus === 'all' || lead.status === filterStatus;
    return matchesSearch && matchesStatus;
  });

  const handleCreateLead = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    
    const newLead: Lead = {
      id: `lead-${Date.now()}`,
      name: formData.get('name') as string,
      companyName: formData.get('companyName') as string,
      email: formData.get('email') as string,
      phone: formData.get('phone') as string,
      status: formData.get('status') as Lead['status'],
      source: formData.get('source') as Lead['source'],
      notes: formData.get('notes') as string,
      convertedToProject: false,
      createdBy: user?.id || '1',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    const allLeads = localStorageService.getLeads();
    allLeads.push(newLead);
    localStorageService.setLeads(allLeads);
    loadLeads();
    setIsDialogOpen(false);
    
    toast({
      title: 'Lead created',
      description: `${newLead.name} has been added successfully`,
    });
  };

  const startEditing = (lead: Lead) => {
    setEditingLead(lead.id);
    setEditValues(lead);
  };

  const cancelEditing = () => {
    setEditingLead(null);
    setEditValues({});
  };

  const saveEditing = (leadId: string) => {
    const allLeads = localStorageService.getLeads();
    const updatedLeads = allLeads.map(l => 
      l.id === leadId 
        ? { ...l, ...editValues, updatedAt: new Date().toISOString() }
        : l
    );
    localStorageService.setLeads(updatedLeads);
    loadLeads();
    setEditingLead(null);
    setEditValues({});
    toast({
      title: 'Lead updated',
      description: 'Changes saved successfully',
    });
  };

  const updateLeadStatus = (leadId: string, newStatus: Lead['status']) => {
    const allLeads = localStorageService.getLeads();
    const updatedLeads = allLeads.map(l =>
      l.id === leadId
        ? { ...l, status: newStatus, updatedAt: new Date().toISOString() }
        : l
    );
    localStorageService.setLeads(updatedLeads);
    loadLeads();
    toast({
      title: 'Status updated',
      description: `Lead status changed to ${newStatus}`,
    });
  };

  const handleConvertToProject = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!convertingLead) return;

    const formData = new FormData(e.currentTarget);
    const budget = Number(formData.get('budget'));
    const chargedAmount = Number(formData.get('chargedAmount'));
    const category = formData.get('category') as Project['category'];
    const projectName = formData.get('projectName') as string;
    const description = formData.get('description') as string;

    const projectNumber = `PRJ-${new Date().getFullYear()}-${String(localStorageService.getProjects().length + 1).padStart(3, '0')}`;
    
    const newProject: Project = {
      id: `proj-${Date.now()}`,
      projectNumber,
      name: projectName,
      description,
      category,
      status: 'active',
      budget,
      chargedAmount,
      actualCost: 0,
      profit: chargedAmount - 0,
      clientName: convertingLead.companyName || convertingLead.name,
      startDate: new Date().toISOString(),
      createdBy: user?.id || '1',
      assignedTo: [],
      leadId: convertingLead.id,
      totalTasks: 0,
      completedTasks: 0,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    const projects = localStorageService.getProjects();
    projects.push(newProject);
    localStorageService.setProjects(projects);

    const initialRevenue: FinancialRecord = {
      id: `fin-${Date.now()}`,
      projectId: newProject.id,
      transactionType: 'revenue',
      category: 'other',
      amount: chargedAmount,
      description: `Project revenue - ${projectName}`,
      paymentStatus: 'pending',
      transactionDate: new Date().toISOString(),
      createdBy: user?.id || '1',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    const financialRecords = localStorageService.getFinancialRecords();
    financialRecords.push(initialRevenue);
    localStorageService.setFinancialRecords(financialRecords);

    const allLeads = localStorageService.getLeads();
    const updatedLeads = allLeads.map(l =>
      l.id === convertingLead.id
        ? {
            ...l,
            convertedToProject: true,
            projectId: newProject.id,
            status: 'closed' as Lead['status'],
            conversionDate: new Date().toISOString(),
            updatedAt: new Date().toISOString(),
          }
        : l
    );
    localStorageService.setLeads(updatedLeads);
    loadLeads();
    setConvertingLead(null);

    toast({
      title: 'Lead converted',
      description: `${convertingLead.name} has been converted to project ${projectNumber}`,
    });
  };

  const statusCounts = {
    all: leads.length,
    new: leads.filter(l => l.status === 'new').length,
    hot: leads.filter(l => l.status === 'hot').length,
    cold: leads.filter(l => l.status === 'cold').length,
    old: leads.filter(l => l.status === 'old').length,
    closed: leads.filter(l => l.status === 'closed').length,
  };

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-semibold">Leads</h1>
          <p className="text-muted-foreground mt-1">Manage and track your sales leads</p>
        </div>
        <div className="flex items-center gap-2">
          <div className="flex items-center gap-1 border rounded-lg p-1">
            <Button
              variant={viewMode === 'grid' ? 'default' : 'ghost'}
              size="sm"
              onClick={() => setViewMode('grid')}
              data-testid="button-view-grid"
            >
              <LayoutGrid className="h-4 w-4" />
            </Button>
            <Button
              variant={viewMode === 'list' ? 'default' : 'ghost'}
              size="sm"
              onClick={() => setViewMode('list')}
              data-testid="button-view-list"
            >
              <List className="h-4 w-4" />
            </Button>
          </div>
          <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
            <DialogTrigger asChild>
              <Button data-testid="button-create-lead">
                <Plus className="h-4 w-4 mr-2" />
                Add Lead
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-2xl">
              <form onSubmit={handleCreateLead}>
                <DialogHeader>
                  <DialogTitle>Create New Lead</DialogTitle>
                  <DialogDescription>Add a new lead to your pipeline</DialogDescription>
                </DialogHeader>
                <div className="grid gap-4 py-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="name">Name *</Label>
                      <Input id="name" name="name" required data-testid="input-lead-name" />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="companyName">Company</Label>
                      <Input id="companyName" name="companyName" data-testid="input-lead-company" />
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="email">Email *</Label>
                      <Input id="email" name="email" type="email" required data-testid="input-lead-email" />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="phone">Phone</Label>
                      <Input id="phone" name="phone" type="tel" data-testid="input-lead-phone" />
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="status">Status *</Label>
                      <Select name="status" defaultValue="new" required>
                        <SelectTrigger id="status" data-testid="select-lead-status">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="new">New</SelectItem>
                          <SelectItem value="hot">Hot</SelectItem>
                          <SelectItem value="cold">Cold</SelectItem>
                          <SelectItem value="old">Old</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="source">Source *</Label>
                      <Select name="source" defaultValue="website" required>
                        <SelectTrigger id="source" data-testid="select-lead-source">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="website">Website</SelectItem>
                          <SelectItem value="referral">Referral</SelectItem>
                          <SelectItem value="cold_call">Cold Call</SelectItem>
                          <SelectItem value="social_media">Social Media</SelectItem>
                          <SelectItem value="other">Other</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="notes">Notes</Label>
                    <Textarea id="notes" name="notes" rows={3} data-testid="textarea-lead-notes" />
                  </div>
                </div>
                <DialogFooter>
                  <Button type="submit" data-testid="button-save-lead">Create Lead</Button>
                </DialogFooter>
              </form>
            </DialogContent>
          </Dialog>
        </div>
      </div>

      <div className="flex items-center gap-4 flex-wrap">
        <div className="flex-1 min-w-64">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search leads..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-9"
              data-testid="input-search-leads"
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
              {status.charAt(0).toUpperCase() + status.slice(1)} ({count})
            </Button>
          ))}
        </div>
      </div>

      {viewMode === 'grid' ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredLeads.map((lead) => (
            <Card key={lead.id} className="hover-elevate" data-testid={`card-lead-${lead.id}`}>
              <CardHeader className="space-y-0 pb-3">
                <div className="flex items-start justify-between gap-2">
                  <CardTitle className="text-lg">{lead.name}</CardTitle>
                  <div className="flex items-center gap-1">
                    {!lead.convertedToProject && (
                      <Button
                        variant="ghost"
                        size="icon"
                        className="h-7 w-7"
                        onClick={() => setConvertingLead(lead)}
                        data-testid={`button-convert-${lead.id}`}
                      >
                        <ArrowRight className="h-4 w-4" />
                      </Button>
                    )}
                    <Select
                      value={lead.status}
                      onValueChange={(value) => updateLeadStatus(lead.id, value as Lead['status'])}
                    >
                      <SelectTrigger className="h-auto p-0 border-0 w-auto" data-testid={`select-status-${lead.id}`}>
                        <StatusBadge type="lead" status={lead.status} />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="new">New</SelectItem>
                        <SelectItem value="hot">Hot</SelectItem>
                        <SelectItem value="cold">Cold</SelectItem>
                        <SelectItem value="old">Old</SelectItem>
                        <SelectItem value="closed">Closed</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
                {lead.companyName && (
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Building2 className="h-3 w-3" />
                    {lead.companyName}
                  </div>
                )}
              </CardHeader>
              <CardContent className="space-y-2">
                <div className="flex items-center gap-2 text-sm">
                  <Mail className="h-3 w-3 text-muted-foreground" />
                  <span className="truncate">{lead.email}</span>
                </div>
                {lead.phone && (
                  <div className="flex items-center gap-2 text-sm">
                    <Phone className="h-3 w-3 text-muted-foreground" />
                    <span>{lead.phone}</span>
                  </div>
                )}
                {lead.notes && (
                  <p className="text-sm text-muted-foreground line-clamp-2 mt-3">{lead.notes}</p>
                )}
                <div className="text-xs text-muted-foreground mt-3">
                  Source: {lead.source.replace('_', ' ')}
                </div>
                {lead.convertedToProject && (
                  <Badge variant="outline" className="mt-2">
                    Converted to Project
                  </Badge>
                )}
              </CardContent>
            </Card>
          ))}
        </div>
      ) : (
        <Card>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Name</TableHead>
                <TableHead>Company</TableHead>
                <TableHead>Email</TableHead>
                <TableHead>Phone</TableHead>
                <TableHead>Source</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredLeads.map((lead) => (
                <TableRow key={lead.id} data-testid={`row-lead-${lead.id}`}>
                  <TableCell>
                    {editingLead === lead.id ? (
                      <Input
                        value={editValues.name || ''}
                        onChange={(e) => setEditValues({ ...editValues, name: e.target.value })}
                        className="h-8"
                      />
                    ) : (
                      <div className="font-medium">{lead.name}</div>
                    )}
                  </TableCell>
                  <TableCell>
                    {editingLead === lead.id ? (
                      <Input
                        value={editValues.companyName || ''}
                        onChange={(e) => setEditValues({ ...editValues, companyName: e.target.value })}
                        className="h-8"
                      />
                    ) : (
                      lead.companyName || '-'
                    )}
                  </TableCell>
                  <TableCell>
                    {editingLead === lead.id ? (
                      <Input
                        type="email"
                        value={editValues.email || ''}
                        onChange={(e) => setEditValues({ ...editValues, email: e.target.value })}
                        className="h-8"
                      />
                    ) : (
                      lead.email
                    )}
                  </TableCell>
                  <TableCell>
                    {editingLead === lead.id ? (
                      <Input
                        value={editValues.phone || ''}
                        onChange={(e) => setEditValues({ ...editValues, phone: e.target.value })}
                        className="h-8"
                      />
                    ) : (
                      lead.phone || '-'
                    )}
                  </TableCell>
                  <TableCell className="capitalize">{lead.source.replace('_', ' ')}</TableCell>
                  <TableCell>
                    <Select
                      value={lead.status}
                      onValueChange={(value) => updateLeadStatus(lead.id, value as Lead['status'])}
                    >
                      <SelectTrigger className="h-auto p-0 border-0 w-auto">
                        <StatusBadge type="lead" status={lead.status} />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="new">New</SelectItem>
                        <SelectItem value="hot">Hot</SelectItem>
                        <SelectItem value="cold">Cold</SelectItem>
                        <SelectItem value="old">Old</SelectItem>
                        <SelectItem value="closed">Closed</SelectItem>
                      </SelectContent>
                    </Select>
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center gap-1">
                      {editingLead === lead.id ? (
                        <>
                          <Button
                            variant="ghost"
                            size="icon"
                            className="h-8 w-8"
                            onClick={() => saveEditing(lead.id)}
                            data-testid={`button-save-${lead.id}`}
                          >
                            <Check className="h-4 w-4" />
                          </Button>
                          <Button
                            variant="ghost"
                            size="icon"
                            className="h-8 w-8"
                            onClick={cancelEditing}
                            data-testid={`button-cancel-${lead.id}`}
                          >
                            <X className="h-4 w-4" />
                          </Button>
                        </>
                      ) : (
                        <>
                          <Button
                            variant="ghost"
                            size="icon"
                            className="h-8 w-8"
                            onClick={() => startEditing(lead)}
                            data-testid={`button-edit-${lead.id}`}
                          >
                            <Edit2 className="h-4 w-4" />
                          </Button>
                          {!lead.convertedToProject && (
                            <Button
                              variant="ghost"
                              size="icon"
                              className="h-8 w-8"
                              onClick={() => setConvertingLead(lead)}
                              data-testid={`button-convert-${lead.id}`}
                            >
                              <ArrowRight className="h-4 w-4" />
                            </Button>
                          )}
                        </>
                      )}
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </Card>
      )}

      {filteredLeads.length === 0 && (
        <Card className="p-12 text-center">
          <p className="text-muted-foreground">No leads found matching your criteria</p>
        </Card>
      )}

      <Dialog open={!!convertingLead} onOpenChange={(open) => !open && setConvertingLead(null)}>
        <DialogContent className="max-w-2xl">
          <form onSubmit={handleConvertToProject}>
            <DialogHeader>
              <DialogTitle>Convert Lead to Project</DialogTitle>
              <DialogDescription>
                Converting: {convertingLead?.name} ({convertingLead?.companyName})
              </DialogDescription>
            </DialogHeader>
            <div className="grid gap-4 py-4">
              <div className="space-y-2">
                <Label htmlFor="projectName">Project Name *</Label>
                <Input
                  id="projectName"
                  name="projectName"
                  required
                  defaultValue={`${convertingLead?.companyName || convertingLead?.name} Project`}
                  data-testid="input-project-name"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="description">Description</Label>
                <Textarea
                  id="description"
                  name="description"
                  rows={2}
                  defaultValue={convertingLead?.notes}
                  data-testid="textarea-project-description"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="category">Project Category *</Label>
                <Select name="category" defaultValue="other" required>
                  <SelectTrigger id="category" data-testid="select-project-category">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="digital_marketing">Digital Marketing</SelectItem>
                    <SelectItem value="web">Web Development</SelectItem>
                    <SelectItem value="app">App Development</SelectItem>
                    <SelectItem value="logo">Logo & Branding</SelectItem>
                    <SelectItem value="other">Other</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="budget">Budget (Cost Estimate) *</Label>
                  <Input
                    id="budget"
                    name="budget"
                    type="number"
                    min="0"
                    step="0.01"
                    required
                    data-testid="input-budget"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="chargedAmount">Project Amount (Revenue) *</Label>
                  <Input
                    id="chargedAmount"
                    name="chargedAmount"
                    type="number"
                    min="0"
                    step="0.01"
                    required
                    data-testid="input-charged-amount"
                  />
                </div>
              </div>
              <div className="text-sm text-muted-foreground">
                Initial profit will be calculated as: Project Amount - Actual Costs
              </div>
            </div>
            <DialogFooter>
              <Button type="button" variant="outline" onClick={() => setConvertingLead(null)}>
                Cancel
              </Button>
              <Button type="submit" data-testid="button-confirm-convert">
                Convert to Project
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
}
