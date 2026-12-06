export type ApplicationStatus =
  | 'Interested'
  | 'Applied'
  | 'Under Review'
  | 'Interview'
  | 'Assessment'
  | 'Offer'
  | 'Rejected'
  | 'Withdrawn';

export interface Application {
  id: string;
  companyName: string;
  roleTitle: string;
  location: string;
  status: ApplicationStatus;
  applicationDate: string; // ISO date string YYYY-MM-DD
}

export interface MonthlyCount {
  label: string; // e.g. "Jan '26"
  count: number;
}

export interface CompanyCount {
  name: string;
  count: number;
}

export interface LocationCount {
  location: string;
  count: number;
}

export interface ApplicationStats {
  total: number;
  interested: number;
  applied: number;
  underReview: number;
  interview: number;
  assessment: number;
  offer: number;
  rejected: number;
  withdrawn: number;
  successRate: number;
  thisMonth: number;
  recentApplications: Application[];
  // new
  monthlyActivity: MonthlyCount[];
  topCompanies: CompanyCount[];
  topLocations: LocationCount[];
  responseRate: number; // % of non-Interested apps that got any response (not still Applied)
  avgDaysToResponse: number; // placeholder — not computable without response-date field
}

export const APPLICATION_STATUSES: ApplicationStatus[] = [
  'Interested',
  'Applied',
  'Under Review',
  'Interview',
  'Assessment',
  'Offer',
  'Rejected',
  'Withdrawn',
];
