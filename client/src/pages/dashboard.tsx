import { MetricCard } from '@/components/MetricCard';
import { DollarSign, TrendingUp, Briefcase, Users, AlertCircle } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { BarChart, Bar, LineChart, Line, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { localStorageService } from '@/lib/localStorage';
import { useEffect, useState } from 'react';
import type { Project, Lead, Task, FinancialRecord } from '@shared/schema';

export default function DashboardPage() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [leads, setLeads] = useState<Lead[]>([]);
  const [tasks, setTasks] = useState<Task[]>([]);
  const [financialRecords, setFinancialRecords] = useState<FinancialRecord[]>([]);

  useEffect(() => {
    setProjects(localStorageService.getProjects());
    setLeads(localStorageService.getLeads());
    setTasks(localStorageService.getTasks());
    setFinancialRecords(localStorageService.getFinancialRecords());
  }, []);

  const totalRevenue = financialRecords
    .filter(r => r.transactionType === 'revenue')
    .reduce((sum, r) => sum + r.amount, 0);

  const totalCosts = financialRecords
    .filter(r => r.transactionType === 'cost' || r.transactionType === 'expense')
    .reduce((sum, r) => sum + r.amount, 0);

  const netProfit = totalRevenue - totalCosts;
  const profitMargin = totalRevenue > 0 ? ((netProfit / totalRevenue) * 100).toFixed(1) : 0;

  const activeProjects = projects.filter(p => p.status === 'active' || p.status === 'in_progress').length;
  const hotLeads = leads.filter(l => l.status === 'hot').length;

  //todo: remove mock functionality - chart data
  const monthlyData = [
    { month: 'Jul', revenue: 45000, costs: 28000 },
    { month: 'Aug', revenue: 52000, costs: 31000 },
    { month: 'Sep', revenue: 63000, costs: 38000 },
    { month: 'Oct', revenue: 78000, costs: 45000 },
  ];

  const projectStatusData = [
    { name: 'Active', value: projects.filter(p => p.status === 'active').length, color: '#3b82f6' },
    { name: 'In Progress', value: projects.filter(p => p.status === 'in_progress').length, color: '#eab308' },
    { name: 'Completed', value: projects.filter(p => p.status === 'completed').length, color: '#22c55e' },
    { name: 'On Hold', value: projects.filter(p => p.status === 'on_hold').length, color: '#f97316' },
  ];

  const leadStatusData = [
    { name: 'New', value: leads.filter(l => l.status === 'new').length },
    { name: 'Hot', value: leads.filter(l => l.status === 'hot').length },
    { name: 'Cold', value: leads.filter(l => l.status === 'cold').length },
    { name: 'Closed', value: leads.filter(l => l.status === 'closed').length },
  ];

  return (
    <div className="p-6 space-y-6">
      <div>
        <h1 className="text-3xl font-semibold">Dashboard</h1>
        <p className="text-muted-foreground mt-1">Overview of your business metrics and performance</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <MetricCard
          title="Total Revenue"
          value={`$${totalRevenue.toLocaleString()}`}
          icon={DollarSign}
          trend={{ value: 12.5, isPositive: true }}
          subtitle="vs last month"
        />
        <MetricCard
          title="Net Profit"
          value={`$${netProfit.toLocaleString()}`}
          icon={TrendingUp}
          trend={{ value: 8.2, isPositive: true }}
        />
        <MetricCard
          title="Active Projects"
          value={activeProjects}
          icon={Briefcase}
          subtitle={`${projects.length} total`}
        />
        <MetricCard
          title="Hot Leads"
          value={hotLeads}
          icon={AlertCircle}
          subtitle={`${leads.length} total leads`}
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Revenue vs Costs</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={monthlyData}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                <XAxis dataKey="month" stroke="hsl(var(--muted-foreground))" />
                <YAxis stroke="hsl(var(--muted-foreground))" />
                <Tooltip
                  contentStyle={{
                    backgroundColor: 'hsl(var(--popover))',
                    border: '1px solid hsl(var(--border))',
                    borderRadius: '6px',
                  }}
                />
                <Legend />
                <Line type="monotone" dataKey="revenue" stroke="hsl(var(--chart-1))" strokeWidth={2} name="Revenue" />
                <Line type="monotone" dataKey="costs" stroke="hsl(var(--chart-5))" strokeWidth={2} name="Costs" />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Project Status Distribution</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={projectStatusData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={100}
                  paddingAngle={2}
                  dataKey="value"
                  label
                >
                  {projectStatusData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip
                  contentStyle={{
                    backgroundColor: 'hsl(var(--popover))',
                    border: '1px solid hsl(var(--border))',
                    borderRadius: '6px',
                  }}
                />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Lead Status Overview</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={leadStatusData}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                <XAxis dataKey="name" stroke="hsl(var(--muted-foreground))" />
                <YAxis stroke="hsl(var(--muted-foreground))" />
                <Tooltip
                  contentStyle={{
                    backgroundColor: 'hsl(var(--popover))',
                    border: '1px solid hsl(var(--border))',
                    borderRadius: '6px',
                  }}
                />
                <Bar dataKey="value" fill="hsl(var(--chart-1))" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
