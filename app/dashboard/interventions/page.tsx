'use client';

import { useState } from 'react';
import Link from 'next/link';
import { CheckCircle2, Clock, Users, Dumbbell, Salad, Brain, Moon, Heart, ChevronRight, Plus } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { demoEmployees } from '@/lib/demo-data';
import { cn } from '@/lib/utils';

const programmes = [
  {
    id: 'P001',
    name: 'Cardiovascular Wellness Programme',
    description: 'A 12-week structured programme combining guided cardio exercise, dietary guidance, and stress management techniques targeting cardiovascular risk factors.',
    icon: Heart,
    color: 'text-red-600',
    bg: 'bg-red-50 border-red-200',
    iconBg: 'bg-red-100',
    enrolled: 12,
    capacity: 20,
    status: 'active',
    startDate: '3 Feb 2026',
    endDate: '27 Apr 2026',
    targetRisk: 'Cardiovascular Risk',
  },
  {
    id: 'P002',
    name: 'Obesity & Weight Management',
    description: 'Personalised nutrition plans, weekly weigh-ins, group support sessions, and access to a registered dietitian. Designed for employees with BMI ≥ 28.',
    icon: Salad,
    color: 'text-amber-600',
    bg: 'bg-amber-50 border-amber-200',
    iconBg: 'bg-amber-100',
    enrolled: 18,
    capacity: 25,
    status: 'active',
    startDate: '10 Jan 2026',
    endDate: '10 Jul 2026',
    targetRisk: 'Obesity Risk',
  },
  {
    id: 'P003',
    name: 'Mindfulness & Stress Reduction',
    description: 'A 6-week programme using evidence-based mindfulness practices, breathing techniques, and cognitive behavioural therapy (CBT) modules to reduce workplace stress.',
    icon: Brain,
    color: 'text-purple-600',
    bg: 'bg-purple-50 border-purple-200',
    iconBg: 'bg-purple-100',
    enrolled: 9,
    capacity: 30,
    status: 'active',
    startDate: '17 Feb 2026',
    endDate: '31 Mar 2026',
    targetRisk: 'Mental Health Risk',
  },
  {
    id: 'P004',
    name: 'Sleep Improvement Programme',
    description: 'Evidence-based sleep hygiene workshop series combined with wearable sleep tracking, personalised sleep plans, and access to a sleep specialist.',
    icon: Moon,
    color: 'text-blue-600',
    bg: 'bg-blue-50 border-blue-200',
    iconBg: 'bg-blue-100',
    enrolled: 0,
    capacity: 20,
    status: 'upcoming',
    startDate: '1 Apr 2026',
    endDate: '31 May 2026',
    targetRisk: '',
  },
  {
    id: 'P005',
    name: 'Active Workforce Initiative',
    description: 'Lunchtime walking groups, standing desk vouchers, subsidised gym memberships, and step count challenges with team leaderboards.',
    icon: Dumbbell,
    color: 'text-green-600',
    bg: 'bg-green-50 border-green-200',
    iconBg: 'bg-green-100',
    enrolled: 42,
    capacity: 100,
    status: 'active',
    startDate: '1 Jan 2026',
    endDate: '31 Dec 2026',
    targetRisk: '',
  },
];

const recentActions = [
  { employee: 'James Anderson', action: 'Enrolled in Cardiovascular Wellness Programme', time: '2 hours ago', icon: Heart, color: 'text-red-500' },
  { employee: 'Robert Johnson', action: 'Completed Week 4 check-in for Weight Management', time: '5 hours ago', icon: CheckCircle2, color: 'text-green-500' },
  { employee: 'David Martinez', action: 'Started Mindfulness & Stress Reduction Programme', time: 'Yesterday', icon: Brain, color: 'text-purple-500' },
  { employee: 'Michael Brown', action: 'Enrolled in Active Workforce Initiative', time: 'Yesterday', icon: Dumbbell, color: 'text-green-500' },
  { employee: 'Thomas Wilson', action: 'Scheduled occupational health consultation', time: '2 days ago', icon: Clock, color: 'text-blue-500' },
];

export default function InterventionsPage() {
  const [statusFilter, setStatusFilter] = useState<'all' | 'active' | 'upcoming'>('all');

  const highRiskEmployees = demoEmployees.filter((e) => e.riskLevel === 'high');
  const unintervenedCount = highRiskEmployees.length;

  const filtered = programmes.filter((p) =>
    statusFilter === 'all' || p.status === statusFilter
  );

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-xl font-bold text-foreground">Interventions</h1>
          <p className="text-sm text-muted-foreground mt-0.5">Manage wellness programmes and employee enrolments</p>
        </div>
        <Button size="sm" className="gap-2">
          <Plus className="w-4 h-4" />
          New Programme
        </Button>
      </div>

      {/* Summary bar */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: 'Active Programmes', value: programmes.filter((p) => p.status === 'active').length, color: 'text-primary' },
          { label: 'Total Enrolled', value: programmes.reduce((a, p) => a + p.enrolled, 0), color: 'text-green-600' },
          { label: 'High Risk Unattended', value: unintervenedCount, color: 'text-red-600' },
          { label: 'Upcoming', value: programmes.filter((p) => p.status === 'upcoming').length, color: 'text-amber-600' },
        ].map((s) => (
          <div key={s.label} className="bg-card border border-border rounded-xl p-4">
            <div className="text-xs text-muted-foreground mb-1">{s.label}</div>
            <div className={cn('text-2xl font-bold', s.color)}>{s.value}</div>
          </div>
        ))}
      </div>

      {/* Requires Attention */}
      <div className="bg-card border border-border rounded-xl overflow-hidden">
        <div className="flex items-center justify-between px-5 py-4 border-b border-border">
          <div>
            <h3 className="text-sm font-semibold text-foreground">Requires Immediate Attention</h3>
            <p className="text-xs text-muted-foreground mt-0.5">High-risk employees not yet enrolled in a programme</p>
          </div>
          <Link href="/dashboard/employees?risk=high">
            <Button variant="ghost" size="sm" className="text-xs gap-1">
              View all <ChevronRight className="w-3 h-3" />
            </Button>
          </Link>
        </div>
        <div className="divide-y divide-border">
          {highRiskEmployees.map((emp) => (
            <div key={emp.id} className="flex items-center gap-4 px-5 py-3">
              <div className="w-8 h-8 rounded-full bg-red-100 flex items-center justify-center text-xs font-bold text-red-600 flex-shrink-0">
                {emp.name.split(' ').map((n) => n[0]).join('')}
              </div>
              <div className="flex-1 min-w-0">
                <div className="text-sm font-medium text-foreground">{emp.name}</div>
                <div className="text-xs text-muted-foreground">{emp.department} · Risk score: {emp.riskScore}</div>
              </div>
              <div className="flex flex-wrap gap-1 max-w-[200px]">
                {emp.conditions.slice(0, 2).map((c) => (
                  <span key={c} className="text-xs bg-red-50 border border-red-100 text-red-700 px-2 py-0.5 rounded">{c}</span>
                ))}
              </div>
              <Link href={`/dashboard/employees/${emp.id}`}>
                <Button variant="outline" size="sm" className="text-xs h-7 flex-shrink-0">
                  View Profile
                </Button>
              </Link>
            </div>
          ))}
        </div>
      </div>

      {/* Programmes */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-base font-semibold text-foreground">Wellness Programmes</h2>
          <div className="flex items-center gap-1 bg-muted rounded-lg p-1">
            {(['all', 'active', 'upcoming'] as const).map((s) => (
              <button
                key={s}
                onClick={() => setStatusFilter(s)}
                className={cn(
                  'px-3 py-1.5 text-xs font-medium rounded-md capitalize transition-colors',
                  statusFilter === s ? 'bg-card text-foreground shadow-sm' : 'text-muted-foreground hover:text-foreground'
                )}
              >
                {s === 'all' ? 'All' : s.charAt(0).toUpperCase() + s.slice(1)}
              </button>
            ))}
          </div>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filtered.map((prog) => {
            const fillPct = Math.round((prog.enrolled / prog.capacity) * 100);
            return (
              <div key={prog.id} className={cn('border rounded-xl p-5 space-y-4', prog.bg)}>
                <div className="flex items-start justify-between gap-3">
                  <div className={cn('w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0', prog.iconBg)}>
                    <prog.icon className={cn('w-5 h-5', prog.color)} />
                  </div>
                  <span className={cn(
                    'text-xs font-semibold px-2.5 py-1 rounded-full',
                    prog.status === 'active' ? 'bg-green-100 text-green-700' : 'bg-amber-100 text-amber-700'
                  )}>
                    {prog.status === 'active' ? 'Active' : 'Upcoming'}
                  </span>
                </div>
                <div>
                  <h3 className="text-sm font-semibold text-foreground mb-1">{prog.name}</h3>
                  <p className="text-xs text-muted-foreground leading-relaxed line-clamp-3">{prog.description}</p>
                </div>
                <div>
                  <div className="flex justify-between text-xs mb-1.5">
                    <span className="text-muted-foreground flex items-center gap-1">
                      <Users className="w-3 h-3" /> {prog.enrolled} / {prog.capacity} enrolled
                    </span>
                    <span className="font-medium text-foreground">{fillPct}%</span>
                  </div>
                  <div className="h-1.5 bg-white/60 rounded-full overflow-hidden">
                    <div className={cn('h-1.5 rounded-full bg-current', prog.color)} style={{ width: `${fillPct}%` }} />
                  </div>
                </div>
                <div className="flex items-center justify-between text-xs text-muted-foreground pt-1 border-t border-current/10">
                  <span>{prog.startDate}</span>
                  <span>→</span>
                  <span>{prog.endDate}</span>
                </div>
                <Button size="sm" variant="outline" className="w-full text-xs h-8 border-current/20 bg-white/40 hover:bg-white/60">
                  {prog.status === 'active' ? 'Manage Programme' : 'Set Up Programme'}
                </Button>
              </div>
            );
          })}
        </div>
      </div>

      {/* Recent Activity */}
      <div className="bg-card border border-border rounded-xl overflow-hidden">
        <div className="px-5 py-4 border-b border-border">
          <h3 className="text-sm font-semibold text-foreground">Recent Activity</h3>
        </div>
        <div className="divide-y divide-border">
          {recentActions.map((action, i) => (
            <div key={i} className="flex items-center gap-4 px-5 py-3">
              <div className="w-7 h-7 rounded-full bg-muted flex items-center justify-center flex-shrink-0">
                <action.icon className={cn('w-3.5 h-3.5', action.color)} />
              </div>
              <div className="flex-1 min-w-0">
                <span className="text-xs font-semibold text-foreground">{action.employee} </span>
                <span className="text-xs text-muted-foreground">{action.action}</span>
              </div>
              <span className="text-xs text-muted-foreground flex-shrink-0">{action.time}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
