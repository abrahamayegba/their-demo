'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Search, Filter, ChevronRight, AlertTriangle, Activity, Heart } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { demoEmployees } from '@/lib/demo-data';
import { cn } from '@/lib/utils';

const riskConfig = {
  high: { label: 'High', color: 'bg-red-100 text-red-700 border-red-200', dot: 'bg-red-500', icon: AlertTriangle },
  medium: { label: 'Medium', color: 'bg-amber-100 text-amber-700 border-amber-200', dot: 'bg-amber-500', icon: Activity },
  low: { label: 'Low', color: 'bg-green-100 text-green-700 border-green-200', dot: 'bg-green-500', icon: Heart },
} as const;

export default function EmployeesPage() {
  const [search, setSearch] = useState('');
  const [riskFilter, setRiskFilter] = useState<'all' | 'high' | 'medium' | 'low'>('all');
  const [deptFilter, setDeptFilter] = useState('all');

  const departments = ['all', ...Array.from(new Set(demoEmployees.map((e) => e.department)))];

  const filtered = demoEmployees.filter((emp) => {
    const matchesSearch =
      emp.name.toLowerCase().includes(search.toLowerCase()) ||
      emp.department.toLowerCase().includes(search.toLowerCase());
    const matchesRisk = riskFilter === 'all' || emp.riskLevel === riskFilter;
    const matchesDept = deptFilter === 'all' || emp.department === deptFilter;
    return matchesSearch && matchesRisk && matchesDept;
  });

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-xl font-bold text-foreground">Employees</h1>
        <p className="text-sm text-muted-foreground mt-0.5">
          {filtered.length} of {demoEmployees.length} employees shown
        </p>
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1 max-w-xs">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input
            placeholder="Search employees..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-9 h-9"
          />
        </div>
        <div className="flex items-center gap-2 flex-wrap">
          <div className="flex items-center gap-1 bg-muted rounded-lg p-1">
            {(['all', 'high', 'medium', 'low'] as const).map((r) => (
              <button
                key={r}
                onClick={() => setRiskFilter(r)}
                className={cn(
                  'px-3 py-1 text-xs font-medium rounded-md capitalize transition-colors',
                  riskFilter === r ? 'bg-card text-foreground shadow-sm' : 'text-muted-foreground hover:text-foreground'
                )}
              >
                {r === 'all' ? 'All Risk' : `${r.charAt(0).toUpperCase() + r.slice(1)}`}
              </button>
            ))}
          </div>
          <select
            value={deptFilter}
            onChange={(e) => setDeptFilter(e.target.value)}
            className="h-9 px-3 text-xs bg-card border border-border rounded-lg text-foreground appearance-none pr-8 focus:outline-none focus:ring-1 focus:ring-ring"
          >
            {departments.map((d) => (
              <option key={d} value={d}>{d === 'all' ? 'All Departments' : d}</option>
            ))}
          </select>
        </div>
      </div>

      {/* Employee Table */}
      <div className="bg-card border border-border rounded-xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border bg-muted/40">
                <th className="text-left py-3 px-4 text-xs font-semibold text-muted-foreground uppercase tracking-wider">Employee</th>
                <th className="text-left py-3 px-4 text-xs font-semibold text-muted-foreground uppercase tracking-wider">Department</th>
                <th className="text-left py-3 px-4 text-xs font-semibold text-muted-foreground uppercase tracking-wider">Risk Level</th>
                <th className="text-left py-3 px-4 text-xs font-semibold text-muted-foreground uppercase tracking-wider">Risk Score</th>
                <th className="text-left py-3 px-4 text-xs font-semibold text-muted-foreground uppercase tracking-wider hidden md:table-cell">Conditions</th>
                <th className="text-left py-3 px-4 text-xs font-semibold text-muted-foreground uppercase tracking-wider hidden lg:table-cell">Last Screening</th>
                <th className="py-3 px-4" />
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {filtered.map((emp) => {
                const risk = riskConfig[emp.riskLevel];
                return (
                  <tr key={emp.id} className="hover:bg-muted/30 transition-colors">
                    <td className="py-3 px-4">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center text-xs font-bold text-primary flex-shrink-0">
                          {emp.name.split(' ').map((n) => n[0]).join('')}
                        </div>
                        <div>
                          <div className="font-medium text-foreground text-xs">{emp.name}</div>
                          <div className="text-xs text-muted-foreground">Age {emp.age}</div>
                        </div>
                      </div>
                    </td>
                    <td className="py-3 px-4">
                      <span className="text-xs text-muted-foreground">{emp.department}</span>
                    </td>
                    <td className="py-3 px-4">
                      <span className={cn('inline-flex items-center gap-1.5 text-xs font-semibold px-2.5 py-1 rounded-full border', risk.color)}>
                        <span className={cn('w-1.5 h-1.5 rounded-full', risk.dot)} />
                        {risk.label}
                      </span>
                    </td>
                    <td className="py-3 px-4">
                      <div className="flex items-center gap-2">
                        <div className="w-16 bg-muted rounded-full h-1.5">
                          <div
                            className={cn('h-1.5 rounded-full', emp.riskScore >= 70 ? 'bg-red-500' : emp.riskScore >= 50 ? 'bg-amber-500' : 'bg-green-500')}
                            style={{ width: `${emp.riskScore}%` }}
                          />
                        </div>
                        <span className="text-xs font-semibold text-foreground w-6">{emp.riskScore}</span>
                      </div>
                    </td>
                    <td className="py-3 px-4 hidden md:table-cell">
                      <div className="flex flex-wrap gap-1 max-w-[220px]">
                        {emp.conditions.length === 0 ? (
                          <span className="text-xs text-muted-foreground">None identified</span>
                        ) : (
                          emp.conditions.slice(0, 2).map((c) => (
                            <span key={c} className="text-xs bg-muted px-2 py-0.5 rounded text-muted-foreground">{c}</span>
                          ))
                        )}
                        {emp.conditions.length > 2 && (
                          <span className="text-xs bg-muted px-2 py-0.5 rounded text-muted-foreground">+{emp.conditions.length - 2}</span>
                        )}
                      </div>
                    </td>
                    <td className="py-3 px-4 hidden lg:table-cell">
                      <span className="text-xs text-muted-foreground">{emp.lastScreening}</span>
                    </td>
                    <td className="py-3 px-4">
                      <Link href={`/dashboard/employees/${emp.id}`}>
                        <Button variant="ghost" size="sm" className="h-7 px-2 text-xs gap-1">
                          View <ChevronRight className="w-3 h-3" />
                        </Button>
                      </Link>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
        {filtered.length === 0 && (
          <div className="text-center py-12 text-muted-foreground text-sm">
            No employees match the current filters.
          </div>
        )}
      </div>
    </div>
  );
}
