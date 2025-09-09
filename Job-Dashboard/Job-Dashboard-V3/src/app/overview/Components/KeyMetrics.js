"use client";

import { Row, Col, Card } from "react-bootstrap";
import React, { useEffect, useState } from "react";
import { db } from "../../firebaseConfig";
import { collection, getDocs } from "firebase/firestore";
import styles from "./page.module.css";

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
			<Row className="justify-content-evenly">
				{[
					{ title: "Jobs", count: total },
					{ title: "Pending", count: statuses.Applied },
					{ title: "Interviews", count: statuses["Interview Scheduled"] },
					{ title: "Offers Received", count: statuses["Offer Received"] },
					{ title: "Rejections", count: statuses.Rejected },
				].map((metric, index) => (
					<Col key={index} xs={6} md={4} lg={2} className="mb-4">
						<Card className="w-100 h-100 ">
							<Card.Header className={`${styles.cardHeader} d-flex justify-content-center align-items-center`}>
								<Card.Title className={styles.cardTitle}>{metric.title}</Card.Title>
							</Card.Header>
							<Card.Body className={`${styles.cardBody} d-flex justify-content-center align-items-center`}>
								<h2 className="d-flex justify-content-center align-items-center">{metric.count}</h2>
							</Card.Body>
						</Card>
					</Col>
				))}
			</Row>
		</div>
	);
}
