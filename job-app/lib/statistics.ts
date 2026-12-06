import { Application, ApplicationStats, MonthlyCount, CompanyCount, LocationCount } from "@/types/application";

export function calculateStats(applications: Application[]): ApplicationStats {
  const now = new Date();
  const currentYear = now.getFullYear();
  const currentMonth = now.getMonth(); // 0-indexed

  const interested = applications.filter((a) => a.status === "Interested").length;
  const applied = applications.filter((a) => a.status === "Applied").length;
  const underReview = applications.filter((a) => a.status === "Under Review").length;
  const interview = applications.filter((a) => a.status === "Interview").length;
  const assessment = applications.filter((a) => a.status === "Assessment").length;
  const offer = applications.filter((a) => a.status === "Offer").length;
  const rejected = applications.filter((a) => a.status === "Rejected").length;
  const withdrawn = applications.filter((a) => a.status === "Withdrawn").length;

  // Success rate: offers / (applied + under review + interview + assessment + offer + rejected + withdrawn)
  const activeCount = applied + underReview + interview + assessment + offer + rejected + withdrawn;
  const successRate = activeCount > 0 ? Math.round((offer / activeCount) * 100) : 0;

  // Applications submitted this month
  const thisMonth = applications.filter((a) => {
    const date = new Date(a.applicationDate);
    return date.getFullYear() === currentYear && date.getMonth() === currentMonth;
  }).length;

  // Most recent application by date
  const sorted = [...applications].sort((a, b) => new Date(b.applicationDate).getTime() - new Date(a.applicationDate).getTime());
  const recentApplications = sorted.slice(0, 2);

  // Monthly activity — last 12 months
  const monthlyMap: Record<string, number> = {};
  for (const app of applications) {
    const d = new Date(app.applicationDate);
    const key = `${d.getFullYear()}-${String(d.getMonth()).padStart(2, "0")}`;
    monthlyMap[key] = (monthlyMap[key] ?? 0) + 1;
  }
  const MONTH_NAMES = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  const monthlyActivity: MonthlyCount[] = [];
  for (let i = 11; i >= 0; i--) {
    const d = new Date(now.getFullYear(), now.getMonth() - i, 1);
    const key = `${d.getFullYear()}-${String(d.getMonth()).padStart(2, "0")}`;
    const shortYear = String(d.getFullYear()).slice(2);
    monthlyActivity.push({ label: `${MONTH_NAMES[d.getMonth()]} '${shortYear}`, count: monthlyMap[key] ?? 0 });
  }

  // Top companies (by number of applications)
  const companyMap: Record<string, number> = {};
  for (const app of applications) {
    companyMap[app.companyName] = (companyMap[app.companyName] ?? 0) + 1;
  }
  const topCompanies: CompanyCount[] = Object.entries(companyMap)
    .map(([name, count]) => ({ name, count }))
    .sort((a, b) => b.count - a.count)
    .slice(0, 6);

  // Top locations
  const locationMap: Record<string, number> = {};
  for (const app of applications) {
    if (app.location) {
      // Normalise to city/state only (first segment before comma if multi-segment)
      const loc = app.location.split(",").slice(0, 2).join(",").trim();
      locationMap[loc] = (locationMap[loc] ?? 0) + 1;
    }
  }
  const topLocations: LocationCount[] = Object.entries(locationMap)
    .map(([location, count]) => ({ location, count }))
    .sort((a, b) => b.count - a.count)
    .slice(0, 6);

  // Response rate: among submitted apps (not Interested), how many got a non-Applied response
  const submitted = applications.filter((a) => a.status !== "Interested");
  const responded = submitted.filter((a) => !["Applied"].includes(a.status));
  const responseRate = submitted.length > 0 ? Math.round((responded.length / submitted.length) * 100) : 0;

  return {
    total: applications.length,
    interested,
    applied,
    underReview,
    interview,
    assessment,
    offer,
    rejected,
    withdrawn,
    successRate,
    thisMonth,
    recentApplications,
    monthlyActivity,
    topCompanies,
    topLocations,
    responseRate,
    avgDaysToResponse: 0,
  };
}

export interface StatusDistributionItem {
  status: string;
  count: number;
  percentage: number;
  color: string;
}

const STATUS_COLORS: Record<string, string> = {
  Interested: "#6c757d",
  Applied: "#0d6efd",
  "Under Review": "#fd7e14",
  Interview: "#0dcaf0",
  Assessment: "#6f42c1",
  Offer: "#198754",
  Rejected: "#dc3545",
  Withdrawn: "#adb5bd",
};

export function getStatusDistribution(applications: Application[]): StatusDistributionItem[] {
  const total = applications.length;
  if (total === 0) return [];

  const counts: Record<string, number> = {};
  for (const app of applications) {
    counts[app.status] = (counts[app.status] ?? 0) + 1;
  }

  return Object.entries(counts)
    .map(([status, count]) => ({
      status,
      count,
      percentage: Math.round((count / total) * 100),
      color: STATUS_COLORS[status] ?? "#6c757d",
    }))
    .sort((a, b) => b.count - a.count);
}
