"use client";

import React, { useEffect, useState } from "react";
import { db } from "../../firebaseConfig";
import { collection, getDocs, orderBy, query, deleteDoc, doc } from "firebase/firestore";
import { Card, ListGroup, Button, Row, Col, Table } from "react-bootstrap";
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
			<Card.Header role="heading" aria-level="2" className={styles.cardHeader}>
				<Card.Title className={styles.cardTitle}>Job List</Card.Title>
			</Card.Header>
			<Card.Body className={styles.cardBody}>
				<Table responsive bordered hover className="mb-0">
					<thead className="thead-dark">
						<tr>
							<th className={styles.tableHeader}>Job Title</th>
							<th className={styles.tableHeader}>Company</th>
							<th className={styles.tableHeader}>Location</th>
							<th className={styles.tableHeader}>Status</th>
							<th className={styles.tableHeader}>Date</th>
							<th className={styles.tableHeader}>Edit</th>
						</tr>
					</thead>
					<tbody>
						{jobs.map((job, index) => (
							<tr key={job.id}>
								<td className={styles.tableCell}>{job.title}</td>
								<td className={styles.tableCell}>{job.company}</td>
								<td className={styles.tableCell}>{job.location}</td>
								<td className={`${styles.tableCell} ${styles[getStatusClass(job.status)]}`}>{job.status}</td>
								<td className={styles.tableCell}>{job.date ? new Date(job.date + "T00:00:00").toLocaleDateString() : "N/A"}</td>
								<td className={`${styles.tableCell} ${styles.actionColumn}`}>
									<div className="d-flex justify-content-center gap-2">
										<Button variant="info" onClick={() => handleEdit(job)} className={styles.btn}>
											Edit
										</Button>
										<Button variant="danger" onClick={() => handleDelete(job.id)} className={styles.btn}>
											<Trash />
										</Button>
									</div>
								</td>
							</tr>
						))}
					</tbody>
				</Table>
			</Card.Body>
		</Card>
	);
}
