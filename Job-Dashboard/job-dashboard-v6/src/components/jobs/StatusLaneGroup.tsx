// src/components/jobs/StatusLaneGroup.tsx
"use client";

import React from "react";
import JobStreamCard from "./JobStreamCard";
import { JobDataSchema } from "@/types/jobs";

interface StatusLaneGroupProps {
  jobsSourceList: JobDataSchema[]; // This must receive the already filtered rows from the page
  previewLimitActive?: boolean;
  showExtraDetails?: boolean;
}

export default function StatusLaneGroup({
  jobsSourceList,
  previewLimitActive = false,
  showExtraDetails = false,
}: StatusLaneGroupProps): React.JSX.Element {
  const pipelineStatuses: Array<{
    key: JobDataSchema["status"];
    label: string;
    icon: string;
    color: string;
  }> = [
    {
      key: "applied",
      label: "Applied",
      icon: "bi-send-fill",
      color: "var(--status-applied)",
    },
    {
      key: "interviewing",
      label: "Interviews",
      icon: "bi-chat-square-dots-fill",
      color: "var(--status-interview)",
    },
    {
      key: "offer",
      label: "Offers",
      icon: "bi-award-fill",
      color: "var(--status-offer)",
    },
    {
      key: "rejected",
      label: "Archived",
      icon: "bi-archive-fill",
      color: "var(--text-muted)",
    },
  ];

  return (
    <div
      className="p-3 border rounded-3 w-100"
      style={{
        backgroundColor: "var(--bg-sidebar)",
        borderColor: "var(--border-color)",
      }}
    >
      <div className="row g-2">
        {pipelineStatuses.map((column) => {
          // 1. Evaluate INDIVIDUAL rows belonging strictly to this column's status criteria
          let processedJobs = jobsSourceList.filter(
            (job) => job.status === column.key,
          );

          // 2. Sort those specific matching rows chronologically
          processedJobs = [...processedJobs].sort(
            (a, b) =>
              new Date(b.applicationDate).getTime() -
              new Date(a.applicationDate).getTime(),
          );

          // 3. Capped length slice if on the Dashboard Overview
          const totalMatchingRowsInColumn = processedJobs.length;
          if (previewLimitActive) {
            processedJobs = processedJobs.slice(0, 3);
          }

          return (
            <div key={column.key} className="col-12 col-md-6 col-xxl-3">
              <div className="p-1.5 h-100 rounded bg-dark bg-opacity-10 border border-secondary border-opacity-5">
                {/* Column Header Row */}
                <div className="d-flex align-items-center justify-content-between mb-2 px-1">
                  <div className="d-flex align-items-center gap-1.5">
                    <i
                      className={`bi ${column.icon}`}
                      style={{ color: column.color, fontSize: "0.75rem" }}
                    ></i>
                    <span
                      className="fw-semibold text-white"
                      style={{ fontSize: "0.75rem", letterSpacing: "0.02em" }}
                    >
                      {column.label}
                    </span>
                  </div>

                  {/* FIXED: Counter now strictly displays the number of active, filtered rows inside this specific lane */}
                  <span
                    className="badge rounded bg-dark border border-secondary border-opacity-10 text-muted font-monospace"
                    style={{ fontSize: "0.65rem", padding: "0.15em 0.4em" }}
                  >
                    {totalMatchingRowsInColumn}
                  </span>
                </div>

                {/* Tracking Node Dynamic Map Stream Area */}
                <div className="job-lane-container">
                  {processedJobs.length > 0 ? (
                    processedJobs.map((item) => (
                      <JobStreamCard
                        key={item.id}
                        job={item}
                        showExtraDetails={showExtraDetails}
                        onEditTriggered={(job) => {
                          const editEvent = new CustomEvent("open-job-editor", {
                            detail: job,
                          });
                          window.dispatchEvent(editEvent);
                        }}
                      />
                    ))
                  ) : (
                    /* FIXED: Shows an empty queue message safely per column when individual row criteria fails */
                    <div
                      className="d-flex align-items-center justify-content-center border border-dashed border-secondary border-opacity-10 rounded text-center p-2.5"
                      style={{
                        backgroundColor: "rgba(0,0,0,0.05)",
                        minHeight: "38px",
                      }}
                    >
                      <span
                        className="text-muted font-monospace"
                        style={{ fontSize: "0.65rem" }}
                      >
                        Empty queue
                      </span>
                    </div>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
