import React, { useState, useEffect } from "react";
import { Card, Button, Form, Row, Col } from "react-bootstrap";
import { db } from "../firebase";
import { addDoc, updateDoc, doc, collection } from "firebase/firestore";
import "../css/JobManagerCard.css";

const JobManagerCard = ({ selectedJob, formType = "job" }) => {
	const [title, setTitle] = useState("");
	const [company, setCompany] = useState("");
	const [status, setStatus] = useState("Applied");
	const [date, setDate] = useState("");
	const [location, setLocation] = useState("");

	// Interview-specific state
	const [interviewDate, setInterviewDate] = useState("");
	const [interviewLocation, setInterviewLocation] = useState("");

	useEffect(() => {
		if (selectedJob) {
			setTitle(selectedJob.title);
			setCompany(selectedJob.company);
			setLocation(selectedJob.location);
			setStatus(selectedJob.status);
			setDate(selectedJob.date);
			setInterviewDate(selectedJob.interview?.date || "");
			setInterviewLocation(selectedJob.interview?.location || "");
		}
	}, [selectedJob, formType]);

	const handleSubmit = async (e) => {
		e.preventDefault();

		try {
			if (formType === "job") {
				if (selectedJob) {
					const jobRef = doc(db, "jobs", selectedJob.id);
					await updateDoc(jobRef, {
						title,
						company,
						location,
						status,
						date,
					});
					console.log("Job updated successfully!");
				} else {
					await addDoc(collection(db, "jobs"), {
						title,
						company,
						location,
						status,
						date,
						interview: false,
					});
					console.log("Job added successfully!");
				}
			} else if (formType === "interview") {
				// Adding an interview to a job
				const jobRef = doc(db, "jobs", selectedJob.id);
				await updateDoc(jobRef, {
					interview: {
						date: interviewDate,
						location: interviewLocation,
					},
				});
				console.log("Interview added successfully!");
			}

			window.location.reload();
		} catch (error) {
			console.error("Error saving job or interview:", error);
		}
	};

	return (
		<Card className="job-manager-card shadow-sm border-0 rounded-lg">
			<Card.Header className="text-center font-weight-bold">
				{formType === "job"
					? selectedJob
						? "Edit Job"
						: "Add Job"
					: "Add Interview"}
			</Card.Header>
			<Card.Body>
				<Form onSubmit={handleSubmit}>
					{formType === "job" ? (
						<>
							{/* Job Form */}
							<Form.Group>
								<Form.Label>Job Title</Form.Label>
								<Form.Control
									type="text"
									name="title"
									value={title}
									onChange={(e) => setTitle(e.target.value)}
									required
								/>
							</Form.Group>
							<Form.Group>
								<Form.Label>Company</Form.Label>
								<Form.Control
									type="text"
									name="company"
									value={company}
									onChange={(e) => setCompany(e.target.value)}
									required
								/>
							</Form.Group>
							<Form.Group>
								<Form.Label>Location</Form.Label>
								<Form.Control
									type="text"
									name="location"
									value={location}
									onChange={(e) => setLocation(e.target.value)}
									required
								/>
							</Form.Group>
							<Row>
								<Col xs={6}>
									<Form.Group>
										<Form.Label>Status</Form.Label>
										<Form.Select
											name="status"
											value={status}
											onChange={(e) => setStatus(e.target.value)}
											required>
											<option value="Applied">Applied</option>
											<option value="Interview">Interview</option>
											<option value="Rejected">Rejected</option>
											<option value="Accepted">Accepted</option>
										</Form.Select>
									</Form.Group>
								</Col>
								<Col xs={6}>
									<Form.Group>
										<Form.Label>Date Applied</Form.Label>
										<Form.Control
											type="date"
											name="date"
											value={date}
											onChange={(e) => setDate(e.target.value)}
											required
										/>
									</Form.Group>
								</Col>
							</Row>
						</>
					) : (
						<>
							{/* Interview Form */}
							<Form.Group>
								<Form.Label>Job Title</Form.Label>
								<Form.Control
									type="text"
									name="title"
									value={title}
									onChange={(e) => setTitle(e.target.value)}
									required
								/>
							</Form.Group>
							<Form.Group>
								<Form.Label>Interview Date</Form.Label>
								<Form.Control
									type="date"
									name="interviewDate"
									value={interviewDate}
									onChange={(e) => setInterviewDate(e.target.value)}
									required
								/>
							</Form.Group>
							<Form.Group>
								<Form.Label>Interview Location</Form.Label>
								<Form.Control
									type="text"
									name="interviewLocation"
									value={interviewLocation}
									onChange={(e) => setInterviewLocation(e.target.value)}
									required
								/>
							</Form.Group>
						</>
					)}

					<Button variant="primary" type="submit" className="btn-block">
						{formType === "job"
							? selectedJob
								? "Edit Job"
								: "Add Job"
							: "Add Interview"}
					</Button>
				</Form>
			</Card.Body>
		</Card>
	);
};

export default JobManagerCard;
