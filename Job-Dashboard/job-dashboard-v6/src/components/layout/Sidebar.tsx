// src/components/layout/Sidebar.tsx
"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Sidebar(): React.JSX.Element {
  const currentPathname = usePathname();

  const handleAddNewJobClick = () => {
    // Dispatch a clean event telling layout.tsx to open a blank modal frame
    const createEvent = new CustomEvent("open-job-creator");
    window.dispatchEvent(createEvent);
  };

  return (
    <aside
      className="d-none d-md-flex flex-column justify-content-between p-3 position-fixed top-0 start-0 vh-100"
      style={{
        width: "var(--sidebar-width)",
        backgroundColor: "var(--bg-sidebar)",
        borderRight: "1px solid var(--border-color)",
        zIndex: 1030,
      }}
    >
      <div className="w-100">
        {/* App Branding */}
        <div className="d-flex align-items-center gap-2 px-2 py-3 mb-4">
          <div
            className="d-flex align-items-center justify-content-center rounded-3 bg-primary bg-opacity-10"
            style={{
              width: "40px",
              height: "40px",
              border: "1px solid var(--border-glow)",
            }}
          >
            <i className="bi bi-terminal-box text-primary fs-4 glow-text-primary"></i>
          </div>
          <div>
            <h5 className="m-0 fw-bold tracking-tight text-white">ApexTrack</h5>
            <span className="text-muted" style={{ fontSize: "0.75rem" }}>
              v1.0.0
            </span>
          </div>
        </div>

        {/* Quick Actions Panel */}
        <div className="mb-4 px-1">
          <span
            className="text-uppercase text-muted fw-semibold d-block mb-2 px-2"
            style={{ fontSize: "0.65rem", letterSpacing: "0.1em" }}
          >
            Quick Actions
          </span>
          <div className="d-grid gap-2">
            {/* FIXED: Removed data-bs attributes, using custom onClick programmatic trigger */}
            <button
              className="btn btn-primary d-flex align-items-center justify-content-start gap-2 text-start btn-sm py-2 px-3 fw-medium rounded-3 shadow-sm"
              onClick={handleAddNewJobClick}
            >
              <i className="bi bi-plus-circle-fill"></i>
              <span>Add New Job</span>
            </button>

            <button
              className="btn btn-outline-warning d-flex align-items-center justify-content-start gap-2 text-start btn-sm py-2 px-3 fw-medium rounded-3"
              style={{
                color: "var(--status-interview)",
                borderColor: "rgba(245, 158, 11, 0.3)",
              }}
            >
              <i className="bi bi-calendar-plus-fill"></i>
              <span>Log Interview</span>
            </button>
          </div>
        </div>

        {/* Navigation Section */}
        <nav className="nav flex-column gap-1 px-1">
          <span
            className="text-uppercase text-muted fw-semibold d-block mb-2 px-2"
            style={{ fontSize: "0.65rem", letterSpacing: "0.1em" }}
          >
            Navigation
          </span>
          <Link
            href="/"
            className={`nav-link d-flex align-items-center gap-3 px-3 py-2 rounded-3 border ${currentPathname === "/" ? "active" : ""}`}
          >
            <i className="bi bi-grid-1x2-fill"></i>
            <span className="fw-medium">Dashboard Overview</span>
          </Link>
          <Link
            href="/applications"
            className={`nav-link d-flex align-items-center gap-3 px-3 py-2 rounded-3 border ${currentPathname === "/applications" ? "active" : ""}`}
          >
            <i className="bi bi-briefcase-fill"></i>
            <span className="fw-medium">Applications</span>
          </Link>
        </nav>
      </div>

      {/* User Identity Details */}
      <div
        className="w-100 border-top pt-3"
        style={{ borderColor: "var(--border-color) !important" }}
      >
        <div className="d-flex align-items-center gap-3 p-2 rounded-3 bg-dark bg-opacity-20 border border-white border-opacity-5">
          <div
            className="rounded-circle bg-primary bg-opacity-20 d-flex align-items-center justify-content-center text-primary fw-bold"
            style={{
              width: "36px",
              height: "36px",
              minWidth: "36px",
              border: "1px solid var(--border-glow)",
            }}
          >
            NK
          </div>
          <div className="overflow-hidden">
            <h6
              className="m-0 fw-semibold text-white text-truncate"
              style={{ fontSize: "0.85rem" }}
            >
              Nikki
            </h6>
            <span
              className="text-muted d-block text-truncate"
              style={{ fontSize: "0.75rem" }}
            >
              nikki@dev.io
            </span>
          </div>
        </div>
      </div>
    </aside>
  );
}
