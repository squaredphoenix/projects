import React, { useEffect, useState } from "react";
import { db } from "../../firebaseConfig";
import { collection, getDocs } from "firebase/firestore";
import { Doughnut } from "react-chartjs-2";
import { Card, Spinner } from "react-bootstrap";
// Import Chart.js and the required components
import { Chart, ArcElement, Tooltip, Legend } from "chart.js";
import style from "./styles.module.css";

// Register the components
Chart.register(ArcElement, Tooltip, Legend);

function StatusTracking() {
	const [statusData, setStatusData] = useState({
		labels: [],
		datasets: [
			{
				data: [],
				backgroundColor: ["#007bff", "#ffc107", "#28a745", "#dc3545"],
			},
		],
	});
	const [loading, setLoading] = useState(true);

	useEffect(() => {
		const fetchJobStatus = async () => {
			const jobsCollection = collection(db, "jobs");
			const jobSnapshot = await getDocs(jobsCollection);
			const statuses = {
				Applied: 0,
				"Interview Scheduled": 0,
				"Offer Received": 0,
				Rejected: 0,
			};

			jobSnapshot.forEach((doc) => {
				const { status } = doc.data();
				statuses[status] = (statuses[status] || 0) + 1;
			});

			setStatusData({
				labels: Object.keys(statuses),
				datasets: [
					{
						data: Object.values(statuses),
						backgroundColor: ["#007bff", "#ffc107", "#28a745", "#dc3545"],
					},
				],
			});
			setLoading(false);
		};

		fetchJobStatus();
	}, []);

	const options = {
		plugins: {
			legend: {
				position: "right", // Positions the legend to the right of the chart
				labels: {
					usePointStyle: true, // Uses dots for legend labels
					padding: 20, // Adds spacing between labels
					font: {
						size: 16, // Increases the font size of legend labels
					},
				},
			},
		},
		responsive: true,
		maintainAspectRatio: false,
	};

	return (
		<Card>
			<Card.Header>
				<Card.Title>Status Tracking</Card.Title>
			</Card.Header>
			<Card.Body className={style.test}>
				{loading ? (
					<div>
						<Spinner animation="border" />
					</div>
				) : (
					<div style={{ width: "500px", height: "500px", margin: "0 auto" }}>
						<Doughnut data={statusData} options={options} />
					</div>
				)}
			</Card.Body>
		</Card>
	);
}

export default StatusTracking;
