// src/app/page.tsx
"use client";

import React from "react";
import Sidebar from "@/components/layout/Sidebar";
import OverviewGrid from "@/components/dashboard/OverviewGrid";
import StatusLaneGroup from "@/components/jobs/StatusLaneGroup";

// Pull data array tracking lists right out of our centralized mock storage system
import mockData from "../../public/mock-data.json";
import { JobDataSchema } from "@/types/jobs";

export default function Page(): React.JSX.Element {
  // Cast data input source to adhere strictly to type definitions
  const activeJobsDataList = mockData.jobs as JobDataSchema[];

  return (
    <div className="min-vh-100 w-100 position-relative">
      <Sidebar />

      <div
        style={{
          marginLeft: "var(--sidebar-width)",
          minHeight: "100vh",
          backgroundColor: "var(--bg-main)",
        }}
        className="p-4 p-lg-5"
      >
        {/* Main Dashboard Header */}
        <header className="mb-4 d-flex align-items-center justify-content-between">
          <div>
            <h2 className="fw-bold m-0 text-white tracking-tight">
              System Operations
            </h2>
            <p className="text-muted small m-0 mt-1">
              Real-time status analysis engine and interview conversion funnel
              monitoring.
            </p>
          </div>
        </header>

        {/* 1. Slim High-Density Summary Metric Counters Row */}
        <OverviewGrid />

        {/* 2. Unified Status Lane Kanban View Stream Module */}
        <section className="mb-4">
          <div className="d-flex align-items-center justify-content-between mb-3">
            <h6 className="text-uppercase text-muted fw-semibold small m-0 tracking-wider">
              Application Pipeline Activity Preview
            </h6>
            <span
              className="text-muted font-monospace"
              style={{ fontSize: "0.65rem" }}
            >
              SHOWING_LATEST_3_PER_COLUMN
            </span>
          </div>

          {/* Reusable pipeline list initialized with the preview limit active */}
          <StatusLaneGroup
            jobsSourceList={activeJobsDataList}
            previewLimitActive={true}
            showExtraDetails={false}
          />
        </section>

        {/* 3. Auxiliary Tasks Widget Section Row */}
        <div className="row g-2.5">
          <div className="col-12">
            <div className="card futuristic-card p-3">
              <span
                className="text-uppercase text-muted fw-semibold d-block mb-1"
                style={{ fontSize: "0.65rem" }}
              >
                Upcoming Schedule Alerts
              </span>
              <span className="text-muted small font-monospace">
                Task timeline queue active...
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
