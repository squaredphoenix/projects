import { Card, ListGroup, Button, Row, Col } from "react-bootstrap";
import JobList from "./JobList";
import JobManagerForm from "./JobManagerForm";

export default function JobManagementPage() {
	return (
		<div>
			<Row>
				<Col>
					<JobList />
				</Col>
				<Col>
					<JobManagerForm />
				</Col>
			</Row>
		</div>
	);
}
