import React from "react";
import { Card, Badge } from "react-bootstrap";
import style from "../../page.module.css";

export default function ApplicationGoalsCard({ jobs }) {
    let count = 0;

    jobs.forEach((job) => {
        const inputMonth = new Date(job.date).getMonth();
        const currentMonth = new Date().getMonth();

        const inputYear = new Date(job.date).getFullYear();
        const currentYear = new Date().getFullYear();

        if (inputMonth === currentMonth && inputYear === currentYear) {
            count++;
        }
    });

    const monthly = { current: count, goal: 20, percentage: (count / 20) * 100 };
    const weekly = { current: count, goal: 5, percentage: (count / 5) * 100 };

    return (
        <Card className={`${style.goalCard} h-100`}>
            <Card.Header>
                <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
                    <span style={{ fontSize: "1rem" }}>🎯</span>
                    <Card.Title as="h5" className="mb-0" style={{ fontSize: "0.9rem" }}>
                        Application Goals
                    </Card.Title>
                </div>
            </Card.Header>
            <Card.Body style={{ padding: "1rem" }}>
                <div className={style.goalSection}>
                    <div className={style.goalHeader}>
                        <Badge
                            pill
                            style={{
                                background: "rgba(255, 255, 255, 0.25)",
                                fontSize: "0.7rem",
                                padding: "0.375rem 0.75rem",
                            }}
                        >
                            📅 Monthly Goal
                        </Badge>
                        <span className={style.goalPercentage}>{Math.round(monthly.percentage)}%</span>
                    </div>
                    <div className={style.goalProgress}>
                        {monthly.current} / {monthly.goal} Applications
                    </div>
                    <div className="progress mt-2" style={{ height: "0.5rem" }}>
                        <div className="progress-bar" role="progressbar" style={{ width: `${monthly.percentage}%` }} aria-valuenow={monthly.percentage} aria-valuemin="0" aria-valuemax="100"></div>
                    </div>
                </div>

                <div className={style.goalSection}>
                    <div className={style.goalHeader}>
                        <Badge
                            pill
                            style={{
                                background: "rgba(255, 255, 255, 0.25)",
                                fontSize: "0.7rem",
                                padding: "0.375rem 0.75rem",
                            }}
                        >
                            📆 Weekly Goal
                        </Badge>
                        <span className={style.goalPercentage}>{Math.round(weekly.percentage)}%</span>
                    </div>
                    <div className={style.goalProgress}>
                        {weekly.current} / {weekly.goal} Applications
                    </div>
                    <div className="progress mt-2" style={{ height: "0.5rem" }}>
                        <div className="progress-bar" role="progressbar" style={{ width: `${weekly.percentage}%` }} aria-valuenow={weekly.percentage} aria-valuemin="0" aria-valuemax="100"></div>
                    </div>
                </div>

                <div
                    style={{
                        marginTop: "1rem",
                        padding: "0.75rem",
                        background: "rgba(255, 255, 255, 0.1)",
                        borderRadius: "0.5rem",
                        fontSize: "0.8rem",
                        lineHeight: "1.5",
                    }}
                >
                    <p style={{ margin: 0, opacity: 0.9 }}>💪 Keep up the momentum!</p>
                </div>
            </Card.Body>
        </Card>
    );
}
