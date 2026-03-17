'use client';

import { use } from 'react';
import Link from 'next/link';
import { ArrowLeft, Activity, Heart, Moon, Utensils, Brain, AlertTriangle } from 'lucide-react';
import { RadarChart, Radar, PolarGrid, PolarAngleAxis, ResponsiveContainer, Tooltip } from 'recharts';
import { Button } from '@/components/ui/button';
import { demoEmployees } from '@/lib/demo-data';
import { cn } from '@/lib/utils';

const riskConfig = {
  high: { label: 'High Risk', color: 'bg-red-100 text-red-700 border-red-200', barColor: 'bg-red-500' },
  medium: { label: 'Medium Risk', color: 'bg-amber-100 text-amber-700 border-amber-200', barColor: 'bg-amber-500' },
  low: { label: 'Low Risk', color: 'bg-green-100 text-green-700 border-green-200', barColor: 'bg-green-500' },
} as const;

const activityConfig: Record<string, { label: string; color: string }> = {
  sedentary: { label: 'Sedentary', color: 'text-red-600' },
  light: { label: 'Light Activity', color: 'text-amber-600' },
  moderate: { label: 'Moderate', color: 'text-blue-600' },
  active: { label: 'Active', color: 'text-green-600' },
  'very active': { label: 'Very Active', color: 'text-emerald-600' },
};

const recommendations: Record<string, string[]> = {
  high: [
    'Schedule immediate occupational health consultation',
    'Enrol in a structured nutrition and weight management programme',
    'Begin a medically supervised cardiovascular exercise plan',
    'Implement regular blood pressure and glucose monitoring',
    'Connect with mental health and stress management resources',
  ],
  medium: [
    'Book a wellness check-in with your occupational health nurse',
    'Increase daily step count to at least 8,000 steps',
    'Review and improve sleep hygiene with our sleep guide',
    'Attend the next workplace nutrition workshop',
    'Consider signing up to the THIER mindfulness programme',
  ],
  low: [
    'Maintain your excellent activity levels — you\'re an example to your team!',
    'Continue logging your health data weekly',
    'Consider the advanced wellness training module',
    'Share your wellness journey to inspire colleagues',
  ],
};

export default function EmployeeDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const emp = demoEmployees.find((e) => e.id === id);

  if (!emp) {
    return (
      <div className="p-6">
        <Link href="/dashboard/employees">
          <Button variant="ghost" size="sm" className="gap-2 mb-4">
            <ArrowLeft className="w-4 h-4" /> Back
          </Button>
        </Link>
        <p className="text-muted-foreground">Employee not found.</p>
      </div>
    );
  }

  const risk = riskConfig[emp.riskLevel];
  const actConf = activityConfig[emp.activityLevel] ?? { label: emp.activityLevel, color: 'text-foreground' };

  const radarData = [
    { subject: 'Activity', value: emp.activityLevel === 'very active' ? 90 : emp.activityLevel === 'active' ? 75 : emp.activityLevel === 'moderate' ? 55 : emp.activityLevel === 'light' ? 35 : 15 },
    { subject: 'Sleep', value: emp.sleepQuality * 10 },
    { subject: 'Diet', value: emp.dietScore },
    { subject: 'Stress', value: 100 - emp.stressLevel * 10 },
    { subject: 'BMI', value: emp.bmi <= 25 ? 90 : emp.bmi <= 28 ? 70 : emp.bmi <= 32 ? 40 : 20 },
  ];

  return (
    <div className="p-6 space-y-6">
      {/* Back + Header */}
      <div>
        <Link href="/dashboard/employees">
          <Button variant="ghost" size="sm" className="gap-2 mb-4 -ml-2">
            <ArrowLeft className="w-4 h-4" /> Back to Employees
          </Button>
        </Link>
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center text-lg font-bold text-primary">
              {emp.name.split(' ').map((n) => n[0]).join('')}
            </div>
            <div>
              <h1 className="text-xl font-bold text-foreground">{emp.name}</h1>
              <p className="text-sm text-muted-foreground">{emp.department} · Age {emp.age} · ID: {emp.id}</p>
            </div>
          </div>
          <span className={cn('inline-flex items-center text-sm font-semibold px-4 py-2 rounded-full border', risk.color)}>
            {risk.label}
          </span>
        </div>
      </div>

      {/* Risk Score Banner */}
      <div className={cn('border rounded-xl p-5', risk.color)}>
        <div className="flex items-center justify-between mb-2">
          <div className="font-semibold text-sm">Overall Risk Score</div>
          <div className="text-2xl font-bold">{emp.riskScore} / 100</div>
        </div>
        <div className="h-3 bg-white/40 rounded-full overflow-hidden">
          <div className={cn('h-3 rounded-full transition-all', risk.barColor)} style={{ width: `${emp.riskScore}%` }} />
        </div>
        <div className="text-xs mt-2 opacity-70">Last screening: {emp.lastScreening}</div>
      </div>

      {/* Metrics Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: 'BMI', value: emp.bmi.toFixed(1), sub: emp.bmi >= 30 ? 'Obese' : emp.bmi >= 25 ? 'Overweight' : 'Normal', icon: Activity, warn: emp.bmi >= 30 },
          { label: 'Activity Level', value: actConf.label, sub: 'Daily movement', icon: Heart, warn: emp.activityLevel === 'sedentary' },
          { label: 'Sleep Quality', value: `${emp.sleepQuality}/10`, sub: emp.sleepQuality >= 7 ? 'Good' : emp.sleepQuality >= 5 ? 'Fair' : 'Poor', icon: Moon, warn: emp.sleepQuality < 5 },
          { label: 'Diet Score', value: `${emp.dietScore}%`, sub: emp.dietScore >= 70 ? 'Good nutrition' : emp.dietScore >= 50 ? 'Moderate' : 'Needs improvement', icon: Utensils, warn: emp.dietScore < 50 },
          { label: 'Stress Level', value: `${emp.stressLevel}/10`, sub: emp.stressLevel >= 8 ? 'Very High' : emp.stressLevel >= 6 ? 'High' : 'Moderate', icon: Brain, warn: emp.stressLevel >= 8 },
        ].map((m) => (
          <div key={m.label} className={cn('border rounded-xl p-4 bg-card', m.warn && 'border-red-200 bg-red-50')}>
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs text-muted-foreground">{m.label}</span>
              <m.icon className={cn('w-4 h-4', m.warn ? 'text-red-500' : 'text-primary')} />
            </div>
            <div className="text-lg font-bold text-foreground">{m.value}</div>
            <div className={cn('text-xs mt-0.5', m.warn ? 'text-red-600' : 'text-muted-foreground')}>{m.sub}</div>
          </div>
        ))}
      </div>

      {/* Radar + Conditions */}
      <div className="grid lg:grid-cols-2 gap-6">
        {/* Radar chart */}
        <div className="bg-card border border-border rounded-xl p-5">
          <h3 className="text-sm font-semibold text-foreground mb-4">Health Profile Radar</h3>
          <ResponsiveContainer width="100%" height={220}>
            <RadarChart data={radarData}>
              <PolarGrid stroke="var(--border)" />
              <PolarAngleAxis dataKey="subject" tick={{ fontSize: 11, fill: 'var(--muted-foreground)' }} />
              <Radar dataKey="value" stroke="var(--primary)" fill="var(--primary)" fillOpacity={0.2} strokeWidth={2} />
              <Tooltip
                contentStyle={{
                  background: 'var(--card)',
                  border: '1px solid var(--border)',
                  borderRadius: '8px',
                  fontSize: 12,
                }}
              />
            </RadarChart>
          </ResponsiveContainer>
        </div>

        {/* Identified Conditions */}
        <div className="bg-card border border-border rounded-xl p-5">
          <h3 className="text-sm font-semibold text-foreground mb-4">Identified Risk Conditions</h3>
          {emp.conditions.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-[160px] text-center">
              <Heart className="w-8 h-8 text-green-500 mb-2" />
              <div className="text-sm font-medium text-foreground">No risk conditions identified</div>
              <div className="text-xs text-muted-foreground mt-1">This employee is in good health</div>
            </div>
          ) : (
            <div className="space-y-3">
              {emp.conditions.map((c) => (
                <div key={c} className="flex items-center gap-3 p-3 bg-red-50 border border-red-100 rounded-lg">
                  <AlertTriangle className="w-4 h-4 text-red-500 flex-shrink-0" />
                  <div>
                    <div className="text-sm font-medium text-foreground">{c}</div>
                    <div className="text-xs text-muted-foreground">Flagged by THIER risk algorithm</div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* AI Recommendations */}
      <div className="bg-primary/5 border border-primary/15 rounded-xl p-5">
        <div className="flex items-center gap-2 mb-4">
          <Brain className="w-5 h-5 text-primary" />
          <h3 className="text-sm font-semibold text-foreground">AI-Powered Recommendations</h3>
          <span className="ml-auto text-xs bg-primary/10 text-primary px-2 py-0.5 rounded-full font-medium">Personalised</span>
        </div>
        <div className="space-y-2.5">
          {recommendations[emp.riskLevel].map((rec, i) => (
            <div key={i} className="flex items-start gap-3">
              <div className="w-5 h-5 rounded-full bg-primary/15 flex items-center justify-center text-xs font-bold text-primary flex-shrink-0 mt-0.5">
                {i + 1}
              </div>
              <p className="text-sm text-foreground leading-relaxed">{rec}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
