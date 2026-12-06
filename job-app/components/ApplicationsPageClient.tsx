'use client';

import { useState, useCallback } from 'react';
import Button from 'react-bootstrap/Button';
import { Application } from '@/types/application';
import ApplicationTable from './ApplicationTable';
import ApplicationForm from './ApplicationForm';

interface ApplicationsPageClientProps {
  initialApplications: Application[];
}

export default function ApplicationsPageClient({
  initialApplications,
}: ApplicationsPageClientProps) {
  const [applications, setApplications] = useState<Application[]>(initialApplications);
  const [showForm, setShowForm] = useState(false);
  const [editTarget, setEditTarget] = useState<Application | null>(null);

  const fetchApplications = useCallback(async () => {
    try {
      const res = await fetch('/api/applications', { cache: 'no-store' });
      if (res.ok) {
        const data = (await res.json()) as Application[];
        setApplications(data);
      }
    } catch {
      // silently ignore — stale data shown until next refresh
    }
  }, []);

  function handleAddClick() {
    setEditTarget(null);
    setShowForm(true);
  }

  function handleEdit(app: Application) {
    setEditTarget(app);
    setShowForm(true);
  }

  function handleFormSuccess() {
    fetchApplications();
  }

  function handleDeleted() {
    fetchApplications();
  }

  return (
    <>
      <div className="d-flex align-items-center justify-content-between mb-4">
        <div>
          <h4 className="fw-bold mb-0">All Applications</h4>
          <p className="text-muted small mb-0">
            Track and manage all your job applications.
          </p>
        </div>
        <Button variant="primary" onClick={handleAddClick}>
          + Add Application
        </Button>
      </div>

      <div className="table-container">
        <ApplicationTable
          applications={applications}
          onEdit={handleEdit}
          onDeleted={handleDeleted}
        />
      </div>

      <ApplicationForm
        show={showForm}
        onHide={() => setShowForm(false)}
        application={editTarget}
        onSuccess={handleFormSuccess}
      />
    </>
  );
}
