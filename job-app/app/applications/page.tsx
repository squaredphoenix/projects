import { getApplications } from '@/lib/applications';
import ApplicationsPageClient from '@/components/ApplicationsPageClient';

export const dynamic = 'force-dynamic';

export default async function ApplicationsPage() {
  const applications = getApplications();

  return <ApplicationsPageClient initialApplications={applications} />;
}
