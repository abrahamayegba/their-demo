'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Brain, TrendingDown, AlertTriangle, Lightbulb, Users, ArrowRight, ChevronDown, ChevronUp } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { demoEmployees } from '@/lib/demo-data';
import { cn } from '@/lib/utils';

const insights = [
  {
    id: 1,
    type: 'alert',
    title: 'Cardiovascular Risk Cluster Detected — Sales Department',
    body: '5 employees in Sales are showing converging early indicators: elevated BMI (avg 30.8), low activity levels, and high stress scores (avg 8.6/10). This clustering pattern is associated with a 3× higher likelihood of cardiovascular events within 18 months.',
    action: 'Schedule department wellness day',
    priority: 'high',
    employees: ['EMP003', 'EMP009'],
    date: '12 Mar 2026',
  },
  {
    id: 2,
    type: 'trend',
    title: 'Positive Trend: Finance Department Risk Scores Falling',
    body: 'Average risk score in Finance has dropped 12 points over the past 3 months following the rollout of the lunchtime walking initiative. This equates to an estimated £4,200 in projected healthcare savings.',
    action: 'Scale initiative to other departments',
    priority: 'low',
    employees: [],
    date: '10 Mar 2026',
  },
  {
    id: 3,
    type: 'alert',
    title: 'High BMI Cluster in Engineering — 8 Employees Above Threshold',
    body: '8 employees in Engineering have a BMI above 30 (clinically obese). Combined with sedentary activity levels, these individuals face significantly elevated risk for Type 2 Diabetes and liver disease. Early intervention is critical.',
    action: 'Distribute personalised nutrition plans',
    priority: 'high',
    employees: ['EMP001'],
    date: '9 Mar 2026',
  },
  {
    id: 4,
    type: 'recommendation',
    title: 'Sleep Deficiency Affecting 34% of Monitored Employees',
    body: 'Average sleep quality score across all employees is 5.9/10. Poor sleep is a key driver of obesity, mental health decline, and cardiovascular risk. A targeted sleep hygiene programme could reduce overall risk scores by an estimated 8-12 points.',
    action: 'Launch sleep wellness programme',
    priority: 'medium',
    employees: [],
    date: '7 Mar 2026',
  },
  {
    id: 5,
    type: 'recommendation',
    title: 'Ultra-Processed Food Intake Identified as Key Risk Factor',
    body: 'Dietary survey data reveals that 57% of employees rely on ultra-processed foods for 3+ meals per week. This aligns with UK adult patterns and significantly raises obesity and diabetes risk over a 5-year horizon.',
    action: 'Partner with nutritionist for workshops',
    priority: 'medium',
    employees: [],
    date: '5 Mar 2026',
  },
];

const typeConfig = {
  alert: { label: 'Alert', icon: AlertTriangle, color: 'bg-red-50 border-red-200 text-red-700', dot: 'bg-red-500' },
  trend: { label: 'Positive Trend', icon: TrendingDown, color: 'bg-green-50 border-green-200 text-green-700', dot: 'bg-green-500' },
  recommendation: { label: 'Recommendation', icon: Lightbulb, color: 'bg-amber-50 border-amber-200 text-amber-700', dot: 'bg-amber-500' },
} as const;

const priorityColors = {
  high: 'bg-red-100 text-red-700',
  medium: 'bg-amber-100 text-amber-700',
  low: 'bg-green-100 text-green-700',
};

export default function InsightsPage() {
  const [expanded, setExpanded] = useState<number | null>(1);
  const [filter, setFilter] = useState<'all' | 'alert' | 'trend' | 'recommendation'>('all');

  const filtered = insights.filter((i) => filter === 'all' || i.type === filter);

  return (
    <div className="p-6 space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-xl font-bold text-foreground">AI Insights</h1>
          <p className="text-sm text-muted-foreground mt-0.5">Machine learning-generated health intelligence for your organisation</p>
        </div>
        <div className="flex items-center gap-1 bg-muted rounded-lg p-1">
          {(['all', 'alert', 'trend', 'recommendation'] as const).map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={cn(
                'px-3 py-1.5 text-xs font-medium rounded-md capitalize transition-colors',
                filter === f ? 'bg-card text-foreground shadow-sm' : 'text-muted-foreground hover:text-foreground'
              )}
            >
              {f === 'all' ? 'All' : f.charAt(0).toUpperCase() + f.slice(1)}
            </button>
          ))}
        </div>
      </div>

      {/* Stats banner */}
      <div className="grid grid-cols-3 gap-4">
        {[
          { label: 'Active Alerts', value: insights.filter((i) => i.type === 'alert').length, color: 'text-red-600' },
          { label: 'Recommendations', value: insights.filter((i) => i.type === 'recommendation').length, color: 'text-amber-600' },
          { label: 'Positive Trends', value: insights.filter((i) => i.type === 'trend').length, color: 'text-green-600' },
        ].map((s) => (
          <div key={s.label} className="bg-card border border-border rounded-xl p-4 text-center">
            <div className={cn('text-3xl font-bold', s.color)}>{s.value}</div>
            <div className="text-xs text-muted-foreground mt-1">{s.label}</div>
          </div>
        ))}
      </div>

      {/* Insights list */}
      <div className="space-y-3">
        {filtered.map((insight) => {
          const config = typeConfig[insight.type as keyof typeof typeConfig];
          const isOpen = expanded === insight.id;
          const affectedEmps = demoEmployees.filter((e) => insight.employees.includes(e.id));

          return (
            <div key={insight.id} className={cn('border rounded-xl overflow-hidden', config.color)}>
              <button
                className="w-full flex items-start gap-4 p-4 text-left"
                onClick={() => setExpanded(isOpen ? null : insight.id)}
              >
                <div className="flex-shrink-0 mt-0.5">
                  <config.icon className="w-5 h-5" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <div className="flex items-center gap-2 mb-1 flex-wrap">
                        <span className="text-xs font-semibold uppercase tracking-wider opacity-70">{config.label}</span>
                        <span className={cn('text-xs font-semibold px-2 py-0.5 rounded-full bg-white/40', priorityColors[insight.priority as keyof typeof priorityColors])}>
                          {insight.priority.charAt(0).toUpperCase() + insight.priority.slice(1)} Priority
                        </span>
                        <span className="text-xs opacity-60">{insight.date}</span>
                      </div>
                      <h3 className="text-sm font-semibold leading-snug">{insight.title}</h3>
                    </div>
                    {isOpen ? <ChevronUp className="w-4 h-4 flex-shrink-0 mt-0.5" /> : <ChevronDown className="w-4 h-4 flex-shrink-0 mt-0.5" />}
                  </div>
                </div>
              </button>

              {isOpen && (
                <div className="px-4 pb-4 pt-0 border-t border-current/10 bg-white/20">
                  <p className="text-sm leading-relaxed mt-3 mb-4">{insight.body}</p>

                  {affectedEmps.length > 0 && (
                    <div className="mb-4">
                      <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider opacity-70 mb-2">
                        <Users className="w-3.5 h-3.5" />
                        Affected Employees
                      </div>
                      <div className="flex flex-wrap gap-2">
                        {affectedEmps.map((emp) => (
                          <Link key={emp.id} href={`/dashboard/employees/${emp.id}`}>
                            <span className="inline-flex items-center gap-1.5 text-xs font-medium bg-white/50 px-3 py-1.5 rounded-lg border border-current/10 hover:bg-white/70 transition-colors cursor-pointer">
                              {emp.name}
                              <ArrowRight className="w-3 h-3" />
                            </span>
                          </Link>
                        ))}
                      </div>
                    </div>
                  )}

                  <div className="flex items-center gap-3">
                    <Button size="sm" className="text-xs gap-1.5 bg-foreground/10 hover:bg-foreground/20 text-inherit border border-current/20">
                      <Brain className="w-3.5 h-3.5" />
                      {insight.action}
                    </Button>
                    <Button size="sm" variant="ghost" className="text-xs opacity-70 hover:opacity-100">
                      Dismiss
                    </Button>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
