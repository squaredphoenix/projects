"use client";
import React from "react";
import { Row, Col, Container } from "react-bootstrap";
import KeyMetrics from "./Components/KeyMetrics";
import StatusTracking from "./Components/StatusTracker";
import UpcomingInterviews from "./Components/UpcomingInterviews";

export default function Overview() {
	return (
		<Container fluid className="h-100">
			<Row>
				<Col lg={12} className="mb-4">
					<h1>Overview Dashboard</h1>
				</Col>
			</Row>
			<Row>
				<Col lg={12}>
					<KeyMetrics />
				</Col>
				<Col lg={5}>
					<div className="h-100">
						<StatusTracking />
					</div>
				</Col>
				<Col lg={7}>
					<div className="h-100">
						<UpcomingInterviews />
					</div>
				</Col>
			</Row>
		</Container>
	);
}
