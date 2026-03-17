'use client';

import Link from 'next/link';
import { Activity, ArrowRight, BarChart3, Brain, ChevronRight, Heart, Shield, Users } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-background font-sans">
      {/* Nav */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-background/90 backdrop-blur-sm border-b border-border">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
              <Heart className="w-4 h-4 text-primary-foreground" />
            </div>
            <span className="font-bold text-lg text-foreground tracking-tight">THIER</span>
          </div>
          <nav className="hidden md:flex items-center gap-8">
            <a href="#problem" className="text-sm text-muted-foreground hover:text-foreground transition-colors">The Problem</a>
            <a href="#solution" className="text-sm text-muted-foreground hover:text-foreground transition-colors">Our Solution</a>
            <a href="#features" className="text-sm text-muted-foreground hover:text-foreground transition-colors">Features</a>
            <a href="#industries" className="text-sm text-muted-foreground hover:text-foreground transition-colors">Industries</a>
          </nav>
          <div className="flex items-center gap-3">
            <Link href="/login">
              <Button variant="ghost" size="sm" className="text-sm">Sign in</Button>
            </Link>
            <Link href="/login">
              <Button size="sm" className="text-sm">Request a Demo</Button>
            </Link>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section className="pt-32 pb-24 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <div className="inline-flex items-center gap-2 bg-primary/10 text-primary text-sm font-medium px-4 py-2 rounded-full mb-6">
                <Activity className="w-3.5 h-3.5" />
                AI-Enabled Preventative Wellness
              </div>
              <h1 className="text-5xl lg:text-6xl font-bold text-foreground leading-tight text-balance mb-6">
                Prevention Over<br />
                <span className="text-primary">Treatment.</span>
              </h1>
              <p className="text-lg text-muted-foreground leading-relaxed mb-8 max-w-lg">
                THIER identifies employees at varying risk levels and intervenes before lifestyle issues escalate into chronic diseases — saving organisations millions in lost productivity.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link href="/login">
                  <Button size="lg" className="gap-2 px-8">
                    View Live Demo <ArrowRight className="w-4 h-4" />
                  </Button>
                </Link>
                <a href="#solution">
                  <Button variant="outline" size="lg" className="px-8">
                    Learn More
                  </Button>
                </a>
              </div>
              <div className="flex items-center gap-8 mt-10 pt-8 border-t border-border">
                <div>
                  <div className="text-2xl font-bold text-foreground">64%</div>
                  <div className="text-xs text-muted-foreground mt-0.5">UK adults overweight or obese</div>
                </div>
                <div>
                  <div className="text-2xl font-bold text-foreground">£47B</div>
                  <div className="text-xs text-muted-foreground mt-0.5">Annual UK productivity loss</div>
                </div>
                <div>
                  <div className="text-2xl font-bold text-foreground">$15K</div>
                  <div className="text-xs text-muted-foreground mt-0.5">Per employee per year (US)</div>
                </div>
              </div>
            </div>
            <div className="relative">
              <div className="bg-card border border-border rounded-2xl p-6 shadow-xl">
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <div className="text-sm font-semibold text-foreground">Workforce Risk Overview</div>
                    <div className="text-xs text-muted-foreground">TechCorp International · March 2026</div>
                  </div>
                  <div className="bg-primary/10 text-primary text-xs font-medium px-3 py-1 rounded-full">Live</div>
                </div>
                <div className="grid grid-cols-3 gap-3 mb-4">
                  <div className="bg-red-50 border border-red-100 rounded-xl p-3">
                    <div className="text-2xl font-bold text-red-600">38</div>
                    <div className="text-xs text-red-500 mt-0.5">High Risk</div>
                    <div className="text-xs text-muted-foreground">+3 this month</div>
                  </div>
                  <div className="bg-amber-50 border border-amber-100 rounded-xl p-3">
                    <div className="text-2xl font-bold text-amber-600">62</div>
                    <div className="text-xs text-amber-500 mt-0.5">Medium Risk</div>
                    <div className="text-xs text-muted-foreground">-5 this month</div>
                  </div>
                  <div className="bg-green-50 border border-green-100 rounded-xl p-3">
                    <div className="text-2xl font-bold text-green-600">200</div>
                    <div className="text-xs text-green-500 mt-0.5">Low Risk</div>
                    <div className="text-xs text-muted-foreground">+8 this month</div>
                  </div>
                </div>
                <div className="space-y-2">
                  {[
                    { name: 'James Anderson', risk: 'High', condition: 'Type 2 Diabetes Risk', score: 78 },
                    { name: 'Robert Johnson', risk: 'High', condition: 'Cardiovascular Risk', score: 82 },
                    { name: 'David Martinez', risk: 'High', condition: 'Hypertension Risk', score: 71 },
                  ].map((emp) => (
                    <div key={emp.name} className="flex items-center justify-between p-2.5 bg-muted/50 rounded-lg">
                      <div>
                        <div className="text-xs font-medium text-foreground">{emp.name}</div>
                        <div className="text-xs text-muted-foreground">{emp.condition}</div>
                      </div>
                      <div className="flex items-center gap-2">
                        <div className="w-12 bg-muted rounded-full h-1.5">
                          <div className="h-1.5 rounded-full bg-red-500" style={{ width: `${emp.score}%` }} />
                        </div>
                        <span className="text-xs font-semibold text-red-600">{emp.score}</span>
                      </div>
                    </div>
                  ))}
                </div>
                <div className="mt-3 p-2.5 bg-primary/5 rounded-lg border border-primary/10">
                  <div className="text-xs text-primary font-medium">AI Recommendation</div>
                  <div className="text-xs text-muted-foreground mt-0.5">3 employees in Engineering are showing early indicators of cardiovascular risk. Consider scheduling wellness check-ins.</div>
                </div>
              </div>
              <div className="absolute -bottom-4 -right-4 w-24 h-24 bg-primary/5 rounded-full -z-10" />
              <div className="absolute -top-4 -left-4 w-16 h-16 bg-accent/5 rounded-full -z-10" />
            </div>
          </div>
        </div>
      </section>

      {/* Logos / trust bar */}
      <section className="py-12 border-y border-border bg-muted/30">
        <div className="max-w-7xl mx-auto px-6">
          <p className="text-center text-xs text-muted-foreground uppercase tracking-widest mb-8 font-medium">Trusted by organisations in</p>
          <div className="flex flex-wrap justify-center items-center gap-12">
            {['Manufacturing', 'Healthcare', 'Technology', 'Financial Services', 'Energy', 'Transportation'].map((ind) => (
              <span key={ind} className="text-sm font-semibold text-muted-foreground">{ind}</span>
            ))}
          </div>
        </div>
      </section>

      {/* Problem Section */}
      <section id="problem" className="py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <div className="text-xs uppercase tracking-widest text-primary font-semibold mb-4">The Problem</div>
              <h2 className="text-4xl font-bold text-foreground mb-6 text-balance">
                Healthcare systems are failing to address root causes
              </h2>
              <p className="text-muted-foreground leading-relaxed mb-6">
                Only about 4% of US healthcare spending goes towards prevention. The global obesity epidemic alone costs US$2 trillion (2.8% of global GDP) annually — and the numbers are rising.
              </p>
              <div className="space-y-4">
                {[
                  { label: 'UK adults overweight or obese', value: '64%', sub: 'Costing the UK £47 billion every year' },
                  { label: 'People globally with diabetes', value: '415M', sub: 'Expected to rise to 642M by 2040' },
                  { label: 'Annual cost per employee (US)', value: '$15K', sub: 'Due to absenteeism and reduced productivity' },
                ].map((stat) => (
                  <div key={stat.label} className="flex items-start gap-4 p-4 border border-border rounded-xl bg-card">
                    <div className="flex-shrink-0 w-16 text-center">
                      <div className="text-xl font-bold text-primary">{stat.value}</div>
                    </div>
                    <div>
                      <div className="text-sm font-semibold text-foreground">{stat.label}</div>
                      <div className="text-xs text-muted-foreground mt-0.5">{stat.sub}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="bg-foreground rounded-2xl p-8 text-background">
              <blockquote className="text-2xl font-semibold leading-relaxed mb-6 text-balance">
                &ldquo;Prevention must become the cornerstone of the healthcare system, not an afterthought.&rdquo;
              </blockquote>
              <cite className="text-sm text-background/60 not-italic">Senator Max Baucus (D-MT)</cite>
              <div className="mt-8 pt-8 border-t border-background/20">
                <div className="text-background/80 text-sm leading-relaxed">
                  Simon Stevens, former CEO of NHS England, described obesity as &ldquo;the new smoking&rdquo; — a preventable calamity that inflates healthcare costs and erodes productivity.
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Solution Section */}
      <section id="solution" className="py-24 px-6 bg-muted/30">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <div className="text-xs uppercase tracking-widest text-primary font-semibold mb-4">Our Solution</div>
            <h2 className="text-4xl font-bold text-foreground mb-6 text-balance">THIER: A Data-Driven Approach to Preventive Wellness</h2>
            <p className="text-muted-foreground leading-relaxed">
              By leveraging machine learning and blockchain, THIER identifies employees at varying risk levels and intervenes before lifestyle issues escalate into chronic diseases.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                icon: Activity,
                title: 'Identify Risk Early',
                desc: 'Employees share basic health data — distance walked, sleep quality, dietary habits — via surveys and wearable tech. Advanced algorithms then predict potential lifestyle-related diseases.',
              },
              {
                icon: Brain,
                title: 'AI-Powered Recommendations',
                desc: 'THIER tailors recommendations using natural language models and generative AI to ensure advice aligns with individual preferences, risk factors, and day-to-day habits.',
              },
              {
                icon: BarChart3,
                title: 'Real-Time Interventions',
                desc: 'Wellness leaders receive personalised, actionable insights in real time. By making invisible health risks visible, THIER enables early action that improves health outcomes and boosts productivity.',
              },
            ].map((item) => (
              <div key={item.title} className="bg-card border border-border rounded-2xl p-6">
                <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center mb-4">
                  <item.icon className="w-6 h-6 text-primary" />
                </div>
                <h3 className="text-base font-semibold text-foreground mb-3">{item.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <div className="text-xs uppercase tracking-widest text-primary font-semibold mb-4">Platform Features</div>
            <h2 className="text-4xl font-bold text-foreground text-balance">Everything Wellness Leaders Need</h2>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { icon: Shield, title: 'Risk Stratification', desc: 'Classify employees as High, Medium, or Low risk using AI-powered health scoring algorithms.' },
              { icon: BarChart3, title: 'Interactive Dashboards', desc: 'Filter and analyse workforce health data by department, time period, risk level, and condition.' },
              { icon: Users, title: 'Employee Profiles', desc: 'Individual health assessments with personalised intervention recommendations for each employee.' },
              { icon: Heart, title: 'Condition Tracking', desc: 'Monitor trends for Type 2 Diabetes, cardiovascular, obesity, hypertension, and mental health risks.' },
              { icon: Activity, title: 'Wearable Integration', desc: 'Pull data from fitness trackers and wearables to track steps, sleep, and activity levels.' },
              { icon: Brain, title: 'AI Recommendations', desc: 'Generative AI suggestions tailored to each employee\'s lifestyle, preferences, and risk profile.' },
            ].map((f) => (
              <div key={f.title} className="flex gap-4 p-5 border border-border rounded-xl bg-card hover:border-primary/30 transition-colors">
                <div className="flex-shrink-0 w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                  <f.icon className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <h3 className="text-sm font-semibold text-foreground mb-1">{f.title}</h3>
                  <p className="text-xs text-muted-foreground leading-relaxed">{f.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Industries */}
      <section id="industries" className="py-24 px-6 bg-muted/30">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <div className="text-xs uppercase tracking-widest text-primary font-semibold mb-4">Industries We Serve</div>
              <h2 className="text-4xl font-bold text-foreground mb-6 text-balance">Built for Organisations That Care About Their People</h2>
              <p className="text-muted-foreground leading-relaxed mb-8">
                Our target audience are Heads of Wellness, HR, and Occupational Health — in organisations that offer private healthcare to their employees.
              </p>
              <div className="grid grid-cols-2 gap-3">
                {['Manufacturing', 'Healthcare', 'Technology', 'Financial Services', 'Energy', 'Transportation'].map((ind) => (
                  <div key={ind} className="flex items-center gap-2 text-sm font-medium text-foreground">
                    <ChevronRight className="w-4 h-4 text-primary" />
                    {ind}
                  </div>
                ))}
              </div>
            </div>
            <div className="bg-card border border-border rounded-2xl p-8">
              <div className="text-sm font-semibold text-foreground mb-6">Health is Wealth — Use THIER</div>
              <div className="space-y-4">
                {[
                  { label: 'Reduce absenteeism', value: '32%', desc: 'Average reduction reported' },
                  { label: 'Lower healthcare claims', value: '£8.2K', desc: 'Average saving per high-risk employee' },
                  { label: 'Boost productivity', value: '18%', desc: 'Increase in workforce productivity' },
                ].map((kpi) => (
                  <div key={kpi.label} className="flex items-center justify-between p-4 bg-muted/50 rounded-xl">
                    <div>
                      <div className="text-sm font-medium text-foreground">{kpi.label}</div>
                      <div className="text-xs text-muted-foreground mt-0.5">{kpi.desc}</div>
                    </div>
                    <div className="text-2xl font-bold text-primary">{kpi.value}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 px-6">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-4xl font-bold text-foreground mb-6 text-balance">Ready to take prevention seriously?</h2>
          <p className="text-muted-foreground leading-relaxed mb-8">
            See how THIER can transform your organisation&apos;s approach to employee health. Explore our live demo platform today.
          </p>
          <Link href="/login">
            <Button size="lg" className="gap-2 px-10 text-base">
              Access Demo Platform <ArrowRight className="w-4 h-4" />
            </Button>
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border py-12 px-6">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 bg-primary rounded-lg flex items-center justify-center">
              <Heart className="w-3.5 h-3.5 text-primary-foreground" />
            </div>
            <span className="font-bold text-foreground">THIER</span>
            <span className="text-sm text-muted-foreground ml-1">Health is Wealth</span>
          </div>
          <div className="text-xs text-muted-foreground">www.thier.io · Be Healthier, Be Wealthier, Use THIER</div>
        </div>
      </footer>
    </div>
  );
}
