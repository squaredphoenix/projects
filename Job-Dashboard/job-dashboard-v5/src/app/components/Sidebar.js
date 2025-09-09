"use client";

import React from "react";
import Col from "react-bootstrap/Col";
import Nav from "react-bootstrap/Nav";

export default function Sidebar() {
    return (
        <>
            <h5 className="text-light">Sidebar</h5>
            <Nav className="flex-column">
                <Nav.Link href="#" className="text-light">
                    Dashboard
                </Nav.Link>
                <Nav.Link href="#" className="text-light">
                    Reports
                </Nav.Link>
                <Nav.Link href="#" className="text-light">
                    Analytics
                </Nav.Link>
            </Nav>
        </>
    );
}
