'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { Heart, ArrowRight, Eye, EyeOff } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { demoUsers } from '@/lib/demo-data';

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    setTimeout(() => {
      const user = demoUsers.find((u) => u.email === email && u.password === password);
      if (user) {
        localStorage.setItem('thier_user', JSON.stringify(user));
        router.push('/dashboard');
      } else {
        setError('Invalid email or password. Use the demo credentials below.');
      }
      setLoading(false);
    }, 600);
  };

  const quickLogin = (user: typeof demoUsers[0]) => {
    setEmail(user.email);
    setPassword(user.password);
  };

  return (
    <div className="min-h-screen bg-background flex">
      {/* Left Panel */}
      <div className="hidden lg:flex lg:w-1/2 bg-foreground flex-col justify-between p-12">
        <Link href="/" className="flex items-center gap-2">
          <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
            <Heart className="w-4 h-4 text-primary-foreground" />
          </div>
          <span className="font-bold text-lg text-background">THIER</span>
        </Link>
        <div>
          <h1 className="text-4xl font-bold text-background mb-4 leading-tight text-balance">
            Be Healthier,<br />
            Be Wealthier,<br />
            <span className="text-primary">Use THIER.</span>
          </h1>
          <p className="text-background/60 text-sm leading-relaxed max-w-sm">
            The AI-enabled platform that helps organisations identify, track, and prevent lifestyle diseases before they emerge.
          </p>
          <div className="mt-8 grid grid-cols-2 gap-4">
            {[
              { label: 'Employees Monitored', value: '50K+' },
              { label: 'Organisations', value: '120+' },
              { label: 'Risk Predictions', value: '98.2%' },
              { label: 'Health Savings', value: '£12M+' },
            ].map((s) => (
              <div key={s.label} className="bg-background/5 rounded-xl p-4">
                <div className="text-2xl font-bold text-primary">{s.value}</div>
                <div className="text-xs text-background/50 mt-0.5">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
        <div className="text-xs text-background/30">
          &copy; 2026 THIER · www.thier.io
        </div>
      </div>

      {/* Right Panel */}
      <div className="flex-1 flex items-center justify-center p-8">
        <div className="w-full max-w-md">
          {/* Mobile logo */}
          <Link href="/" className="flex items-center gap-2 mb-8 lg:hidden">
            <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
              <Heart className="w-4 h-4 text-primary-foreground" />
            </div>
            <span className="font-bold text-lg text-foreground">THIER</span>
          </Link>

          <div className="mb-8">
            <h2 className="text-2xl font-bold text-foreground">Welcome back</h2>
            <p className="text-sm text-muted-foreground mt-1">Sign in to your THIER dashboard</p>
          </div>

          {/* Demo credentials quick-fill */}
          <div className="mb-6 p-4 bg-primary/5 border border-primary/15 rounded-xl">
            <div className="text-xs font-semibold text-primary uppercase tracking-wider mb-3">Demo Credentials</div>
            <div className="flex flex-col gap-2">
              {demoUsers.map((user) => (
                <button
                  key={user.email}
                  onClick={() => quickLogin(user)}
                  className="flex items-center justify-between p-3 bg-card border border-border rounded-lg hover:border-primary/30 hover:bg-primary/5 transition-all text-left group"
                >
                  <div>
                    <div className="text-xs font-semibold text-foreground">{user.name}</div>
                    <div className="text-xs text-muted-foreground">{user.role} · {user.email}</div>
                  </div>
                  <ArrowRight className="w-3.5 h-3.5 text-muted-foreground group-hover:text-primary transition-colors" />
                </button>
              ))}
            </div>
          </div>

          <form onSubmit={handleLogin} className="space-y-4">
            <div className="space-y-1.5">
              <Label htmlFor="email" className="text-sm font-medium">Email address</Label>
              <Input
                id="email"
                type="email"
                placeholder="you@company.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="h-10"
              />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="password" className="text-sm font-medium">Password</Label>
              <div className="relative">
                <Input
                  id="password"
                  type={showPassword ? 'text' : 'password'}
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  className="h-10 pr-10"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            {error && (
              <div className="text-xs text-destructive bg-destructive/10 rounded-lg p-3">
                {error}
              </div>
            )}

            <Button type="submit" className="w-full h-10" disabled={loading}>
              {loading ? 'Signing in...' : 'Sign in'}
            </Button>
          </form>

          <p className="text-xs text-muted-foreground mt-6 text-center">
            This is a demonstration platform. All data is simulated.
          </p>
        </div>
      </div>
    </div>
  );
}
