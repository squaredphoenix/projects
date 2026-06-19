"use client";

import Link from "next/link";
import { Container, Row, Col, Button } from "react-bootstrap";

export default function NotFound() {
  return (
    <Container className="d-flex align-items-center justify-content-center min-vh-100">
      <Row className="text-center justify-content-center">
        <Col>
          {/* Visual Icon Alert */}
          <div className="mb-4 text-warning">
            <i className="bi bi-exclamation-triangle-fill display-1"></i>
          </div>

          {/* Error Message Typography */}
          <h1 className="fw-bold mb-3 display-4">404 - Page Not Found</h1>

          <p className="text-secondary" style={{ fontSize: "1.1rem" }}>
            Oops! The dashboard track you are looking for doesn't exist or has
            been moved. Double-check the URL or head back to your overview.
          </p>

          {/* Action Callouts */}
          <div className="d-flex gap-3 justify-content-center">
            <Link href="/" className="btn btn-primary px-4 py-2 fw-semibold">
              <i className="bi bi-house-door me-2"></i>
              Back to Dashboard
            </Link>

            <Button
              variant="outline-secondary"
              className="px-4 py-2 fw-semibold"
              onClick={() => window.history.back()}
            >
              <i className="bi bi-arrow-left me-2"></i>
              Go Back
            </Button>
          </div>
        </Col>
      </Row>
    </Container>
  );
}
