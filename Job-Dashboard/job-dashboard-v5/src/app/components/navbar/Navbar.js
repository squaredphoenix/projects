"use client";

import React from "react";
import { Navbar, Container, Nav, NavDropdown, Badge, Button } from "react-bootstrap";
import style from "./navbar.module.css";

export default function NavBar() {
    return (
        <Navbar
            expand="lg"
            className="shadow-sm"
            style={{
                background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
                padding: "0.75rem 1.5rem",
            }}
        >
            <Container fluid>
                <Navbar.Brand
                    href="#"
                    style={{
                        color: "white",
                        fontWeight: "700",
                        fontSize: "1.5rem",
                        display: "flex",
                        alignItems: "center",
                        gap: "0.5rem",
                    }}
                >
                    <span style={{ fontSize: "1.75rem" }}>💼</span>
                    JobTracker Pro
                </Navbar.Brand>
                <Navbar.Toggle aria-controls="navbar-nav" style={{ borderColor: "rgba(255,255,255,0.3)" }}>
                    <span style={{ color: "white" }}>☰</span>
                </Navbar.Toggle>
                <Navbar.Collapse id="navbar-nav">
                    <Nav className="ms-auto align-items-center" style={{ gap: "1rem" }}>
                        <Nav.Link href="#" style={{ color: "white", fontWeight: "500" }}>
                            📊 Dashboard
                        </Nav.Link>
                        <Nav.Link href="#" style={{ color: "white", fontWeight: "500", position: "relative" }}>
                            📝 Applications
                            <Badge
                                bg="danger"
                                pill
                                style={{
                                    position: "absolute",
                                    top: "-5px",
                                    right: "-10px",
                                    fontSize: "0.65rem",
                                }}
                            >
                                3
                            </Badge>
                        </Nav.Link>
                        <Nav.Link href="#" style={{ color: "white", fontWeight: "500" }}>
                            🏢 Companies
                        </Nav.Link>
                        <Nav.Link href="#" style={{ color: "white", fontWeight: "500" }}>
                            🎯 Interviews
                        </Nav.Link>
                        <Nav.Link href="#" style={{ color: "white", fontWeight: "500" }}>
                            📈 Analytics
                        </Nav.Link>
                        <Button
                            variant="light"
                            size="sm"
                            style={{
                                marginLeft: "1rem",
                                fontWeight: "600",
                                borderRadius: "0.5rem",
                            }}
                        >
                            + New Application
                        </Button>
                        <NavDropdown title={<span style={{ color: "white", fontWeight: "500" }}>⚙️</span>} align="end" menuVariant="light">
                            <NavDropdown.Item href="#">👤 Profile</NavDropdown.Item>
                            <NavDropdown.Item href="#">⚙️ Preferences</NavDropdown.Item>
                            <NavDropdown.Item href="#">📄 Documents</NavDropdown.Item>
                            <NavDropdown.Divider />
                            <NavDropdown.Item href="#">🚪 Logout</NavDropdown.Item>
                        </NavDropdown>
                    </Nav>
                </Navbar.Collapse>
            </Container>
        </Navbar>
    );
}
