"use client";

import { Row } from "react-bootstrap";
import KanbanColumn from "./KanbanColumn";
import {
  JobApplication,
  StatMetric,
  StatusColumnConfig,
  DashboardVariant,
} from "@/types";

const KANBAN_COLUMNS_SCHEMA: StatusColumnConfig[] = [
  {
    key: "applied",
    label: "Applied",
    icon: "bi-send-fill",
    color: "primary",
    themeVariable: "var(--bs-primary)",
  },
  {
    key: "interview",
    label: "Interview",
    icon: "bi-calendar3-event-fill",
    color: "warning",
    themeVariable: "var(--bs-warning)",
  },
  {
    key: "offer",
    label: "Offer",
    icon: "bi-award-fill",
    color: "success",
    themeVariable: "var(--bs-success)",
  },
  {
    key: "rejected",
    label: "Rejected",
    icon: "bi-x-circle-fill",
    color: "danger",
    themeVariable: "var(--bs-danger)",
  },
];

interface KanbanBoardProps {
  jobs: JobApplication[];
  metrics: StatMetric[];
  variant: DashboardVariant;
}

export default function KanbanBoard({
  jobs,
  metrics,
  variant,
}: KanbanBoardProps) {
  return (
    <div className="card border-0 shadow-sm kanban-board-wrapper p-1">
      <Row xs={1} sm={2} lg={4} className="g-1 align-items-stretch">
        {KANBAN_COLUMNS_SCHEMA.map((column) => {
          const associatedMetricValue =
            metrics.find((m) => m.id.toLowerCase() === column.key.toLowerCase())
              ?.value ?? 0;

          const filteredJobs = jobs.filter((job) => job.status === column.key);

          return (
            <KanbanColumn
              key={column.key}
              config={column}
              metricValue={associatedMetricValue}
              jobs={filteredJobs}
              variant={variant}
            />
          );
        })}
      </Row>
    </div>
  );
}
