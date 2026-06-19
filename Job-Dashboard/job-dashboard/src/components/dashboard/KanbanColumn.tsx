"use client";

import { useMemo } from "react";
import { Col, Badge } from "react-bootstrap";
import JobCard from "@/components/jobs/JobCard";
import { JobApplication, StatusColumnConfig, DashboardVariant } from "@/types";

interface KanbanColumnProps {
  config: StatusColumnConfig;
  metricValue: number;
  jobs: JobApplication[];
  variant: DashboardVariant;
}

export default function KanbanColumn({
  config,
  metricValue,
  jobs,
  variant,
}: KanbanColumnProps) {
  const visibleJobs = useMemo(() => {
    return variant === "compact" ? jobs.slice(0, 3) : jobs;
  }, [jobs, variant]);

  return (
    <Col className="d-flex p-2 flex-column">
      <div className="kanban-lane-container h-100 rounded d-flex flex-column">
        {/* Isolated Column Shell Layout Header */}
        <div className="p-3 pb-1 pt-1 d-flex align-items-center justify-content-between gap-2 border-bottom border-dark">
          <div className="d-flex align-items-center text-truncate me-1">
            <div
              className="me-2 d-flex align-items-center justify-content-center flex-shrink-0"
              style={{ color: config.themeVariable }}
            >
              <i
                className={`bi ${config.icon}`}
                style={{ fontSize: "1.1rem" }}
                aria-hidden="true"
              />
            </div>
            <h6
              className="m-0 fw-bold text-white text-truncate"
              style={{ letterSpacing: "0.2px" }}
            >
              {config.label}
            </h6>
          </div>
          <Badge
            bg=""
            className="rounded-pill px-2 py-1 fw-bold flex-shrink-0"
            style={{
              backgroundColor: `var(--bs-${config.color}-bg-subtle)`,
              color: config.themeVariable,
              fontSize: "0.7rem",
            }}
          >
            {metricValue}
          </Badge>
        </div>

        {/* Lane Work Zone Drop Containers */}
        <div
          className="p-2 flex-grow-1 overflow-y-auto"
          style={{ minHeight: "200px" }}
        >
          {visibleJobs.length === 0 ? (
            <div
              className="d-flex align-items-center justify-content-center h-100 text-secondary-light"
              style={{ fontSize: "0.75rem", minHeight: "120px" }}
            >
              No applications
            </div>
          ) : (
            visibleJobs.map((job) => (
              <JobCard
                key={job.id}
                job={job}
                variant={variant}
                colorAccent={config.themeVariable}
              />
            ))
          )}
        </div>
      </div>
    </Col>
  );
}
