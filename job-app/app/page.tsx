import { getApplications } from '@/lib/applications';
import { calculateStats, getStatusDistribution } from '@/lib/statistics';
import DashboardPageClient from '@/components/DashboardPageClient';

export const dynamic = 'force-dynamic';

export default async function DashboardPage() {
  const applications = getApplications();
  const stats = calculateStats(applications);
  const distribution = getStatusDistribution(applications);

  return <DashboardPageClient initialStats={stats} initialDistribution={distribution} />;
}
