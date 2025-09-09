"use client"; // Add this at the top of the file

import Link from "next/link";
import { Navbar, Nav, Container, Dropdown, Form } from "react-bootstrap";
import style from "./styles.module.css";

export default function NavBar({ onToggleDarkMode, isDarkMode }) {
	return (
		<Navbar className={style.nav} expand="sm">
			<Navbar.Brand href="#home">Job Tracker</Navbar.Brand>
			<Navbar.Toggle aria-controls="basic-navbar-nav" />
			<Navbar.Collapse id="basic-navbar-nav">
				<Nav className="me-auto">
					{/* <Nav.Link href="#dashboard">Dashboard</Nav.Link>
					<Nav.Link href="#jobs">Jobs</Nav.Link>
					<Nav.Link href="#analytics">Analytics</Nav.Link>
					<Nav.Link href="#settings">Settings</Nav.Link> */}
				</Nav>
				<Form.Check type="switch" className={style.customSwitch} label="Dark Mode" checked={isDarkMode} onChange={onToggleDarkMode} />
				<Dropdown align="end">
					<Dropdown.Toggle size="sm">Profile</Dropdown.Toggle>
					<Dropdown.Menu>
						<Dropdown.Item href="#profile">My Profile</Dropdown.Item>
						<Dropdown.Item href="#settings">Settings</Dropdown.Item>
						<Dropdown.Divider />
						<Dropdown.Item href="#logout">Logout</Dropdown.Item>
					</Dropdown.Menu>
				</Dropdown>
			</Navbar.Collapse>
		</Navbar>
	);
}
