"use client";

import React from "react";
import Container from "react-bootstrap/Container";

export default function Footer() {
    return (
        <footer
            style={{
                background: "linear-gradient(135deg, #1e293b 0%, #0f172a 100%)",
                borderTop: "1px solid #334155",
                padding: "1.5rem 0",
            }}
        >
            <Container fluid>
                <div
                    style={{
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "center",
                        flexWrap: "wrap",
                        gap: "1rem",
                        color: "#94a3b8",
                        fontSize: "0.875rem",
                    }}
                >
                    <div>
                        <span style={{ fontWeight: "600", color: "#e2e8f0" }}>JobTracker Pro</span>
                        <span style={{ margin: "0 0.5rem" }}>•</span>
                        <span>&copy; 2025 All rights reserved</span>
                    </div>
                    <div style={{ display: "flex", gap: "1.5rem" }}>
                        <a href="#" style={{ color: "#94a3b8", textDecoration: "none" }}>
                            Privacy
                        </a>
                        <a href="#" style={{ color: "#94a3b8", textDecoration: "none" }}>
                            Terms
                        </a>
                        <a href="#" style={{ color: "#94a3b8", textDecoration: "none" }}>
                            Support
                        </a>
                    </div>
                </div>
            </Container>
        </footer>
    );
}
