'use client';

import { useState, useMemo } from 'react';
import Table from 'react-bootstrap/Table';
import Button from 'react-bootstrap/Button';
import Form from 'react-bootstrap/Form';
import InputGroup from 'react-bootstrap/InputGroup';
import Modal from 'react-bootstrap/Modal';
import { Application, ApplicationStatus, APPLICATION_STATUSES } from '@/types/application';
import StatusBadge from './StatusBadge';

interface ApplicationTableProps {
  applications: Application[];
  onEdit: (application: Application) => void;
  onDeleted: () => void;
}

type SortDirection = 'asc' | 'desc';

function formatDate(iso: string): string {
  const [year, month, day] = iso.split('-');
  const months = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
  return `${months[parseInt(month, 10) - 1]} ${parseInt(day, 10)}, ${year}`;
}

export default function ApplicationTable({
  applications,
  onEdit,
  onDeleted,
}: ApplicationTableProps) {
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState<ApplicationStatus | 'All'>('All');
  const [sortDir, setSortDir] = useState<SortDirection>('desc');
  const [deleteTarget, setDeleteTarget] = useState<Application | null>(null);
  const [deleting, setDeleting] = useState(false);

  const filtered = useMemo(() => {
    let list = [...applications];

    // Status filter
    if (statusFilter !== 'All') {
      list = list.filter((a) => a.status === statusFilter);
    }

    // Search filter
    if (search.trim()) {
      const q = search.toLowerCase();
      list = list.filter(
        (a) =>
          a.companyName.toLowerCase().includes(q) ||
          a.roleTitle.toLowerCase().includes(q)
      );
    }

    // Sort by application date
    list.sort((a, b) => {
      const diff =
        new Date(a.applicationDate).getTime() - new Date(b.applicationDate).getTime();
      return sortDir === 'desc' ? -diff : diff;
    });

    return list;
  }, [applications, search, statusFilter, sortDir]);

  async function handleDelete() {
    if (!deleteTarget) return;
    setDeleting(true);
    try {
      const res = await fetch(`/api/applications/${deleteTarget.id}`, {
        method: 'DELETE',
      });
      if (res.ok || res.status === 204) {
        onDeleted();
      }
    } finally {
      setDeleting(false);
      setDeleteTarget(null);
    }
  }

  return (
    <>
      {/* Controls */}
      <div className="d-flex flex-wrap gap-2 mb-3 align-items-center search-input-group">
        <InputGroup style={{ maxWidth: 280 }}>
          <InputGroup.Text className="border-end-0">
            <svg width="14" height="14" fill="currentColor" viewBox="0 0 16 16">
              <path d="M11.742 10.344a6.5 6.5 0 1 0-1.397 1.398h-.001c.03.04.062.078.098.115l3.85 3.85a1 1 0 0 0 1.415-1.414l-3.85-3.85a1.007 1.007 0 0 0-.115-.099zm-5.242 1.656a5.5 5.5 0 1 1 0-11 5.5 5.5 0 0 1 0 11z" />
            </svg>
          </InputGroup.Text>
          <Form.Control
            className="border-start-0"
            placeholder="Search company or role…"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </InputGroup>

        <Form.Select
          style={{ maxWidth: 180 }}
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value as ApplicationStatus | 'All')}
        >
          <option value="All">All Statuses</option>
          {APPLICATION_STATUSES.map((s) => (
            <option key={s} value={s}>
              {s}
            </option>
          ))}
        </Form.Select>

        <Button
          variant="outline-secondary"
          size="sm"
          className="ms-auto"
          onClick={() => setSortDir((d) => (d === 'desc' ? 'asc' : 'desc'))}
          title="Toggle date sort"
        >
          Date&nbsp;
          {sortDir === 'desc' ? '↓' : '↑'}
        </Button>
      </div>

      {/* Results count */}
      <p className="text-muted small mb-2">
        {filtered.length} {filtered.length === 1 ? 'application' : 'applications'}
        {statusFilter !== 'All' || search ? ' matching filters' : ' total'}
      </p>

      {filtered.length === 0 ? (
        <div className="empty-state">
          <svg width="48" height="48" fill="currentColor" viewBox="0 0 16 16">
            <path d="M2 2a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v13.5a.5.5 0 0 1-.777.416L8 13.101l-5.223 2.815A.5.5 0 0 1 2 15.5V2zm2-1a1 1 0 0 0-1 1v12.566l4.723-2.482a.5.5 0 0 1 .554 0L13 14.566V2a1 1 0 0 0-1-1H4z" />
          </svg>
          <h5>No applications found</h5>
          <p>
            {search || statusFilter !== 'All'
              ? 'Try adjusting your search or filter.'
              : 'Add your first job application to get started.'}
          </p>
        </div>
      ) : (
        <div className="table-responsive">
          <Table className="applications-table" hover>
            <thead>
              <tr>
                <th>Company</th>
                <th>Role Title</th>
                <th className="d-none d-md-table-cell">Location</th>
                <th className="d-none d-sm-table-cell">Date Applied</th>
                <th>Status</th>
                <th className="text-end">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((app) => (
                <tr key={app.id}>
                  <td className="company-name">{app.companyName}</td>
                  <td className="role-title">{app.roleTitle}</td>
                  <td className="d-none d-md-table-cell text-muted small">{app.location || '—'}</td>
                  <td className="d-none d-sm-table-cell text-muted small">
                    {formatDate(app.applicationDate)}
                  </td>
                  <td>
                    <StatusBadge status={app.status} />
                  </td>
                  <td className="text-end action-buttons">
                    <Button
                      variant="outline-primary"
                      size="sm"
                      className="me-1"
                      onClick={() => onEdit(app)}
                      title="Edit"
                    >
                      Edit
                    </Button>
                    <Button
                      variant="outline-danger"
                      size="sm"
                      onClick={() => setDeleteTarget(app)}
                      title="Delete"
                    >
                      Delete
                    </Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </Table>
        </div>
      )}

      {/* Delete confirmation modal */}
      <Modal show={Boolean(deleteTarget)} onHide={() => setDeleteTarget(null)} centered size="sm">
        <Modal.Header closeButton>
          <Modal.Title className="fs-6 fw-semibold">Delete Application</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <p className="mb-1">
            Remove{' '}
            <strong>
              {deleteTarget?.roleTitle} at {deleteTarget?.companyName}
            </strong>
            ?
          </p>
          <p className="text-muted small mb-0">This action cannot be undone.</p>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="outline-secondary" size="sm" onClick={() => setDeleteTarget(null)}>
            Cancel
          </Button>
          <Button variant="danger" size="sm" onClick={handleDelete} disabled={deleting}>
            {deleting ? (
              <>
                <span className="spinner-border spinner-border-sm me-1" role="status" />
                Deleting…
              </>
            ) : (
              'Delete'
            )}
          </Button>
        </Modal.Footer>
      </Modal>
    </>
  );
}
