// Demo login credentials
export const demoUsers = [
  {
    email: 'abraham@thier.io',
    password: 'demo123',
    name: 'Abraham Ayegba',
    role: 'Software Engineer',
    company: 'TechCorp International'
  },
  {
    email: 'kofo@techcorp.com',
    password: 'demo123',
    name: 'Kofo Mary',
    role: 'CEO',
    company: 'Their Inc.'
  },
  {
    email: 'matt@techcorp.com',
    password: 'demo123',
    name: 'Matt D',
    role: 'CTO',
    company: 'Their Inc.'
  }
];

// Demo employee data with health risk indicators
export const demoEmployees = [
  {
    id: 'EMP001',
    name: 'James Anderson',
    department: 'Engineering',
    age: 45,
    riskLevel: 'high',
    riskScore: 78,
    conditions: ['Type 2 Diabetes Risk', 'Cardiovascular Risk'],
    bmi: 32.4,
    activityLevel: 'sedentary',
    sleepQuality: 4.2,
    dietScore: 42,
    stressLevel: 8.5,
    lastScreening: '2026-02-15'
  },
  {
    id: 'EMP002',
    name: 'Emma Thompson',
    department: 'Marketing',
    age: 38,
    riskLevel: 'medium',
    riskScore: 52,
    conditions: ['Obesity Risk'],
    bmi: 29.8,
    activityLevel: 'light',
    sleepQuality: 6.1,
    dietScore: 58,
    stressLevel: 6.8,
    lastScreening: '2026-02-20'
  },
  {
    id: 'EMP003',
    name: 'David Martinez',
    department: 'Sales',
    age: 42,
    riskLevel: 'high',
    riskScore: 71,
    conditions: ['Hypertension Risk', 'Obesity Risk'],
    bmi: 31.2,
    activityLevel: 'sedentary',
    sleepQuality: 5.3,
    dietScore: 45,
    stressLevel: 8.9,
    lastScreening: '2026-02-18'
  },
  {
    id: 'EMP004',
    name: 'Sophie Williams',
    department: 'Finance',
    age: 29,
    riskLevel: 'low',
    riskScore: 28,
    conditions: [],
    bmi: 23.5,
    activityLevel: 'active',
    sleepQuality: 7.8,
    dietScore: 82,
    stressLevel: 4.2,
    lastScreening: '2026-03-01'
  },
  {
    id: 'EMP005',
    name: 'Robert Johnson',
    department: 'Operations',
    age: 51,
    riskLevel: 'high',
    riskScore: 82,
    conditions: ['Type 2 Diabetes Risk', 'Cardiovascular Risk', 'Hypertension Risk'],
    bmi: 34.1,
    activityLevel: 'sedentary',
    sleepQuality: 4.8,
    dietScore: 38,
    stressLevel: 9.2,
    lastScreening: '2026-02-10'
  },
  {
    id: 'EMP006',
    name: 'Lisa Chen',
    department: 'Engineering',
    age: 33,
    riskLevel: 'low',
    riskScore: 22,
    conditions: [],
    bmi: 22.1,
    activityLevel: 'very active',
    sleepQuality: 8.2,
    dietScore: 88,
    stressLevel: 3.5,
    lastScreening: '2026-02-25'
  },
  {
    id: 'EMP007',
    name: 'Michael Brown',
    department: 'IT',
    age: 40,
    riskLevel: 'medium',
    riskScore: 58,
    conditions: ['Obesity Risk', 'Mental Health Risk'],
    bmi: 28.9,
    activityLevel: 'light',
    sleepQuality: 5.5,
    dietScore: 52,
    stressLevel: 7.4,
    lastScreening: '2026-02-22'
  },
  {
    id: 'EMP008',
    name: 'Jennifer Davis',
    department: 'HR',
    age: 35,
    riskLevel: 'low',
    riskScore: 31,
    conditions: [],
    bmi: 24.3,
    activityLevel: 'moderate',
    sleepQuality: 7.2,
    dietScore: 76,
    stressLevel: 4.8,
    lastScreening: '2026-02-28'
  },
  {
    id: 'EMP009',
    name: 'Thomas Wilson',
    department: 'Manufacturing',
    age: 48,
    riskLevel: 'medium',
    riskScore: 64,
    conditions: ['Cardiovascular Risk', 'Obesity Risk'],
    bmi: 30.5,
    activityLevel: 'moderate',
    sleepQuality: 5.9,
    dietScore: 48,
    stressLevel: 7.1,
    lastScreening: '2026-02-12'
  },
  {
    id: 'EMP010',
    name: 'Amanda Taylor',
    department: 'Marketing',
    age: 31,
    riskLevel: 'low',
    riskScore: 25,
    conditions: [],
    bmi: 21.8,
    activityLevel: 'active',
    sleepQuality: 7.9,
    dietScore: 84,
    stressLevel: 3.9,
    lastScreening: '2026-03-02'
  }
];

// Weekly aggregated data for charts
export const weeklyRiskData = [
  { week: 'Week 1', high: 12, medium: 18, low: 45 },
  { week: 'Week 2', high: 15, medium: 20, low: 43 },
  { week: 'Week 3', high: 14, medium: 22, low: 42 },
  { week: 'Week 4', high: 13, medium: 19, low: 46 }
];

// Monthly aggregated data for charts
export const monthlyRiskData = [
  { month: 'Oct', high: 48, medium: 72, low: 180 },
  { month: 'Nov', high: 52, medium: 78, low: 170 },
  { month: 'Dec', high: 50, medium: 75, low: 175 },
  { month: 'Jan', high: 45, medium: 68, low: 187 },
  { month: 'Feb', high: 42, medium: 65, low: 193 },
  { month: 'Mar', high: 38, medium: 62, low: 200 }
];

// Department breakdown
export const departmentData = [
  { name: 'Engineering', employees: 85, highRisk: 8, mediumRisk: 18, lowRisk: 59 },
  { name: 'Sales', employees: 62, highRisk: 12, mediumRisk: 22, lowRisk: 28 },
  { name: 'Marketing', employees: 45, highRisk: 5, mediumRisk: 15, lowRisk: 25 },
  { name: 'Operations', employees: 58, highRisk: 9, mediumRisk: 20, lowRisk: 29 },
  { name: 'Finance', employees: 35, highRisk: 3, mediumRisk: 8, lowRisk: 24 },
  { name: 'IT', employees: 42, highRisk: 6, mediumRisk: 12, lowRisk: 24 }
];

// Condition prevalence
export const conditionData = [
  { condition: 'Obesity Risk', count: 125, percentage: 38 },
  { condition: 'Type 2 Diabetes Risk', count: 78, percentage: 24 },
  { condition: 'Cardiovascular Risk', count: 92, percentage: 28 },
  { condition: 'Hypertension Risk', count: 68, percentage: 21 },
  { condition: 'Mental Health Risk', count: 54, percentage: 16 }
];
