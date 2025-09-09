"use client"; // Ensures this component is client-side

import { useState } from "react";
import styles from "../../page.module.css";
import { Navbar, Container, Nav, NavDropdown, Form } from "react-bootstrap";

export default function NavBar() {
	const [darkMode, setDarkMode] = useState(false); // State for dark/light mode

	const handleDarkModeToggle = () => {
		setDarkMode(!darkMode);
		// You can add further logic to apply a global theme, like changing a CSS class
		document.body.classList.toggle("dark-mode", darkMode);
	};

	return (
		<Navbar bg={darkMode ? "dark" : "light"} expand="lg" className="bg-body-tertiary" data-bs-theme="dark">
			<Container>
				{/* Brand on the left */}
				<Navbar.Brand href="/">MyBrand</Navbar.Brand>

				{/* Navbar Toggle for mobile */}
				<Navbar.Toggle aria-controls="basic-navbar-nav" />

				<Navbar.Collapse id="basic-navbar-nav">
					<Nav className="me-auto">{/* Additional Nav Links can go here */}</Nav>

					{/* Right side with Dark/Light mode switch and Dropdown */}
					<Nav>
						{/* Dark/Light mode switch */}
						<Form.Check type="switch" className={styles.customswitch} id="custom-switch" label={darkMode ? "Light Mode" : "Dark Mode"} checked={darkMode} onChange={handleDarkModeToggle} />

						{/* Dropdown */}
						<NavDropdown title="Options" id="basic-nav-dropdown">
							<NavDropdown.Item href="#action/3.1">Action</NavDropdown.Item>
							<NavDropdown.Item href="#action/3.2">Another action</NavDropdown.Item>
							<NavDropdown.Item href="#action/3.3">Something</NavDropdown.Item>
							<NavDropdown.Divider />
							<NavDropdown.Item href="#action/3.4">Separated link</NavDropdown.Item>
						</NavDropdown>
					</Nav>
				</Navbar.Collapse>
			</Container>
		</Navbar>
	);
}
