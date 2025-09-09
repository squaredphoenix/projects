import React from "react";
import { Card, Table, Button } from "react-bootstrap";
import "../css/JobListCard.css";

const JobListCard = ({ jobs, setSelectedJob, setSelectedFormType }) => {
	const formatDate = (date) => {
		const [year, month, day] = date.split("-");
		return `${month}-${day}-${year}`;
	};

	return (
		<Card className="job-list-card shadow-sm border-0 rounded-lg">
			<Card.Header className="text-center font-weight-bold">Job Applications</Card.Header>
			<Card.Body>
				<Table responsive bordered hover className="mb-0">
					<thead className="thead-dark">
						<tr>
							<th>#</th>
							<th>Job Title</th>
							<th>Company</th>
							<th>Location</th>
							<th>Status</th>
							<th>Schedule interview</th>
							<th>Date Applied</th>
							<th>Edit</th>
						</tr>
					</thead>
					<tbody>
						{jobs.map((job, index) => (
							<tr key={job.id}>
								<td>{index + 1}</td>
								<td>{job.title}</td>
								<td>{job.company}</td>
								<td>{job.location}</td>
								<td>{job.status}</td>
								<td>
									{job.status === "Rejected" ? (
										<Button variant="secondary" disabled>
											Interview Disabled
										</Button>
									) : job.interview ? (
										<Button
											variant="secondary"
											onClick={() => {
												setSelectedJob(job);
												setSelectedFormType("interview");
											}}>
											Edit Interview
										</Button>
									) : (
										<Button
											onClick={() => {
												setSelectedJob(job);
												setSelectedFormType("interview");
											}}>
											Add Interview
										</Button>
									)}
								</td>
								<td>{formatDate(job.date)}</td>
								<td>
									<Button
										variant="info"
										onClick={() => {
											setSelectedJob(job);
											setSelectedFormType("job");
										}}>
										Edit
									</Button>
								</td>
							</tr>
						))}
					</tbody>
				</Table>
			</Card.Body>
		</Card>
	);
};

export default JobListCard;
