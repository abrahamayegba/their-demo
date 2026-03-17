'use client';

import { useState } from 'react';
import Link from 'next/link';
import {
  BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, Legend
} from 'recharts';
import { Activity, AlertTriangle, ArrowDown, ArrowUp, Heart, Users } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  monthlyRiskData, weeklyRiskData, departmentData, conditionData
} from '@/lib/demo-data';
import { cn } from '@/lib/utils';

const RISK_COLORS = {
  high: '#ef4444',
  medium: '#f59e0b',
  low: '#22c55e',
};

const PIE_COLORS = ['#0f766e', '#0891b2', '#6366f1', '#8b5cf6', '#ec4899'];

export default function DashboardPage() {
  const [period, setPeriod] = useState<'week' | 'month'>('month');

  const chartData = period === 'month' ? monthlyRiskData : weeklyRiskData;
  const periodKey = period === 'month' ? 'month' : 'week';

  return (
    <div className="p-6 space-y-6">
      {/* Page Header + Filter */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-xl font-bold text-foreground">Workforce Health Overview</h1>
          <p className="text-sm text-muted-foreground mt-0.5">TechCorp International · 300 employees monitored</p>
        </div>
        <div className="flex items-center gap-2 bg-muted rounded-lg p-1">
          <button
            onClick={() => setPeriod('week')}
            className={cn(
              'px-4 py-1.5 text-sm font-medium rounded-md transition-colors',
              period === 'week' ? 'bg-card text-foreground shadow-sm' : 'text-muted-foreground hover:text-foreground'
            )}
          >
            Weekly
          </button>
          <button
            onClick={() => setPeriod('month')}
            className={cn(
              'px-4 py-1.5 text-sm font-medium rounded-md transition-colors',
              period === 'month' ? 'bg-card text-foreground shadow-sm' : 'text-muted-foreground hover:text-foreground'
            )}
          >
            Monthly
          </button>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          {
            label: 'Total Monitored',
            value: '300',
            change: '+12',
            up: true,
            icon: Users,
            color: 'bg-blue-50 text-blue-600 border-blue-100',
            iconBg: 'bg-blue-100'
          },
          {
            label: 'High Risk',
            value: '38',
            change: '+3',
            up: true,
            icon: AlertTriangle,
            color: 'bg-red-50 text-red-600 border-red-100',
            iconBg: 'bg-red-100'
          },
          {
            label: 'Medium Risk',
            value: '62',
            change: '-5',
            up: false,
            icon: Activity,
            color: 'bg-amber-50 text-amber-600 border-amber-100',
            iconBg: 'bg-amber-100'
          },
          {
            label: 'Low Risk',
            value: '200',
            change: '+8',
            up: true,
            icon: Heart,
            color: 'bg-green-50 text-green-600 border-green-100',
            iconBg: 'bg-green-100'
          },
        ].map((kpi) => (
          <div key={kpi.label} className={cn('border rounded-xl p-4 flex flex-col gap-3', kpi.color)}>
            <div className="flex items-center justify-between">
              <span className="text-xs font-medium opacity-70">{kpi.label}</span>
              <div className={cn('w-7 h-7 rounded-lg flex items-center justify-center', kpi.iconBg)}>
                <kpi.icon className="w-3.5 h-3.5" />
              </div>
            </div>
            <div className="flex items-end justify-between">
              <span className="text-2xl font-bold">{kpi.value}</span>
              <div className="flex items-center gap-1 text-xs font-medium">
                {kpi.up ? <ArrowUp className="w-3 h-3" /> : <ArrowDown className="w-3 h-3" />}
                <span>{kpi.change} this {period === 'month' ? 'month' : 'week'}</span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Charts Row */}
      <div className="grid lg:grid-cols-3 gap-6">
        {/* Risk Trend Bar Chart */}
        <div className="lg:col-span-2 bg-card border border-border rounded-xl p-5">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="text-sm font-semibold text-foreground">Risk Level Trends</h3>
              <p className="text-xs text-muted-foreground mt-0.5">Employee risk distribution over time</p>
            </div>
            <div className="flex items-center gap-3 text-xs">
              <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-sm bg-red-500 inline-block" />High</span>
              <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-sm bg-amber-500 inline-block" />Medium</span>
              <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-sm bg-green-500 inline-block" />Low</span>
            </div>
          </div>
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={chartData} barCategoryGap="30%">
              <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" vertical={false} />
              <XAxis
                dataKey={periodKey}
                tick={{ fontSize: 11, fill: 'var(--muted-foreground)' }}
                axisLine={false}
                tickLine={false}
              />
              <YAxis
                tick={{ fontSize: 11, fill: 'var(--muted-foreground)' }}
                axisLine={false}
                tickLine={false}
              />
              <Tooltip
                contentStyle={{
                  background: 'var(--card)',
                  border: '1px solid var(--border)',
                  borderRadius: '8px',
                  fontSize: 12,
                }}
              />
              <Bar dataKey="high" fill="#ef4444" radius={[3, 3, 0, 0]} />
              <Bar dataKey="medium" fill="#f59e0b" radius={[3, 3, 0, 0]} />
              <Bar dataKey="low" fill="#22c55e" radius={[3, 3, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Condition Pie */}
        <div className="bg-card border border-border rounded-xl p-5">
          <div className="mb-4">
            <h3 className="text-sm font-semibold text-foreground">Risk Conditions</h3>
            <p className="text-xs text-muted-foreground mt-0.5">Most prevalent health risks</p>
          </div>
          <ResponsiveContainer width="100%" height={160}>
            <PieChart>
              <Pie
                data={conditionData}
                dataKey="count"
                nameKey="condition"
                cx="50%"
                cy="50%"
                outerRadius={65}
                innerRadius={40}
              >
                {conditionData.map((_, i) => (
                  <Cell key={i} fill={PIE_COLORS[i % PIE_COLORS.length]} />
                ))}
              </Pie>
              <Tooltip
                contentStyle={{
                  background: 'var(--card)',
                  border: '1px solid var(--border)',
                  borderRadius: '8px',
                  fontSize: 11,
                }}
                formatter={(val, name) => [val, name]}
              />
            </PieChart>
          </ResponsiveContainer>
          <div className="space-y-1.5 mt-2">
            {conditionData.map((c, i) => (
              <div key={c.condition} className="flex items-center justify-between text-xs">
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full inline-block" style={{ background: PIE_COLORS[i] }} />
                  <span className="text-muted-foreground truncate max-w-[130px]">{c.condition}</span>
                </div>
                <span className="font-semibold text-foreground">{c.percentage}%</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Risk Trend Line + Department Breakdown */}
      <div className="grid lg:grid-cols-3 gap-6">
        {/* Line Chart */}
        <div className="lg:col-span-2 bg-card border border-border rounded-xl p-5">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="text-sm font-semibold text-foreground">High Risk Trajectory</h3>
              <p className="text-xs text-muted-foreground mt-0.5">Tracking high-risk employees over time</p>
            </div>
          </div>
          <ResponsiveContainer width="100%" height={200}>
            <LineChart data={monthlyRiskData}>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" vertical={false} />
              <XAxis dataKey="month" tick={{ fontSize: 11, fill: 'var(--muted-foreground)' }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 11, fill: 'var(--muted-foreground)' }} axisLine={false} tickLine={false} />
              <Tooltip
                contentStyle={{
                  background: 'var(--card)',
                  border: '1px solid var(--border)',
                  borderRadius: '8px',
                  fontSize: 12,
                }}
              />
              <Line type="monotone" dataKey="high" stroke="#ef4444" strokeWidth={2} dot={{ r: 4, fill: '#ef4444' }} name="High Risk" />
              <Line type="monotone" dataKey="medium" stroke="#f59e0b" strokeWidth={2} dot={{ r: 4, fill: '#f59e0b' }} name="Medium Risk" strokeDasharray="4 4" />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Department Breakdown */}
        <div className="bg-card border border-border rounded-xl p-5">
          <div className="mb-4">
            <h3 className="text-sm font-semibold text-foreground">By Department</h3>
            <p className="text-xs text-muted-foreground mt-0.5">High risk headcount</p>
          </div>
          <div className="space-y-3">
            {departmentData
              .sort((a, b) => b.highRisk - a.highRisk)
              .map((dept) => (
                <div key={dept.name}>
                  <div className="flex justify-between text-xs mb-1">
                    <span className="font-medium text-foreground">{dept.name}</span>
                    <span className="text-muted-foreground">{dept.highRisk} high / {dept.employees} total</span>
                  </div>
                  <div className="h-2 bg-muted rounded-full overflow-hidden">
                    <div
                      className="h-2 rounded-full bg-red-500"
                      style={{ width: `${(dept.highRisk / dept.employees) * 100}%` }}
                    />
                  </div>
                </div>
              ))}
          </div>
        </div>
      </div>

      {/* AI Alert banner */}
      <div className="bg-primary/5 border border-primary/15 rounded-xl p-4 flex items-start gap-4">
        <div className="w-8 h-8 bg-primary/15 rounded-lg flex items-center justify-center flex-shrink-0 mt-0.5">
          <Activity className="w-4 h-4 text-primary" />
        </div>
        <div className="flex-1">
          <div className="text-sm font-semibold text-foreground">AI Health Insight — March 2026</div>
          <div className="text-sm text-muted-foreground mt-1 leading-relaxed">
            5 employees in the Sales department are showing converging indicators of early-stage cardiovascular risk. BMI, activity levels, and stress scores have all elevated in the past 30 days. Recommend scheduling wellness check-ins and distributing personalised nutrition guidance.
          </div>
        </div>
        <Link href="/dashboard/insights">
          <Button size="sm" variant="outline" className="flex-shrink-0 text-xs whitespace-nowrap">
            View Insights
          </Button>
        </Link>
      </div>
    </div>
  );
}
