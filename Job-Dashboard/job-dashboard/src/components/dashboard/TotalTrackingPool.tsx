"use client";

import { Card } from "react-bootstrap";

interface TotalTrackingPoolProps {
  totalCount: number;
}

export default function TotalTrackingPool({
  totalCount,
}: TotalTrackingPoolProps) {
  return (
    <Card className="border-0 shadow-sm p-3 bg-white">
      <Card.Body className="p-1">
        <h5 className="fw-bold text-dark mb-2" style={{ fontSize: "0.95rem" }}>
          Total Tracking Pool
        </h5>
        <p className="text-secondary small m-0">
          Currently processing a total database file of{" "}
          <strong className="text-dark fw-semibold">{totalCount}</strong>{" "}
          submitted applications.
        </p>
      </Card.Body>
    </Card>
  );
}
