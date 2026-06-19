// src/types/jobs.ts

export interface SalaryRange {
  min: number;
  max: number;
  currency: string;
}

export interface ContactPerson {
  name: string;
  email: string;
  role: string;
}

// Strict contract schema matching your mock-data.json layout models exactly
export interface JobDataSchema {
  id: string;
  companyName: string;
  roleTitle: string;
  salaryRange: SalaryRange;
  location: string;
  workMode: 'remote' | 'hybrid' | 'on-site';
  status: 'wishlist' | 'applied' | 'interviewing' | 'offer' | 'rejected';
  priority: 'low' | 'medium' | 'high';
  applicationDate: string;
  interviewDates: string[];
  tags: string[];
}

// Configuration layout profile settings schema contracts
export interface MetricCardConfig {
  id: string;
  title: string;
  value: number | string;
  subtitle: string;
  iconClass: string;
  accentColorVar: string;
  glowClassName: string;
}