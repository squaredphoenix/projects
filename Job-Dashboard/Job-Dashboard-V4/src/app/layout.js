import "./globals.css";
import "bootstrap/dist/css/bootstrap.min.css";
import { Row, Col, Container } from "react-bootstrap";
import NavbarClient from "./components/NavbarClient";
import SidebarClient from "./components/SidebarClient";
import OverView from "./components/overview";

export const metadata = {
	title: "Job Dashboard",
	description: "Track your job applications",
};

export default function RootLayout({ children }) {
	return (
		<html lang="en">
			<body>
				<Container fluid className="p-5">
					<header className="d-flex align-items-center justify-content-center" style={{ background: "lightgray", height: "5vh" }}>
						<NavbarClient />
					</header>
					<main className="d-flex align-items-center justify-content-center" style={{ minHeight: "80vh" }}>
						<Container fluid>
							<Row>
								<Col md="2" lg="2" className="p-1 d-flex align-items-center justify-content-center" style={{ background: "lightgreen", minHeight: "80vh" }}>
									<SidebarClient />
								</Col>
								<Col className="p-3" style={{ background: "lightblue", minHeight: "80vh" }}>
									<OverView />
								</Col>
							</Row>
						</Container>
					</main>
					<footer className="d-flex align-items-center justify-content-center" style={{ background: "lightgray", height: "5vh" }}>
						Footer
					</footer>
				</Container>
			</body>
		</html>
	);
}
