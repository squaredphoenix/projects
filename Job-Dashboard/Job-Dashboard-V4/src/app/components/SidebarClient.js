"use client";

import Nav from "react-bootstrap/Nav";
import { FaTachometerAlt, FaBriefcase, FaCalendarAlt, FaStickyNote } from "react-icons/fa";

export default function SidebarClient() {
	return (
		<div className="w-100 h-100">
			{/* <h4 className="mb-4 text-center fw-bold">Menu</h4> */}
			<Nav className="flex-column gap-2">
				<Nav.Link href="#" className="d-flex align-items-center">
					<FaTachometerAlt className="me-2" /> Dashboard
				</Nav.Link>
				<Nav.Link href="#" className="d-flex align-items-center">
					<FaBriefcase className="me-2" /> My Jobs
				</Nav.Link>
				<Nav.Link href="#" className="d-flex align-items-center">
					<FaCalendarAlt className="me-2" /> Calendar
				</Nav.Link>
				<Nav.Link href="#" className="d-flex align-items-center">
					<FaStickyNote className="me-2" /> Notes
				</Nav.Link>
			</Nav>
		</div>
	);
}
