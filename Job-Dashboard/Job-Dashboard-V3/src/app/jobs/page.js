import { Row, Col, Container } from "react-bootstrap";
import JobList from "./components/JobList";
// import JobManagerForm from "./JobManagerForm";

export default function JobManagement() {
	return (
		<Container fluid>
			{/* <h1>Job Management</h1> */}
			<div>
				<Row>
					<Col xs={12} md={2} lg={8}>
						<JobList />
					</Col>
					{/* <Col>
						<JobManagerForm />
					</Col> */}
				</Row>
			</div>
		</Container>
	);
}
