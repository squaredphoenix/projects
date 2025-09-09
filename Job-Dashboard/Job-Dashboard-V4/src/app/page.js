// "use client";

// import { useState } from "react";
// import { Container, Row, Col, Card, Table, ToggleButtonGroup, ToggleButton, ProgressBar } from "react-bootstrap";
// import "bootstrap/dist/css/bootstrap.min.css";

// const themes = {
// 	light: {
// 		background: "#f8f9fa",
// 		cardBg: "white",
// 		text: "#212529",
// 	},
// 	dark: {
// 		background: "#212529",
// 		cardBg: "#343a40",
// 		text: "#f8f9fa",
// 	},
// 	pastel: {
// 		background: "#f3edf7",
// 		cardBg: "#ffe0f0",
// 		text: "#5a5a5a",
// 	},
// };

// const StatusCard = ({ title, value, theme }) => (
// 	<Col xs={12} sm={6} md={4} lg={3}>
// 		<Card style={{ backgroundColor: theme.cardBg, color: theme.text }} className="h-100">
// 			<Card.Header>
// 				<h4>{title}</h4>
// 			</Card.Header>
// 			<Card.Body>
// 				<h5>{value}</h5>
// 			</Card.Body>
// 		</Card>
// 	</Col>
// );

// export default function Home() {
// 	const [currentTheme, setCurrentTheme] = useState("pastel");
// 	const theme = themes[currentTheme];

// const statusData = [
// 	{ title: "Applied", value: 30 },
// 	{ title: "Interviewed", value: 0 },
// 	{ title: "Offered", value: 0 },
// 	{ title: "Rejected", value: 20 },
// ];

// 	const timeData = [
// 		{ title: "Apps This Week", value: "7 / 10", progress: 70 },
// 		{ title: "Apps This Month", value: 22 },
// 		{ title: "Days Since Last App", value: 4 },
// 		{ title: "Upcoming Interviews", value: 2 },
// 		{ title: "Oldest Active App", value: "45 days" },
// 	];

// const jobs = [
// 	{
// 		title: "Software Engineer, Developer Relations",
// 		company: "Epic Games",
// 		date: "6/13/2025",
// 	},
// 	{ title: "Web QA Specialist", company: "Nintendo", date: "6/13/2025" },
// 	{ title: "Software Engineer I", company: "ESPN", date: "6/13/2025" },
// ];

// 	return (
// 		<div
// 			style={{
// 				backgroundColor: theme.background,
// 				padding: "1rem",
// 				color: theme.text,
// 			}}
// 		>
// 			<Container>
// 				<Row className="mb-3">
// 					<Col className="text-end">
// 						<ToggleButtonGroup type="radio" name="themeOptions" value={currentTheme} onChange={setCurrentTheme}>
// 							<ToggleButton id="t1" value="light" variant="outline-secondary">
// 								Light
// 							</ToggleButton>
// 							<ToggleButton id="t2" value="dark" variant="outline-secondary">
// 								Dark
// 							</ToggleButton>
// 							<ToggleButton id="t3" value="pastel" variant="outline-secondary">
// 								Pastel
// 							</ToggleButton>
// 						</ToggleButtonGroup>
// 					</Col>
// 				</Row>
// 				<Row className="mb-3">
// 					{statusData.map((stat, idx) => (
// 						<StatusCard key={idx} title={stat.title} value={stat.value} theme={theme} />
// 					))}
// 				</Row>
// 				{/* <Row className="d-fex justify-content-evenly">
// 					{timeData.map((item, idx) => (
// 						<Col xs={12} sm={6} md={4} lg={2} className="mb-3" key={idx}>
// 							<Card style={{ backgroundColor: theme.cardBg, color: theme.text }} className="h-100">
// 								<Card.Header>
// 									<h4>{item.title}</h4>
// 								</Card.Header>
// 								<Card.Body>
// 									<h5>{item.value}</h5>
// 									{item.progress !== undefined && <ProgressBar now={item.progress} label={`${item.progress}%`} className="mt-2" />}
// 								</Card.Body>
// 							</Card>
// 						</Col>
// 					))}
// 				</Row> */}
// 				<Row className="mb-3">
// 					<Col>
// 						<Card style={{ backgroundColor: theme.cardBg, color: theme.text }} className="h-100">
// 							<Card.Header>
// 								<h4>Pie Chart Placeholder</h4>
// 							</Card.Header>
// 							<Card.Body>
// 								<div className="text-center text-muted">[Insert Pie Chart Component Here]</div>
// 							</Card.Body>
// 						</Card>
// 					</Col>
// 					<Col>
// 						<Card style={{ backgroundColor: theme.cardBg, color: theme.text }} className="h-100">
// 							<Card.Header>
// 								<h4>Extra Info</h4>
// 							</Card.Header>
// 							<Card.Body>
// 								{[...Array(6)].map((_, i) => (
// 									<p key={i}>000</p>
// 								))}
// 							</Card.Body>
// 						</Card>
// 					</Col>
// 				</Row>
// 				<Row>
// 					<Col>
// <Card style={{ backgroundColor: theme.cardBg, color: theme.text }} className="h-100">
// 	<Card.Header>
// 		<h4>Recent Applications</h4>
// 	</Card.Header>
// 	<Card.Body>
// 		<Table bordered hover variant={currentTheme === "dark" ? "dark" : undefined}>
// 			<thead>
// 				<tr>
// 					<th>Job Title</th>
// 					<th>Company</th>
// 					<th>Date</th>
// 				</tr>
// 			</thead>
// 			<tbody>
// 				{jobs.map((job, idx) => (
// 					<tr key={idx}>
// 						<td>{job.title}</td>
// 						<td>{job.company}</td>
// 						<td>{job.date}</td>
// 					</tr>
// 				))}
// 			</tbody>
// 		</Table>
// 	</Card.Body>
// </Card>
// 					</Col>
// 				</Row>
// 			</Container>
// 		</div>
// 	);
// }

"use client";

import { Container } from "react-bootstrap";

export default function Home() {
	return (
		<Container>
			<h1>Welcome to the Home Page</h1>
			<p>This is the main content area.</p>
		</Container>
	);
}
