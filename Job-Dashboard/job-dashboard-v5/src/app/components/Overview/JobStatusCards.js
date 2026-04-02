import { React, useEffect, useState } from "react";
import { Card, Col, Row } from "react-bootstrap";
import style from "../../page.module.css";

export default function JobStatusCards({ jobs }) {
    const [applied, setApplied] = useState(0);
    const [rejected, setRejected] = useState(0);
    const [interviews, setInterviews] = useState(0);
    const [accepted, setAccepted] = useState(0);

    useEffect(() => {
        let appliedCount = 0;
        let rejectedCount = 0;
        let interviewsCount = 0;
        let acceptedCount = 0;

        jobs.forEach((job) => {
            if (job.status === "Applied") {
                appliedCount++;
            } else if (job.status === "Rejected") {
                rejectedCount++;
            } else if (job.status === "Interview") {
                interviewsCount++;
            } else if (job.status === "Accepted") {
                acceptedCount++;
            }
        });

        setApplied(appliedCount);
        setRejected(rejectedCount);
        setInterviews(interviewsCount);
        setAccepted(acceptedCount);
    }, [jobs]);

    const cardsData = [
        {
            title: "Total Applications",
            count: applied + interviews + accepted + rejected,
            icon: "📝",
            gradient: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
            textColor: "#667eea",
        },
        {
            title: "Active",
            count: applied,
            icon: "⏳",
            gradient: "linear-gradient(135deg, #4f46e5 0%, #4338ca 100%)",
            textColor: "#4f46e5",
        },
        {
            title: "Interviews",
            count: interviews,
            icon: "🎯",
            gradient: "linear-gradient(135deg, #06b6d4 0%, #0891b2 100%)",
            textColor: "#06b6d4",
        },
        {
            title: "Offers",
            count: accepted,
            icon: "✅",
            gradient: "linear-gradient(135deg, #10b981 0%, #059669 100%)",
            textColor: "#10b981",
        },
        {
            title: "Rejected",
            count: rejected,
            icon: "❌",
            gradient: "linear-gradient(135deg, #ef4444 0%, #dc2626 100%)",
            textColor: "#ef4444",
        },
    ];

    return (
        <Row className="g-3">
            {cardsData.map((card, index) => (
                <Col xs={6} md={4} lg={4} key={index}>
                    <Card
                        className={`${style.statsCard}`}
                        style={{
                            border: "none",
                            overflow: "hidden",
                        }}
                    >
                        <Card.Header
                            style={{
                                background: card.gradient,
                                color: "white",
                                padding: "0.875rem 1rem",
                                borderBottom: "none",
                            }}
                        >
                            <div
                                style={{
                                    display: "flex",
                                    alignItems: "center",
                                    gap: "0.5rem",
                                    fontSize: "0.875rem",
                                    fontWeight: "600",
                                }}
                            >
                                <span style={{ fontSize: "1.25rem" }}>{card.icon}</span>
                                <span>{card.title}</span>
                            </div>
                        </Card.Header>
                        <Card.Body className={style.statsCardBody}>
                            <h2 className={style.statsNumber} style={{ color: card.textColor }}>
                                {card.count}
                            </h2>
                        </Card.Body>
                    </Card>
                </Col>
            ))}
        </Row>
    );
}
