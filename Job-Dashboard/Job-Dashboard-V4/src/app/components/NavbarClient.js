"use client";

import Container from "react-bootstrap/Container";
import Navbar from "react-bootstrap/Navbar";
import Nav from "react-bootstrap/Nav";

export default function NavbarClient() {
	return (
		<Navbar bg="dark" variant="dark" expand="lg" className="p-0 w-100 h-100">
			<Container fluid>
				<Navbar.Brand href="#">Job Dashboard</Navbar.Brand>
				<Navbar.Toggle aria-controls="basic-navbar-nav" />
				<Navbar.Collapse id="basic-navbar-nav">
					<Nav className="me-auto">
						<Nav.Link href="#">Home</Nav.Link>
						<Nav.Link href="#">Applications</Nav.Link>
						<Nav.Link href="#">Stats</Nav.Link>
						<Nav.Link href="#">Settings</Nav.Link>
					</Nav>
				</Navbar.Collapse>
			</Container>
		</Navbar>
	);
}
