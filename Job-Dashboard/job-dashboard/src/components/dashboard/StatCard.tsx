"use client";

import { Card } from "react-bootstrap";
import { StatMetric } from "@/types";

interface StatCardProps {
  metric: StatMetric;
}

export default function StatCard({ metric }: StatCardProps) {
  const { title, value, icon, variant } = metric;

  return (
    <Card className="border-0 shadow-sm w-100 metric-card h-100">
      <Card.Body className="d-flex align-items-center p-2">
        <div
          className={`bg-${variant}-subtle text-${variant} rounded d-flex align-items-center justify-content-center me-3 flex-shrink-0`}
          style={{ width: "42px", height: "42px" }}
        >
          <i
            className={`bi ${icon}`}
            style={{ fontSize: "1.2rem" }}
            aria-hidden="true"
          />
        </div>
        <div className="text-truncate min-w-0">
          <span
            className="text-secondary-light d-block text-truncate mb-0 fw-medium text-uppercase"
            style={{ fontSize: "0.7rem", letterSpacing: "0.5px" }}
          >
            {title}
          </span>
          <h4
            className="fw-bold m-0 lh-1 mt-1 text-white"
            style={{ fontSize: "1.35rem" }}
          >
            {value.toLocaleString()}
          </h4>
        </div>
      </Card.Body>
    </Card>
  );
}
