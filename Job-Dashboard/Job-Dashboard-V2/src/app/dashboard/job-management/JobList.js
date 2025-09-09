"use client";

import React, { useEffect, useState } from "react";
import { db } from "../../firebaseConfig";
import { collection, getDocs, orderBy, query, deleteDoc, doc } from "firebase/firestore";
import { Card, ListGroup, Button, Row, Col } from "react-bootstrap";
import { Trash } from "react-bootstrap-icons";

import styles from "./styles.module.css";

export default function JobList({ onEditJob }) {
	const [jobs, setJobs] = useState([]);

	const fetchJobs = async () => {
		const jobsCollection = await query(collection(db, "jobs"), orderBy("date", "desc"));
		const jobSnapshot = await getDocs(jobsCollection);
		const jobList = jobSnapshot.docs.map((doc) => ({
			id: doc.id,
			...doc.data(),
		}));
		setJobs(jobList);
	};

	useEffect(() => {
		fetchJobs();
	}, []);

	const handleEdit = (job) => {
		const formattedJob = {
			...job,
			dateApplied: job.date ? new Date(job.date + "T00:00:00").toISOString().split("T")[0] : "",
		};
		onEditJob(formattedJob);
	};

	const handleDelete = async (jobId) => {
		if (window.confirm("Are you sure you want to delete this job application?")) {
			try {
				await deleteDoc(doc(db, "jobs", jobId));
				await fetchJobs(); // Refresh the list after deletion
			} catch (error) {
				console.error("Error deleting job:", error);
				alert("Failed to delete job. Please try again.");
			}
		}
	};

	const getStatusClass = (status) => {
		switch (status) {
			case "Applied":
				return "status-applied";
			case "Interview Scheduled":
				return "status-interview";
			case "Offer Received":
				return "status-offer";
			case "Rejected":
				return "status-rejected";
			default:
				return "";
		}
	};

	return (
		<Card>
			<Card.Header role="heading" aria-level="2">
				<Card.Title>Job List</Card.Title>
			</Card.Header>
			<Card.Body className={styles.listgroup}>
				<ListGroup role="list">
					{jobs.map((job) => (
						<ListGroup.Item key={job.id} role="listitem">
							<Row>
								<Col xs={12} md={9}>
									<div>
										<h6>
											{job.title} <span aria-label="at">@{job.company}</span>
										</h6>
										<br />
										<p>
											<span aria-label="Location">• {job.location}</span> •{" "}
											<span className={`job-status ${getStatusClass(job.status)}`} aria-label={`Status: ${job.status}`}>
												{job.status}
											</span>{" "}
											• <span aria-label="Interview Status">{job.interviewScheduled ? "Interview Scheduled" : "No Interview"}</span> •{" "}
											<span aria-label="Application Date">Applied on: {job.date ? new Date(job.date + "T00:00:00").toLocaleDateString() : "N/A"}</span>
										</p>
									</div>
								</Col>
								<Col xs={12} md={3}>
									<Button variant="primary" onClick={() => handleEdit(job)} aria-label={`Edit ${job.title} at ${job.company}`}>
										Edit
									</Button>
									<Button variant="danger" onClick={() => handleDelete(job.id)} aria-label={`Delete ${job.title} at ${job.company}`}>
										<Trash aria-hidden="true" />
									</Button>
								</Col>
							</Row>
						</ListGroup.Item>
					))}
				</ListGroup>
			</Card.Body>
		</Card>
	);
}
