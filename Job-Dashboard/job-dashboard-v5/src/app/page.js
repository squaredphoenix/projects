"use client";
import React from "react";
import { Row, Col, Card, Spinner, Alert, Container } from "react-bootstrap";
import style from "./page.module.css";

import useApplications from "../hooks/useApplications";
import ApplicationStatusChart from "./components/Overview/applicationStatusChart";
import JobStatusCards from "./components/Overview/JobStatusCards";
import RecentApplicationsTable from "./components/Overview/RecentApplicationsTable";
import ApplicationGoalsCard from "./components/Overview/ApplicationGoalsCard";

export default function Home() {
    const { jobs, isLoading, error } = useApplications();

    const jobsToDisplay = jobs.slice(0, 5);

    if (isLoading) {
        return (
            <main className={style.main}>
                <Container className={style.loadingContainer}>
                    <Spinner animation="border" variant="primary" style={{ width: "3rem", height: "3rem" }} />
                    <p className="text-muted mt-3">Loading your dashboard...</p>
                </Container>
            </main>
        );
    }

    if (error) {
        return (
            <main className={style.main}>
                <Container>
                    <Alert variant="danger" className="shadow-sm">
                        <Alert.Heading>⚠️ Error Loading Dashboard</Alert.Heading>
                        <p className="mb-0">{error}</p>
                    </Alert>
                </Container>
            </main>
        );
    }

    return (
        <main className={style.main}>
            <Container>
                <Row className={style.pageHeader}>
                    <Col>
                        <h1 className={style.pageTitle}>
                            <span>📊</span>
                            Job Application Dashboard - <div className={style.pageSubtitle}>Track and manage your job applications in one place</div>
                        </h1>
                    </Col>
                </Row>

                <Row className="g-3">
                    <Col lg={6}>
                        <JobStatusCards jobs={jobs} />
                    </Col>

                    <Col lg={6}>
                        <Card className={`${style.chartCard}`}>
                            <Card.Header>
                                <Card.Title as="h6" className="mb-0">
                                    Application Status Distribution
                                </Card.Title>
                            </Card.Header>
                            <Card.Body className={style.chartContainer}>
                                <ApplicationStatusChart jobs={jobs} />
                            </Card.Body>
                        </Card>
                    </Col>
                </Row>

                <div className={style.sectionDivider}></div>

                <Row className="g-3">
                    <Col lg={9}>
                        <RecentApplicationsTable jobs={jobsToDisplay} />
                    </Col>

                    <Col lg={3}>
                        <ApplicationGoalsCard jobs={jobs} />
                    </Col>
                </Row>
            </Container>
        </main>
    );
}
