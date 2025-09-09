import { Row, Col, Card } from "react-bootstrap";
import React, { useEffect, useState } from "react";
import { db } from "../../firebaseConfig";
import { collection, getDocs } from "firebase/firestore";

export default function KeyMetrics() {
	const [statuses, setStatuses] = useState({
		Applied: 0,
		"Interview Scheduled": 0,
		"Offer Received": 0,
		Rejected: 0,
	});

	const [total, setTotal] = useState(0);

	useEffect(() => {
		const fetchJobStatus = async () => {
			try {
				const jobsCollection = collection(db, "jobs");
				const jobSnapshot = await getDocs(jobsCollection);
				const newStatuses = { ...statuses };

				jobSnapshot.forEach((doc) => {
					const jobData = doc.data();
					if (newStatuses.hasOwnProperty(jobData.status)) {
						newStatuses[jobData.status] += 1;
					}
				});

				setStatuses(newStatuses);
				setTotal(Object.values(newStatuses).reduce((acc, count) => acc + count, 0));
			} catch (error) {
				console.error("Error fetching job statuses:", error);
			}
		};

		fetchJobStatus();
	}, []);

	return (
		<div>
			<h2>Key Metrics</h2>
			<p>Summary of stats like jobs applied, interviews scheduled, offers received, and rejections.</p>
			<Row className="mb-4 justify-content-center">
				{[
					{ title: "Jobs Applied", count: total },
					{ title: "Pending", count: statuses.Applied },
					{ title: "Interviews Scheduled", count: statuses["Interview Scheduled"] },
					{ title: "Offers Received", count: statuses["Offer Received"] },
					{ title: "Rejections", count: statuses.Rejected },
				].map((metric, index) => (
					<Col key={index} md={2} className="mb-3">
						<Card>
							<Card.Header>
								<Card.Title className="text-center">{metric.title}</Card.Title>
							</Card.Header>
							<Card.Body>
								<h2 className="text-center">{metric.count}</h2>
							</Card.Body>
						</Card>
					</Col>
				))}
			</Row>
		</div>
	);
}
