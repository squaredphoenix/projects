'use client';

import { useState, useCallback } from 'react';
import Button from 'react-bootstrap/Button';
import { Application, ApplicationStats } from '@/types/application';
import { StatusDistributionItem } from '@/lib/statistics';
import DashboardStats from './DashboardStats';
import ApplicationForm from './ApplicationForm';

interface DashboardPageClientProps {
  initialStats: ApplicationStats;
  initialDistribution: StatusDistributionItem[];
}

export default function DashboardPageClient({
  initialStats,
  initialDistribution,
}: DashboardPageClientProps) {
  const [stats, setStats] = useState(initialStats);
  const [distribution, setDistribution] = useState(initialDistribution);
  const [showForm, setShowForm] = useState(false);

  const refreshStats = useCallback(async () => {
    try {
      const res = await fetch('/api/applications', { cache: 'no-store' });
      if (!res.ok) return;
      const apps = (await res.json()) as Application[];

      // Recalculate stats client-side to avoid an extra API call
      const { calculateStats, getStatusDistribution } = await import('@/lib/statistics');
      setStats(calculateStats(apps));
      setDistribution(getStatusDistribution(apps));
    } catch {
      // silently ignore
    }
  }, []);

  return (
    <>
      <div className="d-flex align-items-center justify-content-between mb-4">
        <div>
          <h4 className="fw-bold mb-0">Dashboard</h4>
          <p className="text-muted small mb-0">Your job search at a glance.</p>
        </div>
        <Button variant="primary" onClick={() => setShowForm(true)}>
          + Add Application
        </Button>
      </div>

      <DashboardStats stats={stats} distribution={distribution} />

      <ApplicationForm
        show={showForm}
        onHide={() => setShowForm(false)}
        application={null}
        onSuccess={refreshStats}
      />
    </>
  );
}
