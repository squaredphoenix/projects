import React from "react";
import { Card, Table, Badge } from "react-bootstrap";
import style from "../../page.module.css";

export default function RecentApplicationsTable({ jobs }) {
    const getBadgeColor = (status) => {
        switch (status.toLowerCase()) {
            case "applied":
                return "primary";
            case "interview":
                return "info";
            case "accepted":
                return "success";
            case "rejected":
                return "danger";
            default:
                return "secondary";
        }
    };

    const getStatusIcon = (status) => {
        switch (status.toLowerCase()) {
            case "applied":
                return "⏳";
            case "interview":
                return "🎯";
            case "accepted":
                return "✅";
            case "rejected":
                return "❌";
            default:
                return "📝";
        }
    };

    return (
        <Card className={`${style.tableCard}`}>
            <Card.Header>
                <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
                    <span style={{ fontSize: "1rem" }}>📋</span>
                    <Card.Title as="h5" className="mb-0" style={{ fontSize: "0.9rem" }}>
                        Recent Applications
                    </Card.Title>
                </div>
            </Card.Header>
            <Card.Body className="p-0">
                <div className={style.tableWrapper}>
                    {jobs.length > 0 ? (
                        <Table hover className="mb-0">
                            <thead>
                                <tr>
                                    <th>Job Title</th>
                                    <th>Company</th>
                                    <th>Location</th>
                                    <th>Status</th>
                                    <th>Date Applied</th>
                                </tr>
                            </thead>
                            <tbody>
                                {jobs.map((job, index) => (
                                    <tr key={job.id || index}>
                                        <td style={{ fontWeight: "600", color: "var(--text-primary)" }}>{job.title}</td>
                                        <td>{job.company}</td>
                                        <td>{job.location}</td>
                                        <td>
                                            <Badge bg={getBadgeColor(job.status)} style={{ fontSize: "0.7rem" }}>
                                                {getStatusIcon(job.status)} {job.status}
                                            </Badge>
                                        </td>
                                        <td style={{ color: "var(--text-secondary)" }}>{job.date}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </Table>
                    ) : (
                        <div className={style.emptyState}>
                            <div className={style.emptyStateIcon}>📭</div>
                            <p>No applications yet. Start applying to jobs!</p>
                        </div>
                    )}
                </div>
            </Card.Body>
            <Card.Footer>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                    <small className="text-muted">Showing 5 of {jobs.length} applications</small>
                    <a
                        href="#"
                        style={{
                            fontSize: "0.8rem",
                            color: "var(--primary)",
                            textDecoration: "none",
                            fontWeight: "500",
                        }}
                    >
                        View All →
                    </a>
                </div>
            </Card.Footer>
        </Card>
    );
}
