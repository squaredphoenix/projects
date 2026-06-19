// src/components/dashboard/MetricCard.tsx
"use client";

import React from "react";
import { MetricCardConfig } from "@/types/dashboard";

interface MetricCardProps {
  metric: MetricCardConfig;
}

export default function MetricCard({
  metric,
}: MetricCardProps): React.JSX.Element {
  const { title, value, subtitle, iconClass, accentColorVar, glowClassName } =
    metric;

  return (
    // col-xl tells Bootstrap to automatically partition 5 even columns on wide desktop viewports
    <div className="col-12 col-sm-6 col-xl">
      <div
        className="card futuristic-card h-100 p-2.5 position-relative overflow-hidden"
        style={{
          borderTop: `2px solid var(${accentColorVar})`,
          padding: "0.85rem", // Micro-padding adjustment override
        }}
      >
        <div className="d-flex align-items-center justify-content-between mb-1.5">
          {/* High-density metadata category string labels */}
          <span
            className="text-uppercase text-muted fw-semibold tracking-wider"
            style={{ fontSize: "0.65rem", letterSpacing: "0.05em" }}
          >
            {title}
          </span>

          {/* Shrunk icon layout box */}
          <div
            className="d-flex align-items-center justify-content-center rounded-2 bg-opacity-10"
            style={{
              width: "28px",
              height: "28px",
              backgroundColor: `rgba(var(${accentColorVar}-rgb, 14, 165, 233), 0.08)`,
              border: `1px solid rgba(var(${accentColorVar}-rgb, 14, 165, 233), 0.15)`,
            }}
          >
            <i
              className={`bi ${iconClass} fs-6 ${glowClassName}`}
              style={{ color: `var(${accentColorVar})` }}
            ></i>
          </div>
        </div>

        {/* Clean, compact numeric outputs */}
        <div className="lh-sm">
          <h3 className="metric-numbers m-0 fs-3 fw-bold text-white">
            {value}
          </h3>
        </div>

        {/* Shrunk helper tracking subtexts */}
        <div
          className="mt-1 d-flex align-items-center gap-1 text-truncate"
          style={{ fontSize: "0.7rem" }}
        >
          <span className="text-muted text-truncate">{subtitle}</span>
        </div>
      </div>
    </div>
  );
}
