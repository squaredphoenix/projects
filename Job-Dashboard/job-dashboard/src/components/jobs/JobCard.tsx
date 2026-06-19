"use client";

import { useMemo } from "react";
import { Card, Stack, Badge } from "react-bootstrap";
import { JobApplication, DashboardVariant } from "@/types";

interface JobCardProps {
  job: JobApplication;
  variant: DashboardVariant;
  colorAccent: string;
}

const PRIORITY_THEME_MAP = {
  low: "secondary",
  medium: "warning",
  high: "danger",
} as const;

export default function JobCard({ job, variant, colorAccent }: JobCardProps) {
  const formattedDate = useMemo(() => {
    return new Date(job.applicationDate).toLocaleDateString(undefined, {
      month: "short",
      day: "numeric",
    });
  }, [job.applicationDate]);

  return (
    <Card
      className="mb-2 border-0 shadow-sm kanban-job-card"
      style={{
        borderLeft: `4px solid ${colorAccent}`,
        borderRadius: "6px",
      }}
    >
      <Card.Body className="custom-card-padding" style={{ fontSize: "0.8rem" }}>
        {variant === "compact" ? (
          <>
            <Stack
              direction="horizontal"
              className="justify-content-between align-items-start mb-1 gap-2"
            >
              <Card.Title
                as="div"
                className="text-truncate fw-semibold text-white m-0"
                style={{ fontSize: "0.825rem", lineHeight: "1.25" }}
                title={job.roleTitle}
              >
                {job.roleTitle}
              </Card.Title>
              <span
                className="rounded-circle mt-1.5 flex-shrink-0"
                style={{
                  width: "5px",
                  height: "5px",
                  backgroundColor: colorAccent,
                }}
              />
            </Stack>
            <Stack
              direction="horizontal"
              className="justify-content-between align-items-center gap-2"
            >
              <Card.Subtitle
                className="text-secondary-light text-truncate m-0"
                style={{ fontSize: "0.75rem", fontWeight: 400 }}
              >
                {job.companyName}
              </Card.Subtitle>
              <span
                className="text-secondary-light flex-shrink-0"
                style={{ fontSize: "0.7rem" }}
              >
                {formattedDate}
              </span>
            </Stack>
          </>
        ) : (
          <>
            <Stack
              direction="horizontal"
              className="justify-content-between align-items-start mb-2 gap-2"
            >
              <div className="text-truncate">
                <Card.Title
                  as="div"
                  className="fw-bold text-white mb-0 text-truncate"
                  style={{ fontSize: "0.9rem", lineHeight: "1.25" }}
                >
                  {job.roleTitle}
                </Card.Title>
                <Card.Subtitle
                  className="text-secondary-light mt-1 text-truncate"
                  style={{ fontSize: "0.75rem" }}
                >
                  {job.companyName}
                </Card.Subtitle>
              </div>
              <div
                className={`rounded-circle mt-1.5 flex-shrink-0 bg-${PRIORITY_THEME_MAP[job.priority]}`}
                style={{
                  width: "6px",
                  height: "6px",
                }}
              />
            </Stack>

            <div
              className="d-grid gap-2 mb-2 text-secondary py-2 my-2 border-top border-bottom border-dark"
              style={{
                gridTemplateColumns: "repeat(2, 1fr)",
                fontSize: "0.725rem",
              }}
            >
              <div>
                <span
                  className="text-secondary-light d-block fw-semibold"
                  style={{ fontSize: "0.6rem" }}
                >
                  LOCATION
                </span>
                {/* Removed text-truncate and added text-wrap text-break */}
                <span className="text-light d-block text-wrap text-break">
                  {job.location}
                </span>
              </div>
              <div>
                <span
                  className="text-secondary-light d-block fw-semibold"
                  style={{ fontSize: "0.6rem" }}
                >
                  MODE
                </span>
                {/* Added text-wrap text-break */}
                <span className="text-light d-block text-capitalize text-wrap text-break">
                  {job.workMode}
                </span>
              </div>
              <div>
                <span
                  className="text-secondary-light d-block fw-semibold"
                  style={{ fontSize: "0.6rem" }}
                >
                  SALARY
                </span>
                {/* Added text-wrap text-break */}
                <span className="text-light d-block fw-medium text-wrap text-break">
                  {job.salaryRange.min === 0 && job.salaryRange.max === 0 ? (
                    <span className="fst-italic">Undisclosed</span>
                  ) : (
                    `$${(job.salaryRange.min / 1000).toFixed(0)}k - $${(job.salaryRange.max / 1000).toFixed(0)}k`
                  )}
                </span>
              </div>
              <div>
                <span
                  className="text-secondary-light d-block fw-semibold"
                  style={{ fontSize: "0.6rem" }}
                >
                  APPLIED
                </span>
                {/* Added text-wrap text-break */}
                <span className="text-light d-block text-wrap text-break">
                  {formattedDate}
                </span>
              </div>
            </div>

            {job.interviewDates.length > 0 && (
              <div
                className="bg-dark p-2 rounded mb-2 border-start border-warning"
                style={{ borderLeftWidth: "2px" }}
              >
                <span
                  className="text-secondary-light d-block fw-bold mb-1"
                  style={{ fontSize: "0.6rem" }}
                >
                  INTERVIEWS
                </span>
                <div className="d-flex flex-wrap gap-1">
                  {job.interviewDates.map((date: any) => (
                    <Badge
                      key={date}
                      bg="secondary"
                      className="text-white border border-secondary font-monospace py-0.5 px-1.5"
                      style={{ fontSize: "0.625rem" }}
                    >
                      {new Date(date).toLocaleDateString(undefined, {
                        month: "short",
                        day: "numeric",
                      })}
                    </Badge>
                  ))}
                </div>
              </div>
            )}

            <Stack direction="horizontal" gap={1} className="flex-wrap">
              {job.tags.map((tag: any) => (
                <Badge
                  key={tag}
                  bg="dark"
                  className="text-secondary-light border border-secondary text-lowercase px-1.5 py-0.5 fw-normal"
                  style={{ fontSize: "0.625rem" }}
                >
                  #{tag}
                </Badge>
              ))}
            </Stack>
          </>
        )}
      </Card.Body>
    </Card>
  );
}
