'use client';

import { useState } from 'react';
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  LineChart, Line, AreaChart, Area
} from 'recharts';
import { Download, Filter } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { departmentData, monthlyRiskData, weeklyRiskData, conditionData } from '@/lib/demo-data';
import { cn } from '@/lib/utils';

export default function ReportsPage() {
  const [period, setPeriod] = useState<'week' | 'month'>('month');
  const chartData = period === 'month' ? monthlyRiskData : weeklyRiskData;
  const periodKey = period === 'month' ? 'month' : 'week';

  const savingsData = monthlyRiskData.map((d, i) => ({
    ...d,
    savings: 12000 + i * 800,
    absenteeism: 24 - i * 1.5,
  }));

  return (
    <div className="p-6 space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-xl font-bold text-foreground">Reports</h1>
          <p className="text-sm text-muted-foreground mt-0.5">Workforce health analytics and trends</p>
        </div>
        <div className="flex items-center gap-2">
          <div className="flex items-center gap-1 bg-muted rounded-lg p-1">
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
          <Button variant="outline" size="sm" className="gap-2">
            <Download className="w-3.5 h-3.5" />
            Export
          </Button>
        </div>
      </div>

      {/* Summary cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: 'Employees Screened', value: '300', sub: '100% coverage' },
          { label: 'Avg Risk Score', value: '44.2', sub: 'Improved -3.1 pts' },
          { label: 'Projected Savings', value: '£89K', sub: 'Annualised' },
          { label: 'Absenteeism Rate', value: '3.2%', sub: 'Industry avg: 5.1%' },
        ].map((s) => (
          <div key={s.label} className="bg-card border border-border rounded-xl p-4">
            <div className="text-xs text-muted-foreground mb-1">{s.label}</div>
            <div className="text-2xl font-bold text-foreground">{s.value}</div>
            <div className="text-xs text-primary mt-0.5">{s.sub}</div>
          </div>
        ))}
      </div>

      {/* Risk Trend + Area */}
      <div className="grid lg:grid-cols-2 gap-6">
        <div className="bg-card border border-border rounded-xl p-5">
          <h3 className="text-sm font-semibold text-foreground mb-1">Risk Distribution Over Time</h3>
          <p className="text-xs text-muted-foreground mb-4">Stacked view by {period}</p>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={chartData} barCategoryGap="35%">
              <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" vertical={false} />
              <XAxis dataKey={periodKey} tick={{ fontSize: 11, fill: 'var(--muted-foreground)' }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 11, fill: 'var(--muted-foreground)' }} axisLine={false} tickLine={false} />
              <Tooltip contentStyle={{ background: 'var(--card)', border: '1px solid var(--border)', borderRadius: '8px', fontSize: 12 }} />
              <Bar dataKey="low" stackId="a" fill="#22c55e" />
              <Bar dataKey="medium" stackId="a" fill="#f59e0b" />
              <Bar dataKey="high" stackId="a" fill="#ef4444" radius={[3, 3, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="bg-card border border-border rounded-xl p-5">
          <h3 className="text-sm font-semibold text-foreground mb-1">Projected Cost Savings</h3>
          <p className="text-xs text-muted-foreground mb-4">Estimated healthcare savings (£)</p>
          <ResponsiveContainer width="100%" height={200}>
            <AreaChart data={savingsData}>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" vertical={false} />
              <XAxis dataKey="month" tick={{ fontSize: 11, fill: 'var(--muted-foreground)' }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 11, fill: 'var(--muted-foreground)' }} axisLine={false} tickLine={false} />
              <Tooltip contentStyle={{ background: 'var(--card)', border: '1px solid var(--border)', borderRadius: '8px', fontSize: 12 }} formatter={(v) => [`£${Number(v).toLocaleString()}`, 'Savings']} />
              <defs>
                <linearGradient id="savingsGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="var(--primary)" stopOpacity={0.2} />
                  <stop offset="95%" stopColor="var(--primary)" stopOpacity={0} />
                </linearGradient>
              </defs>
              <Area type="monotone" dataKey="savings" stroke="var(--primary)" strokeWidth={2} fill="url(#savingsGrad)" />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Department Risk Table */}
      <div className="bg-card border border-border rounded-xl overflow-hidden">
        <div className="p-5 border-b border-border">
          <h3 className="text-sm font-semibold text-foreground">Department Risk Breakdown</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border bg-muted/40">
                <th className="text-left py-3 px-5 text-xs font-semibold text-muted-foreground uppercase tracking-wider">Department</th>
                <th className="text-left py-3 px-4 text-xs font-semibold text-muted-foreground uppercase tracking-wider">Total</th>
                <th className="text-left py-3 px-4 text-xs font-semibold text-muted-foreground uppercase tracking-wider">High Risk</th>
                <th className="text-left py-3 px-4 text-xs font-semibold text-muted-foreground uppercase tracking-wider">Medium Risk</th>
                <th className="text-left py-3 px-4 text-xs font-semibold text-muted-foreground uppercase tracking-wider">Low Risk</th>
                <th className="text-left py-3 px-4 text-xs font-semibold text-muted-foreground uppercase tracking-wider">Risk Rate</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {departmentData.map((dept) => {
                const riskRate = ((dept.highRisk / dept.employees) * 100).toFixed(1);
                return (
                  <tr key={dept.name} className="hover:bg-muted/30 transition-colors">
                    <td className="py-3 px-5 font-medium text-foreground text-xs">{dept.name}</td>
                    <td className="py-3 px-4 text-xs text-muted-foreground">{dept.employees}</td>
                    <td className="py-3 px-4">
                      <span className="text-xs font-semibold text-red-600">{dept.highRisk}</span>
                    </td>
                    <td className="py-3 px-4">
                      <span className="text-xs font-semibold text-amber-600">{dept.mediumRisk}</span>
                    </td>
                    <td className="py-3 px-4">
                      <span className="text-xs font-semibold text-green-600">{dept.lowRisk}</span>
                    </td>
                    <td className="py-3 px-4">
                      <div className="flex items-center gap-2">
                        <div className="w-16 bg-muted rounded-full h-1.5">
                          <div className="h-1.5 rounded-full bg-red-500" style={{ width: `${riskRate}%` }} />
                        </div>
                        <span className="text-xs text-foreground font-medium">{riskRate}%</span>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Conditions breakdown */}
      <div className="bg-card border border-border rounded-xl p-5">
        <h3 className="text-sm font-semibold text-foreground mb-4">Condition Prevalence</h3>
        <div className="space-y-3">
          {conditionData.map((c) => (
            <div key={c.condition} className="flex items-center gap-4">
              <div className="w-44 text-xs text-foreground font-medium truncate">{c.condition}</div>
              <div className="flex-1 h-2.5 bg-muted rounded-full overflow-hidden">
                <div className="h-2.5 rounded-full bg-primary" style={{ width: `${c.percentage}%` }} />
              </div>
              <div className="text-xs font-semibold text-foreground w-12 text-right">{c.count} emp</div>
              <div className="text-xs text-muted-foreground w-10 text-right">{c.percentage}%</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
