"use client";

import React from "react";
import { Container, Row, Col, Card, Table, Button } from "react-bootstrap";

export default function OverView() {
	const jobs = [
		{
			title: "Software Engineer, Developer Relations",
			company: "Epic Games",
			date: "6/13/2025",
			status: "pending",
		},
		{ title: "Web QA Specialist", company: "Nintendo", date: "6/13/2025", status: "pending" },
		{ title: "Software Engineer I", company: "ESPN", date: "6/13/2025", status: "pending" },
		{ title: "Software Engineer I", company: "ESPN", date: "6/13/2025", status: "pending" },
		{ title: "Software Engineer I", company: "ESPN", date: "6/13/2025", status: "pending" },
		{ title: "Software Engineer I", company: "ESPN", date: "6/13/2025", status: "pending" },
		{ title: "Software Engineer I", company: "ESPN", date: "6/13/2025", status: "pending" },
	];

	const statusData = [
		{ title: "Applied", value: 30 },
		{ title: "Interviewed", value: 0 },
		{ title: "Offered", value: 0 },
		{ title: "Rejected", value: 20 },
	];

	const StatusCard = ({ title, value }) => (
		<Col md="3" className="p-3 d-flex align-items-center justify-content-evenly">
			<Card className="h-100 w-100" style={{ background: "salmon" }}>
				<Card.Header>
					<h4>{title}</h4>
				</Card.Header>
				<Card.Body>
					<h5>{value}</h5>
				</Card.Body>
			</Card>
		</Col>
	);

	return (
		<Container fluid style={{ height: "100%", background: "white" }}>
			{/* <Row style={{ height: "auto" }}>
				<Col lg="3" className="p-1 d-flex align-items-center justify-content-center">
					<Container fluid className="h-100">
						<Row className="h-100">
							{statusData.map((stat, idx) => (
								<StatusCard key={idx} title={stat.title} value={stat.value} />
							))}
						</Row>
					</Container>
				</Col>
			</Row>
			<Row>
				<Col lg={4} className="p-1">
					<p className="m-0">Pie Chat</p>
					<p className="m-0">Pie Chat</p>
					<p className="m-0">Pie Chat</p>
					<p className="m-0">Pie Chat</p>
					<p className="m-0">Pie Chat</p>
					<p className="m-0">Pie Chat</p>
					<p className="m-0">Pie Chat</p>
					<p className="m-0">Pie Chat</p>
					<p className="m-0">Pie Chat</p>
					<p className="m-0">Pie Chat</p>
					<p className="m-0">Pie Chat</p>
				</Col>
				<Col className="p-1 d-flex align-items-center justify-content-center">Pie Chat</Col>
			</Row>
			<Row style={{ height: "auto" }}>
				<Col lg={5} className="p-1 d-flex align-items-center justify-content-center">
					<Card className="h-100 w-100">
						<Card.Header>
							<h5>Recent Applications</h5>
						</Card.Header>
						<Card.Body className="p-0">
							<Table bordered hover className="m-0">
								<thead>
									<tr>
										<th>Job Title</th>
										<th>Company</th>
										<th>Date</th>
									</tr>
								</thead>
								<tbody>
									{jobs.map((job, idx) => (
										<tr key={idx}>
											<td>{job.title}</td>
											<td>{job.company}</td>
											<td>{job.date}</td>
										</tr>
									))}
								</tbody>
							</Table>
						</Card.Body>
					</Card>
				</Col>
			</Row> */}
			<Row style={{ height: "auto" }}>
				{statusData.map((stat, idx) => (
					<StatusCard key={idx} title={stat.title} value={stat.value} />
				))}
			</Row>
			<Row className="pe-3" style={{ height: "auto" }}>
				<Col lg={7} className="p-3 d-flex align-items-center justify-content-center">
					<Container>
						<Row className="pb-3">
							<Col className="border border-black">Search Bar</Col>
						</Row>
						<Row className="pb-3">
							<Col>
								<Button className="w-100">All</Button>
							</Col>
							<Col>
								<Button className="w-100">Interviewing</Button>
							</Col>
							<Col>
								<Button className="w-100">Reject</Button>
							</Col>
							<Col>
								<Button className="w-100">Offer</Button>
							</Col>
						</Row>
						<Row>
							<Col className="p-0">
								<Card>
									<Card.Header>
										<h5>Recent Applications</h5>
									</Card.Header>
									<Card.Body className="p-0">
										<Table bordered hover className="m-0">
											<thead>
												<tr>
													<th>Job Title</th>
													<th>Company</th>
													<th>Date</th>
													<th>Status</th>
												</tr>
											</thead>
											<tbody>
												{jobs.map((job, idx) => (
													<tr key={idx}>
														<td>{job.title}</td>
														<td>{job.company}</td>
														<td>{job.date}</td>
														<td>{job.status}</td>
													</tr>
												))}
											</tbody>
										</Table>
									</Card.Body>
								</Card>
							</Col>
						</Row>
					</Container>
				</Col>
			</Row>
		</Container>
	);
}
