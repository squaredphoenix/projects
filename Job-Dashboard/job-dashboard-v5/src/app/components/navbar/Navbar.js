"use client";

import React from "react";
import { Navbar, Container, Nav, Row, Col, NavDropdown } from "react-bootstrap";
import style from "./navbar.module.css"; // Assuming you have a CSS module for styles

export default function NavBar() {
    return (
        <Navbar bg="dark" variant="dark" expand="lg" className="p-2 w-100 h-100">
            <Container fluid>
                <Navbar.Brand href="#" className={`${style.brand}`}>
                    Job Dashboard
                </Navbar.Brand>
                <Navbar.Toggle aria-controls="basic-navbar-nav" />
                <Navbar.Collapse id="basic-navbar-nav">
                    <Nav className="me-auto d-flex justify-content-end w-100">
                        {/* <Nav.Link href="#">Home</Nav.Link>
                        <Nav.Link href="#">Applications</Nav.Link>
                        <Nav.Link href="#">Stats</Nav.Link> */}
                        <NavDropdown title="Settings" align={"end"} menuVariant="dark" className={`${style.dropdown}`}>
                            <NavDropdown.Item href="#action3">Action</NavDropdown.Item>
                            <NavDropdown.Item href="#action4">Another action</NavDropdown.Item>
                            <NavDropdown.Divider variant="white" />
                            <NavDropdown.Item href="#action5">Something else here</NavDropdown.Item>
                        </NavDropdown>
                    </Nav>
                </Navbar.Collapse>
            </Container>
        </Navbar>
    );
}
