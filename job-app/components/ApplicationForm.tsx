'use client';

import { useState, useEffect } from 'react';
import Modal from 'react-bootstrap/Modal';
import Form from 'react-bootstrap/Form';
import Button from 'react-bootstrap/Button';
import Alert from 'react-bootstrap/Alert';
import { Application, ApplicationStatus, APPLICATION_STATUSES } from '@/types/application';

interface ApplicationFormProps {
  show: boolean;
  onHide: () => void;
  application?: Application | null;
  onSuccess: () => void;
}

interface FormData {
  companyName: string;
  roleTitle: string;
  location: string;
  status: ApplicationStatus;
  applicationDate: string;
}

const DEFAULT_FORM: FormData = {
  companyName: '',
  roleTitle: '',
  location: '',
  status: 'Applied',
  applicationDate: new Date().toISOString().split('T')[0],
};

export default function ApplicationForm({
  show,
  onHide,
  application,
  onSuccess,
}: ApplicationFormProps) {
  const [formData, setFormData] = useState<FormData>(DEFAULT_FORM);
  const [errors, setErrors] = useState<Partial<FormData>>({});
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const isEdit = Boolean(application);

  useEffect(() => {
    if (show) {
      if (application) {
        setFormData({
          companyName: application.companyName,
          roleTitle: application.roleTitle,
          location: application.location,
          status: application.status,
          applicationDate: application.applicationDate,
        });
      } else {
        setFormData(DEFAULT_FORM);
      }
      setErrors({});
      setSubmitError(null);
    }
  }, [show, application]);

  function validate(): boolean {
    const newErrors: Partial<FormData> = {};
    if (!formData.companyName.trim()) newErrors.companyName = 'Company name is required.';
    if (!formData.roleTitle.trim()) newErrors.roleTitle = 'Role title is required.';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!validate()) return;

    setLoading(true);
    setSubmitError(null);

    try {
      const url = isEdit ? `/api/applications/${application!.id}` : '/api/applications';
      const method = isEdit ? 'PUT' : 'POST';

      const res = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      if (!res.ok) {
        const body = await res.json().catch(() => ({}));
        throw new Error((body as { error?: string }).error ?? 'Something went wrong.');
      }

      onSuccess();
      onHide();
    } catch (err) {
      setSubmitError(err instanceof Error ? err.message : 'An unexpected error occurred.');
    } finally {
      setLoading(false);
    }
  }

  function handleChange(
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name as keyof FormData]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  }

  return (
    <Modal show={show} onHide={onHide} centered size="lg">
      <Modal.Header closeButton>
        <Modal.Title className="fs-5 fw-semibold">
          {isEdit ? 'Edit Application' : 'Add Application'}
        </Modal.Title>
      </Modal.Header>

      <Form onSubmit={handleSubmit} noValidate>
        <Modal.Body className="p-4">
          {submitError && (
            <Alert variant="danger" className="py-2">
              {submitError}
            </Alert>
          )}

          <div className="row g-3">
            <div className="col-12 col-md-6">
              <Form.Group controlId="companyName">
                <Form.Label className="fw-medium small">
                  Company Name <span className="text-danger">*</span>
                </Form.Label>
                <Form.Control
                  type="text"
                  name="companyName"
                  value={formData.companyName}
                  onChange={handleChange}
                  placeholder="e.g. Google"
                  isInvalid={Boolean(errors.companyName)}
                />
                <Form.Control.Feedback type="invalid">
                  {errors.companyName}
                </Form.Control.Feedback>
              </Form.Group>
            </div>

            <div className="col-12 col-md-6">
              <Form.Group controlId="roleTitle">
                <Form.Label className="fw-medium small">
                  Role Title <span className="text-danger">*</span>
                </Form.Label>
                <Form.Control
                  type="text"
                  name="roleTitle"
                  value={formData.roleTitle}
                  onChange={handleChange}
                  placeholder="e.g. Software Engineer"
                  isInvalid={Boolean(errors.roleTitle)}
                />
                <Form.Control.Feedback type="invalid">
                  {errors.roleTitle}
                </Form.Control.Feedback>
              </Form.Group>
            </div>

            <div className="col-12 col-md-6">
              <Form.Group controlId="location">
                <Form.Label className="fw-medium small">Location</Form.Label>
                <Form.Control
                  type="text"
                  name="location"
                  value={formData.location}
                  onChange={handleChange}
                  placeholder="e.g. Remote, Austin TX"
                />
              </Form.Group>
            </div>

            <div className="col-12 col-md-6">
              <Form.Group controlId="status">
                <Form.Label className="fw-medium small">Status</Form.Label>
                <Form.Select name="status" value={formData.status} onChange={handleChange}>
                  {APPLICATION_STATUSES.map((s) => (
                    <option key={s} value={s}>
                      {s}
                    </option>
                  ))}
                </Form.Select>
              </Form.Group>
            </div>

            <div className="col-12 col-md-6">
              <Form.Group controlId="applicationDate">
                <Form.Label className="fw-medium small">Application Date</Form.Label>
                <Form.Control
                  type="date"
                  name="applicationDate"
                  value={formData.applicationDate}
                  onChange={handleChange}
                />
              </Form.Group>
            </div>
          </div>
        </Modal.Body>

        <Modal.Footer>
          <Button variant="outline-secondary" onClick={onHide} disabled={loading}>
            Cancel
          </Button>
          <Button variant="primary" type="submit" disabled={loading}>
            {loading ? (
              <>
                <span className="spinner-border spinner-border-sm me-2" role="status" />
                Saving…
              </>
            ) : isEdit ? (
              'Save Changes'
            ) : (
              'Add Application'
            )}
          </Button>
        </Modal.Footer>
      </Form>
    </Modal>
  );
}
