"use client";

import { useState, useMemo } from "react";
import { Row, Col, Card } from "react-bootstrap";
import StatCard from "@/components/dashboard/StatCard";
import KanbanBoard from "@/components/dashboard/KanbanBoard";
import jobdata from "@/data/jobs.json";

import {
  JobApplication,
  StatMetric,
  JobStatus,
  DashboardVariant,
} from "@/types";

// Production Seed Data updating flows natively to include 'rejected' and omit 'wishlist'
const INITIAL_JOBS_MOCK = [...jobdata].sort(
  (a, b) => Date.parse(b.applicationDate) - Date.parse(a.applicationDate),
) as JobApplication[];

export default function Home() {
  const [jobs] = useState<JobApplication[]>(INITIAL_JOBS_MOCK);
  const [boardVariant, setBoardVariant] = useState<DashboardVariant>("compact");

  // Multi-pass analytics counter hook matching layout updates
  const metrics = useMemo<StatMetric[]>(() => {
    const counts = jobs.reduce<Record<JobStatus, number>>(
      (acc, job) => {
        if (job.status) acc[job.status] = (acc[job.status] || 0) + 1;
        return acc;
      },
      {} as Record<JobStatus, number>,
    );

    return [
      {
        id: "total",
        title: "Total Applications",
        value: jobs.length,
        icon: "bi-card-list",
        variant: "secondary",
      },
      {
        id: "applied",
        title: "Applied",
        value: counts.applied || 0,
        icon: "bi-send-fill",
        variant: "primary",
      },
      {
        id: "interview",
        title: "Interviews",
        value: counts.interview || 0,
        icon: "bi-calendar3",
        variant: "warning",
      },
      {
        id: "offer",
        title: "Offers Out",
        value: counts.offer || 0,
        icon: "bi-award",
        variant: "success",
      },
      {
        id: "rejected",
        title: "Rejected",
        value: counts.rejected || 0,
        icon: "bi-exclamation-octagon",
        variant: "danger",
      },
    ];
  }, [jobs]);

  return (
    <Col xs={12} md={9} lg={10} className="main-col-scroll p-3">
      {/* Header Module */}
      <Row className="mb-3 align-items-center justify-content-between g-3">
        <Col>
          <h2 className="fw-bold tracking-tight text-white mb-1">
            Dashboard Overview
          </h2>
          <p
            className="text-secondary-light m-0"
            style={{ fontSize: "0.85rem" }}
          >
            Tracking your pipeline metrics seamlessly in real-time.
          </p>
        </Col>
      </Row>

      {/* Core Analytics Metric Row Blocks */}
      <Row className="g-3 mb-3">
        {metrics.map((metric) => (
          <Col key={metric.id} className="d-flex">
            <StatCard metric={metric} />
          </Col>
        ))}
      </Row>

      {/* Refactored Kanban Board Workspace component */}
      <Row className="mb-3">
        <Col xs={12}>
          <KanbanBoard metrics={metrics} jobs={jobs} variant={boardVariant} />
        </Col>
      </Row>

      {/* Pool Counter Info Box Block */}
      <Row>
        <Col xs={12}>
          <Card
            className="border-0 shadow-sm p-3"
            style={{
              backgroundColor: "var(--panel-bg)",
              border: "1px solid var(--border-secondary)",
            }}
          >
            <Card.Body className="p-1">
              <h5
                className="fw-bold text-white mb-2"
                style={{ fontSize: "0.95rem" }}
              >
                Total Tracking Pool
              </h5>
              <p className="text-secondary-light small m-0">
                Currently processing a total database file of{" "}
                <strong className="text-white fw-semibold">
                  {jobs.length}
                </strong>{" "}
                submitted applications.
              </p>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Col>
  );
}
