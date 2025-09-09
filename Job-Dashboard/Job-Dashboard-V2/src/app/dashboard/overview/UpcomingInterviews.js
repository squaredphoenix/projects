import { Card } from "react-bootstrap";

export default function UpcomingInterviews() {
	return (
		<Card className="h-100">
			<Card.Header>
				<Card.Title>Upcoming Interviews</Card.Title>
			</Card.Header>
			<Card.Body>
				<ul>
					<li>Company: ABC Corp, Date: 12/10/2024, Time: 10:00 AM</li>
					<li>Company: XYZ Ltd, Date: 12/12/2024, Time: 2:00 PM</li>
				</ul>
			</Card.Body>
		</Card>
	);
}
