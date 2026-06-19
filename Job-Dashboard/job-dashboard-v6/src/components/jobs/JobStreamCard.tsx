// src/components/jobs/JobStreamCard.tsx
"use client";

import React from "react";
import { JobDataSchema } from "@/types/jobs";

interface JobStreamCardProps {
  job: JobDataSchema;
  showExtraDetails?: boolean;
  onEditTriggered?: (job: JobDataSchema) => void; // Trigger action handler
}

export default function JobStreamCard({
  job,
  showExtraDetails = false,
  onEditTriggered,
}: JobStreamCardProps): React.JSX.Element {
  const formatSalary = (val: number) =>
    `${val >= 1000 ? `${Math.round(val / 1000)}k` : val}`;
  const getStatusColor = (status: string) => `var(--status-${status})`;

  return (
    <div
      className="card border border-secondary border-opacity-10 p-2 mb-1.5 bg-dark bg-opacity-40 hover-transition position-relative visual-card-node"
      style={{ borderRadius: "6px" }}
    >
      <div className="d-flex align-items-center gap-2">
        {/* Company Initials Avatar Badge */}
        <div
          className="rounded d-flex align-items-center justify-content-center text-white fw-bold flex-shrink-0"
          style={{
            width: "26px",
            height: "26px",
            backgroundColor: "var(--bg-main)",
            border: `1px solid ${getStatusColor(job.status)}`,
            fontSize: "0.7rem",
          }}
        >
          {job.companyName.substring(0, 2).toUpperCase()}
        </div>

        {/* Primary Data Content Area */}
        <div className="w-100 overflow-hidden pe-3">
          {" "}
          {/* Added padding-end to prevent overlapping the button */}
          <div className="d-flex align-items-center justify-content-between gap-1">
            <h6
              className="m-0 fw-medium text-white text-truncate lh-1"
              style={{ fontSize: "0.8rem" }}
            >
              {job.roleTitle}
            </h6>
            <span
              className="rounded-circle d-inline-block flex-shrink-0"
              style={{
                width: "5px",
                height: "5px",
                backgroundColor: `var(--priority-${job.priority})`,
                boxShadow: `0 0 4px var(--priority-${job.priority})`,
              }}
            />
          </div>
          <div
            className="d-flex align-items-center justify-content-between mt-1 text-muted"
            style={{ fontSize: "0.7rem" }}
          >
            <span className="text-truncate pe-2" style={{ maxWidth: "60%" }}>
              {job.companyName}
            </span>
            <span className="metric-numbers text-white-50 flex-shrink-0">
              {job.salaryRange.currency === "USD" ? "$" : ""}
              {formatSalary(job.salaryRange.min)}-
              {formatSalary(job.salaryRange.max)}
            </span>
          </div>
          {showExtraDetails && (
            <div
              className="d-flex align-items-center justify-content-between mt-1.5 pt-1.5 border-top border-secondary border-opacity-10 text-muted"
              style={{ fontSize: "0.65rem" }}
            >
              <span className="text-truncate">
                <i
                  className="bi bi-geo-alt-fill me-1"
                  style={{ color: "var(--status-interview)" }}
                ></i>
                {job.location}
              </span>
              <span
                className="text-uppercase font-monospace text-primary"
                style={{ fontSize: "0.6rem" }}
              >
                [{job.workMode}]
              </span>
            </div>
          )}
        </div>

        {/* NEW: Absolute-Positioned 3-Dot Action Option Button */}
        <button
          className="btn p-0 border-0 position-absolute text-muted hover-white d-flex align-items-center justify-content-center"
          style={{
            top: "6px",
            right: "6px",
            width: "16px",
            height: "16px",
            transition: "color 0.2s",
          }}
          onClick={(e) => {
            e.stopPropagation();
            if (onEditTriggered) onEditTriggered(job);
          }}
          title="Edit parameters"
        >
          <i
            className="bi bi-three-dots-vertical"
            style={{ fontSize: "0.75rem" }}
          ></i>
        </button>
      </div>
    </div>
  );
}
