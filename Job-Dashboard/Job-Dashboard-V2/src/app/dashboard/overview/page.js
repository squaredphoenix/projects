"use client";

import { Row, Col } from "react-bootstrap";
import KeyMetrics from "./KeyMetrics";
import StatusTracker from "./StatusTracker";
import UpcomingInterviews from "./UpcomingInterviews";

export default function OverviewPage() {
	return (
		<div>
			<KeyMetrics />
			<Row>
				<Col>
					<StatusTracker />
				</Col>
				<Col>
					<UpcomingInterviews />
				</Col>
			</Row>
		</div>
	);
}
