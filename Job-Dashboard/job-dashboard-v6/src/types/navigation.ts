// src/types/navigation.ts

export type ActiveView =
  | "dashboard"
  | "applications"
  | "analytics"
  | "tasks"
  | "settings";

export interface NavItem {
  id: ActiveView;
  label: string;
  iconClass: string; // Bootstrap Icon class string (e.g., 'bi-grid-1x2-fill')
}

export interface QuickStatsSummary {
  totalApplied: number;
  activeInterviews: number;
  pendingOffers: number;
}
