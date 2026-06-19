// src/components/dashboard/OverviewGrid.tsx
"use client";

import React from "react";
import { MetricCardConfig } from "@/types/dashboard";
import MetricCard from "./MetricCard";
import mockData from "../../../public/mock-data.json";

export default function OverviewGrid(): React.JSX.Element {
  const totalApps = mockData.jobs.length;
  const totalInterviews = mockData.jobs.filter(
    (j) => j.status === "interviewing",
  ).length;
  const totalOffers = mockData.jobs.filter((j) => j.status === "offer").length;
  const totalRejects = mockData.jobs.filter(
    (j) => j.status === "rejected",
  ).length;
  const conversionRate =
    totalApps > 0 ? Math.round((totalInterviews / totalApps) * 100) : 0;

  const metricsConfiguration: MetricCardConfig[] = [
    {
      id: "metric-total",
      title: "Total Pipeline",
      value: totalApps,
      subtitle: `${mockData.userPreferences.weeklyGoal} weekly goal`,
      iconClass: "bi-archive-fill",
      accentColorVar: "--status-applied",
      glowClassName: "glow-text-primary",
    },
    {
      id: "metric-interviews",
      title: "Interviews",
      value: totalInterviews,
      subtitle: "Next: May 25th",
      iconClass: "bi-calendar3-event",
      accentColorVar: "--status-interview",
      glowClassName: "glow-text-warning",
    },
    {
      id: "metric-offers",
      title: "Offers",
      value: totalOffers,
      subtitle: "Review pending",
      iconClass: "bi-trophy-fill",
      accentColorVar: "--status-offer",
      glowClassName: "glow-text-success",
    },
    {
      id: "metric-rejects",
      title: "Rejections",
      value: totalRejects,
      subtitle: "Wiped clear",
      iconClass: "bi-x-octagon-fill",
      accentColorVar: "--status-rejected",
      glowClassName: "text-danger",
    },
    {
      id: "metric-ratio",
      title: "Conversion",
      value: `${conversionRate}%`,
      subtitle: "Callback efficiency",
      iconClass: "bi-lightning-charge-fill",
      accentColorVar: "--status-wishlist",
      glowClassName: "text-purple",
    },
  ];

  return (
    <section className="w-100 mb-4">
      {/* Reduced gutter spacing to g-2 for modern dense spacing metrics */}
      <div className="row g-2">
        {metricsConfiguration.map((metricItem) => (
          <MetricCard key={metricItem.id} metric={metricItem} />
        ))}
      </div>
    </section>
  );
}
