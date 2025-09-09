"use client";
import React from "react";
import Card from "react-bootstrap/Card";
import style from "./page.module.css";

export default function UpcomingInterviews() {
	return (
		<Card className="h-100">
			<Card.Header className={style.cardHeader}>
				<Card.Title className={style.cardTitle}>Upcoming Interviews</Card.Title>
			</Card.Header>
			<Card.Body className={style.cardBody}>
				<ul>
					<li>Company: ABC Corp, Date: 12/10/2024, Time: 10:00 AM</li>
					<li>Company: XYZ Ltd, Date: 12/12/2024, Time: 2:00 PM</li>
				</ul>
			</Card.Body>
		</Card>
	);
}
