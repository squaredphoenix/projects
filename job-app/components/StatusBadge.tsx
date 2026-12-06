'use client';

import Badge from 'react-bootstrap/Badge';
import { ApplicationStatus } from '@/types/application';

const STATUS_VARIANTS: Record<ApplicationStatus, string> = {
  Interested: 'secondary',
  Applied: 'primary',
  'Under Review': 'warning',
  Interview: 'info',
  Assessment: 'purple', // custom, mapped below
  Offer: 'success',
  Rejected: 'danger',
  Withdrawn: 'light',
};

// Bootstrap doesn't have a 'purple' variant; we apply a custom style
const STATUS_STYLES: Partial<Record<ApplicationStatus, React.CSSProperties>> = {
  Assessment: { backgroundColor: '#6f42c1', color: '#fff' },
  Withdrawn: { backgroundColor: '#adb5bd', color: '#212529' },
};

interface StatusBadgeProps {
  status: ApplicationStatus;
}

export default function StatusBadge({ status }: StatusBadgeProps) {
  const variant = STATUS_VARIANTS[status] ?? 'secondary';
  const style = STATUS_STYLES[status];

  // For custom styles (Assessment, Withdrawn) avoid the Bootstrap variant class conflict
  if (style) {
    return (
      <Badge style={style} className="fw-normal px-2 py-1">
        {status}
      </Badge>
    );
  }

  return (
    <Badge bg={variant} className="fw-normal px-2 py-1">
      {status}
    </Badge>
  );
}
