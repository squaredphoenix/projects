import React from 'react';
import { Navbar, Nav, Container, Dropdown } from 'react-bootstrap';

const CompactJobTrackerNavbar = () => {
  return (
    <Navbar bg="dark" variant="dark" expand="sm">
      <Container fluid>
        <Navbar.Brand href="#home" className="px-2">Job Tracker</Navbar.Brand>
        <Navbar.Toggle aria-controls="basic-navbar-nav" />
        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="me-auto">
            {/* <Nav.Link href="#dashboard" className="px-2">Dashboard</Nav.Link>
            <Nav.Link href="#jobs" className="px-2">Jobs</Nav.Link>
            <Nav.Link href="#analytics" className="px-2">Analytics</Nav.Link>
            <Nav.Link href="#settings" className="px-2">Settings</Nav.Link> */}
          </Nav>
          <Dropdown align="end" className="px-2">
            <Dropdown.Toggle variant="secondary" id="dropdown-basic" size="sm">
              Profile
            </Dropdown.Toggle>
            <Dropdown.Menu>
              <Dropdown.Item href="#profile">My Profile</Dropdown.Item>
              <Dropdown.Item href="#settings">Settings</Dropdown.Item>
              <Dropdown.Divider />
              <Dropdown.Item href="#logout">Logout</Dropdown.Item>
            </Dropdown.Menu>
          </Dropdown>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
};

export default CompactJobTrackerNavbar;