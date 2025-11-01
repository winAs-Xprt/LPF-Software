import { MetricCard } from '../MetricCard';
import { DollarSign, TrendingUp, Users, Briefcase } from 'lucide-react';

export default function MetricCardExample() {
  return (
    <div className="p-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
      <MetricCard
        title="Total Revenue"
        value="$237,500"
        icon={DollarSign}
        trend={{ value: 12.5, isPositive: true }}
        subtitle="from last month"
      />
      <MetricCard
        title="Active Projects"
        value={24}
        icon={Briefcase}
        trend={{ value: 8, isPositive: true }}
      />
      <MetricCard
        title="Team Members"
        value={12}
        icon={Users}
      />
      <MetricCard
        title="Profit Margin"
        value="42.8%"
        icon={TrendingUp}
        trend={{ value: 3.2, isPositive: true }}
      />
    </div>
  );
}
