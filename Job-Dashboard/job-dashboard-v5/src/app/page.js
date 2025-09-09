"use client";
import React from "react";
import { Table, Row, Col, Card } from "react-bootstrap";
import style from "./page.module.css"; // Assuming you have a CSS module for styles

export default function Home() {
    return (
        <main className={`${style.main}`}>
            <h1>Overview</h1>
            <Row className="d-flex flex-wrap gap-5">
                <Col>
                    <Card className="h-100">
                        <Card.Header>
                            <Card.Title>Appied</Card.Title>
                        </Card.Header>
                        <Card.Body>
                            <h3>50</h3>
                        </Card.Body>
                    </Card>
                </Col>
                <Col>
                    <Card className="h-100">
                        <Card.Header>
                            <Card.Title>Interview</Card.Title>
                        </Card.Header>
                        <Card.Body>
                            <h3>0</h3>
                        </Card.Body>
                    </Card>
                </Col>
                <Col>
                    <Card className="h-100">
                        <Card.Header>
                            <Card.Title>Offered</Card.Title>
                        </Card.Header>
                        <Card.Body>
                            <h3>0</h3>
                        </Card.Body>
                    </Card>
                </Col>
                <Col>
                    <Card className="h-100">
                        <Card.Header>
                            <Card.Title>Rejected</Card.Title>
                        </Card.Header>
                        <Card.Body>
                            <h3>40</h3>
                        </Card.Body>
                    </Card>
                </Col>
            </Row>
            <Row className="gap-3">
                <Col>
                    <Card className="h-100">
                        <Card.Header>
                            <Card.Title>Recent Jobs</Card.Title>
                        </Card.Header>
                        <Card.Body className="p-2">
                            <Table bordered className={`${style.table}`}>
                                <thead>
                                    <tr>
                                        <th>Job</th>
                                        <th>Company</th>
                                        <th>Date</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    <tr>
                                        <td>Software Engineer</td>
                                        <td>Tech Corp</td>
                                        <td>01-10-2025</td>
                                    </tr>
                                    <tr>
                                        <td>Data Analyst</td>
                                        <td>Data Solutions</td>
                                        <td>01-10-2025</td>
                                    </tr>
                                    <tr>
                                        <td>Product Manager</td>
                                        <td>Innovate Inc.</td>
                                        <td>01-10-2025</td>
                                    </tr>
                                    <tr>
                                        <td>Product Manager</td>
                                        <td>Innovate</td>
                                        <td>01-10-2025</td>
                                    </tr>
                                    <tr>
                                        <td>Product Manager</td>
                                        <td>Innovate Inc.</td>
                                        <td>01-10-2025</td>
                                    </tr>
                                    <tr>
                                        <td>Product Manager</td>
                                        <td>Inc.</td>
                                        <td>01-10-2025</td>
                                    </tr>
                                </tbody>
                            </Table>
                        </Card.Body>
                    </Card>
                </Col>
                <Col lg={3}>
                    <Card className={`${style.goal} w-100`}>
                        <Card.Header>
                            <Card.Title>Goal</Card.Title>
                        </Card.Header>
                        <Card.Body className="p-3">
                            <div className="mb-3">
                                <span className="badge bg-primary p-1 me-2">Monthly</span>
                                <strong>50</strong> / 60
                                <span className="float-end text-primary">83%</span>
                                <div className="progress mt-1 bg-light">
                                    <div className="progress-bar" style={{ width: "83%" }}></div>
                                </div>
                            </div>
                            <div className="mb-3">
                                <span className="badge bg-success p-1 me-2">Weekly</span>
                                <strong>12</strong> / 15
                                <span className="float-end text-success">80%</span>
                                <div className="progress mt-1">
                                    <div className="progress-bar bg-success" style={{ width: "80%" }}></div>
                                </div>
                            </div>
                            <div>
                                <span className="badge bg-info p-1 me-2">Daily</span>
                                <strong>1</strong> / 2<span className="float-end text-info">50%</span>
                                <div className="progress mt-1">
                                    <div className="progress-bar bg-info" style={{ width: "50%" }}></div>
                                </div>
                            </div>
                        </Card.Body>
                    </Card>
                </Col>
            </Row>
            <Row className="gap-3">
                <Col>
                    <Card className="h-100">
                        <Card.Header>
                            <Card.Title>Recent Jobs</Card.Title>
                        </Card.Header>
                        <Card.Body className="p-2">
                            <Table bordered className={`${style.table}`}>
                                <thead>
                                    <tr>
                                        <th>Job</th>
                                        <th>Company</th>
                                        <th>Date</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    <tr>
                                        <td>Software Engineer</td>
                                        <td>Tech Corp</td>
                                        <td>01-10-2025</td>
                                    </tr>
                                    <tr>
                                        <td>Data Analyst</td>
                                        <td>Data Solutions</td>
                                        <td>01-10-2025</td>
                                    </tr>
                                    <tr>
                                        <td>Product Manager</td>
                                        <td>Innovate Inc.</td>
                                        <td>01-10-2025</td>
                                    </tr>
                                    <tr>
                                        <td>Product Manager</td>
                                        <td>Innovate</td>
                                        <td>01-10-2025</td>
                                    </tr>
                                    <tr>
                                        <td>Product Manager</td>
                                        <td>Innovate Inc.</td>
                                        <td>01-10-2025</td>
                                    </tr>
                                    <tr>
                                        <td>Product Manager</td>
                                        <td>Inc.</td>
                                        <td>01-10-2025</td>
                                    </tr>
                                </tbody>
                            </Table>
                        </Card.Body>
                    </Card>
                </Col>
                <Col lg={3}>
                    <Card className={`${style.goal} w-100`}>
                        <Card.Header>
                            <Card.Title>Goal</Card.Title>
                        </Card.Header>
                        <Card.Body className="p-3">
                            <div className="mb-3">
                                <span className="badge bg-primary p-1 me-2">Monthly</span>
                                <strong>50</strong> / 60
                                <span className="float-end text-primary">83%</span>
                                <div className="progress mt-1 bg-light">
                                    <div className="progress-bar" style={{ width: "83%" }}></div>
                                </div>
                            </div>
                            <div className="mb-3">
                                <span className="badge bg-success p-1 me-2">Weekly</span>
                                <strong>12</strong> / 15
                                <span className="float-end text-success">80%</span>
                                <div className="progress mt-1">
                                    <div className="progress-bar bg-success" style={{ width: "80%" }}></div>
                                </div>
                            </div>
                            <div>
                                <span className="badge bg-info p-1 me-2">Daily</span>
                                <strong>1</strong> / 2<span className="float-end text-info">50%</span>
                                <div className="progress mt-1">
                                    <div className="progress-bar bg-info" style={{ width: "50%" }}></div>
                                </div>
                            </div>
                        </Card.Body>
                    </Card>
                </Col>
            </Row>
        </main>
    );
}
