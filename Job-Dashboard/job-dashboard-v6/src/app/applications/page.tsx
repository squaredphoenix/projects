// src/app/applications/page.tsx
"use client";

import React, { useState, useMemo } from "react";
import Sidebar from "@/components/layout/Sidebar";
import StatusLaneGroup from "@/components/jobs/StatusLaneGroup";
import { JobDataSchema } from "@/types/jobs";

// Central database mock source import
import mockData from "../../../public/mock-data.json";

export default function ApplicationsPage(): React.JSX.Element {
  // Cast raw dataset array parameters cleanly into system types
  const allApplications = mockData.jobs as JobDataSchema[];

  // 1. Initialize local reactive filtering state tracking variables
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [selectedWorkMode, setSelectedWorkMode] = useState<string>("all");
  const [selectedPriority, setSelectedPriority] = useState<string>("all");

  const filteredApplications = useMemo(() => {
    return allApplications.filter((job) => {
      // 1. Text Search Filter Check
      const matchesSearch =
        job.companyName.toLowerCase().includes(searchQuery.toLowerCase()) ||
        job.roleTitle.toLowerCase().includes(searchQuery.toLowerCase()) ||
        job.tags.some((tag) =>
          tag.toLowerCase().includes(searchQuery.toLowerCase()),
        );

      // 2. Work Mode Dropdown Check (Matches strict tokens like 'remote')
      const matchesWorkMode =
        selectedWorkMode === "all" ||
        job.workMode.toLowerCase() === selectedWorkMode.toLowerCase();

      // 3. Priority Dropdown Check (Matches strict tokens like 'high')
      const matchesPriority =
        selectedPriority === "all" ||
        job.priority.toLowerCase() === selectedPriority.toLowerCase();

      // Ensure all 3 row checks pass together under independent AND conditions
      return matchesSearch && matchesWorkMode && matchesPriority;
    });
  }, [searchQuery, selectedWorkMode, selectedPriority, allApplications]);

  return (
    <div className="min-vh-100 w-100 position-relative">
      {/* Reusable Sidebar Navigation remains anchored on the left */}
      <Sidebar />

      {/* Main Expanded View Frame */}
      <div
        style={{
          marginLeft: "var(--sidebar-width)",
          minHeight: "100vh",
          backgroundColor: "var(--bg-main)",
        }}
        className="p-4 p-lg-5"
      >
        {/* View Header Section */}
        <header className="mb-4">
          <div
            className="d-flex align-items-center gap-2 text-primary small mb-1 font-monospace"
            style={{ fontSize: "0.7rem" }}
          >
            <i className="bi bi-folder-fill"></i>
            <span>WORKSPACE_ROOT / APPLICATIONS_PIPELINE</span>
          </div>
          <h2 className="fw-bold m-0 text-white tracking-tight">
            Application Ledger
          </h2>
          <p className="text-muted small m-0 mt-1">
            Browse, manage, and filter your complete historical career data
            ledger ({filteredApplications.length} records matching).
          </p>
        </header>
        <div className="card futuristic-card p-3 mb-4 bg-dark bg-opacity-30">
          <div className="row g-2.5 align-items-center">
            {/* Text Search Field Component Node */}
            <div className="col-12 col-xl-5">
              <div className="input-group input-group-sm">
                <span className="input-group-text bg-dark border-secondary border-opacity-20 text-muted">
                  <i className="bi bi-search"></i>
                </span>
                <input
                  type="text"
                  className="form-control"
                  placeholder="Search company, title, or tags..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </div>
            </div>

            {/* FIXED: Workplace Ecosystem Mode Filter Selector */}
            <div className="col-6 col-sm-4 col-xl-3">
              <div className="d-flex align-items-center gap-2">
                <label
                  className="text-muted font-monospace small m-0 flex-shrink-0"
                  style={{ fontSize: "0.7rem" }}
                >
                  MODE:
                </label>
                <select
                  className="form-select form-select-sm"
                  value={selectedWorkMode}
                  onChange={(e) => setSelectedWorkMode(e.target.value)}
                >
                  {/* The value token strings must strictly match your database fields exactly */}
                  <option value="all">All Ecosystems</option>
                  <option value="remote">remote</option>
                  <option value="hybrid">hybrid</option>
                  <option value="on-site">on-site</option>
                </select>
              </div>
            </div>

            {/* FIXED: Priority Urgency Scale Selector */}
            <div className="col-6 col-sm-4 col-xl-3">
              <div className="d-flex align-items-center gap-2">
                <label
                  className="text-muted font-monospace small m-0 flex-shrink-0"
                  style={{ fontSize: "0.7rem" }}
                >
                  URGENCY:
                </label>
                <select
                  className="form-select form-select-sm"
                  value={selectedPriority}
                  onChange={(e) => setSelectedPriority(e.target.value)}
                >
                  {/* The value token strings must strictly match your database fields exactly */}
                  <option value="all">All Targets</option>
                  <option value="high">high</option>
                  <option value="medium">medium</option>
                  <option value="low">low</option>
                </select>
              </div>
            </div>

            {/* Quick Reset Command Action Link Link */}
            {(searchQuery ||
              selectedWorkMode !== "all" ||
              selectedPriority !== "all") && (
              <div className="col-12 col-sm-4 col-xl-1 text-end">
                <button
                  onClick={() => {
                    setSearchQuery("");
                    setSelectedWorkMode("all");
                    setSelectedPriority("all");
                  }}
                  className="btn btn-link text-decoration-none text-warning font-monospace p-0 small fw-medium"
                  style={{ fontSize: "0.7rem" }}
                >
                  <i className="bi bi-arrow-counterclockwise"></i> Clear
                </button>
              </div>
            )}
          </div>
        </div>
        {/* 3. Reusable Master Board Container Panel (Limit Toggle set to FALSE) */}
        <section>
          {/* By setting previewLimitActive to FALSE, the lane script loops over your 
              entire sliced array instead of capping it at 3 rows.
          */}
          <StatusLaneGroup
            jobsSourceList={filteredApplications}
            previewLimitActive={false}
            showExtraDetails={true}
          />
        </section>
      </div>
    </div>
  );
}
