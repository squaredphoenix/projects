export type JobStatus = "applied" | "interview" | "offer" | "rejected";
export type JobPriority = "low" | "medium" | "high";
export type DashboardVariant = "compact" | "detailed";

export interface SalaryRange {
  min: number;
  max: number;
  currency?: string;
}

export interface JobApplication {
  id: string;
  roleTitle: string;
  companyName: string;
  status: JobStatus;
  priority: JobPriority;
  location: string;
  workMode: string;
  salaryRange: SalaryRange;
  applicationDate: string;
  interviewDates: string[];
  tags: string[];
}

export interface StatMetric {
  id: string;
  title: string;
  value: number;
  icon: string;
  variant: "primary" | "warning" | "success" | "danger" | "secondary";
}

export interface StatusColumnConfig {
  key: JobStatus;
  label: string;
  icon: string;
  color: string;
  themeVariable: string;
}
