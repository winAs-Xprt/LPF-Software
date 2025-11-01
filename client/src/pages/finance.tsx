import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { MetricCard } from '@/components/MetricCard';
import { DollarSign, TrendingUp, TrendingDown, Clock } from 'lucide-react';
import { localStorageService } from '@/lib/localStorage';
import type { FinancialRecord, Project } from '@shared/schema';
import { StatusBadge } from '@/components/StatusBadge';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

export default function FinancePage() {
  const [financialRecords, setFinancialRecords] = useState<FinancialRecord[]>([]);
  const [projects, setProjects] = useState<Project[]>([]);

  useEffect(() => {
    setFinancialRecords(localStorageService.getFinancialRecords());
    setProjects(localStorageService.getProjects());
  }, []);

  const getProjectName = (projectId: string) => {
    return projects.find(p => p.id === projectId)?.projectNumber || 'Unknown';
  };

  const totalRevenue = financialRecords
    .filter(r => r.transactionType === 'revenue')
    .reduce((sum, r) => sum + r.amount, 0);

  const totalCosts = financialRecords
    .filter(r => r.transactionType === 'cost' || r.transactionType === 'expense')
    .reduce((sum, r) => sum + r.amount, 0);

  const netProfit = totalRevenue - totalCosts;

  const pendingPayments = financialRecords
    .filter(r => r.paymentStatus === 'pending')
    .reduce((sum, r) => sum + r.amount, 0);

  const transactionTypeColors: Record<FinancialRecord['transactionType'], string> = {
    revenue: 'bg-green-500/10 text-green-700 dark:text-green-400 border-green-500/20',
    cost: 'bg-red-500/10 text-red-700 dark:text-red-400 border-red-500/20',
    expense: 'bg-orange-500/10 text-orange-700 dark:text-orange-400 border-orange-500/20',
    refund: 'bg-blue-500/10 text-blue-700 dark:text-blue-400 border-blue-500/20',
  };

  const categoryData = financialRecords
    .filter(r => r.transactionType === 'cost' || r.transactionType === 'expense')
    .reduce((acc, record) => {
      const existing = acc.find(item => item.name === record.category);
      if (existing) {
        existing.value += record.amount;
      } else {
        acc.push({ name: record.category, value: record.amount });
      }
      return acc;
    }, [] as { name: string; value: number }[]);

  const colors = ['#3b82f6', '#22c55e', '#a855f7', '#f97316', '#eab308'];

  return (
    <div className="p-6 space-y-6">
      <div>
        <h1 className="text-3xl font-semibold">Finance</h1>
        <p className="text-muted-foreground mt-1">Financial overview and transaction management</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <MetricCard
          title="Total Revenue"
          value={`$${totalRevenue.toLocaleString()}`}
          icon={DollarSign}
          trend={{ value: 12.5, isPositive: true }}
        />
        <MetricCard
          title="Total Costs"
          value={`$${totalCosts.toLocaleString()}`}
          icon={TrendingDown}
        />
        <MetricCard
          title="Net Profit"
          value={`$${netProfit.toLocaleString()}`}
          icon={TrendingUp}
          trend={{ value: 8.3, isPositive: true }}
        />
        <MetricCard
          title="Pending Payments"
          value={`$${pendingPayments.toLocaleString()}`}
          icon={Clock}
          subtitle="awaiting payment"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Cost Breakdown by Category</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={categoryData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={100}
                  paddingAngle={2}
                  dataKey="value"
                  label={(entry) => `${entry.name}: $${entry.value.toLocaleString()}`}
                >
                  {categoryData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={colors[index % colors.length]} />
                  ))}
                </Pie>
                <Tooltip
                  contentStyle={{
                    backgroundColor: 'hsl(var(--popover))',
                    border: '1px solid hsl(var(--border))',
                    borderRadius: '6px',
                  }}
                />
              </PieChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Revenue vs Costs Summary</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={[
                { name: 'Revenue', value: totalRevenue, fill: 'hsl(var(--chart-2))' },
                { name: 'Costs', value: totalCosts, fill: 'hsl(var(--chart-5))' },
                { name: 'Profit', value: netProfit, fill: 'hsl(var(--chart-1))' },
              ]}>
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
                <Bar dataKey="value" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Recent Transactions</CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Date</TableHead>
                <TableHead>Project</TableHead>
                <TableHead>Type</TableHead>
                <TableHead>Category</TableHead>
                <TableHead>Description</TableHead>
                <TableHead className="text-right">Amount</TableHead>
                <TableHead>Status</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {financialRecords.slice(0, 10).map((record) => (
                <TableRow key={record.id} data-testid={`row-transaction-${record.id}`}>
                  <TableCell className="text-sm">
                    {new Date(record.transactionDate).toLocaleDateString()}
                  </TableCell>
                  <TableCell className="text-sm font-mono">
                    {getProjectName(record.projectId)}
                  </TableCell>
                  <TableCell>
                    <Badge variant="outline" className={transactionTypeColors[record.transactionType]}>
                      {record.transactionType}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-sm capitalize">
                    {record.category.replace('_', ' ')}
                  </TableCell>
                  <TableCell className="text-sm max-w-xs truncate">
                    {record.description}
                  </TableCell>
                  <TableCell className="text-right font-mono font-medium">
                    <span className={
                      record.transactionType === 'revenue' 
                        ? 'text-green-600 dark:text-green-400'
                        : 'text-red-600 dark:text-red-400'
                    }>
                      {record.transactionType === 'revenue' ? '+' : '-'}
                      ${record.amount.toLocaleString()}
                    </span>
                  </TableCell>
                  <TableCell>
                    <StatusBadge type="payment" status={record.paymentStatus} />
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
