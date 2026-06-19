"use client";

import { Nav, Button } from "react-bootstrap";
import SidebarNavItem from "./SidebarNavItem";

const SIDEBAR_NAV_ITEMS = [
  { href: "/", label: "Overview", icon: "bi-grid-1x2-fill" },
  {
    href: "/applications",
    label: "Applications",
    icon: "bi-file-earmark-text-fill",
  },
];

export default function SidebarNav() {
  const handleLogout = (): void => {
    console.info("Disposing user credentials flow initialization routing.");
  };

  return (
    <div className="d-flex flex-column h-100 w-100 sidebar-nav-wrapper">
      {/* Platform Branding Module */}
      <div className="py-3 px-2 mb-3 border-bottom border-secondary-dark">
        <h5 className="m-0 fw-bold text-truncate text-white d-flex align-items-center">
          <i
            className="bi bi-briefcase-fill me-2 text-warning"
            aria-hidden="true"
          />
          Job Track Pro
        </h5>
      </div>

      {/* Global Context CTA Entry */}
      <div className="px-2 mb-4">
        <Button
          variant="warning"
          className="w-100 py-2 shadow-sm fw-semibold text-truncate d-flex align-items-center justify-content-center cta-button"
        >
          <i className="bi bi-plus-lg me-2" aria-hidden="true" />
          New Application
        </Button>
      </div>

      {/* Navigation Matrix Links */}
      <Nav className="flex-column flex-grow-1 px-1">
        {SIDEBAR_NAV_ITEMS.map((item) => (
          <SidebarNavItem key={item.href} item={item} />
        ))}
      </Nav>

      {/* Profile Control Identification Section */}
      <div className="pt-3 border-top border-secondary-dark mt-auto px-2">
        <div className="d-flex align-items-center justify-content-between">
          <div className="text-truncate me-2">
            <small
              className="d-block text-white-50"
              style={{ fontSize: "0.75rem" }}
            >
              Logged in as
            </small>
            <strong
              className="text-truncate d-block text-light"
              style={{ fontSize: "0.85rem" }}
            >
              Joe Random
            </strong>
          </div>
          <Button
            variant="link"
            className="text-white-50 p-0 text-decoration-none hover-white"
            title="Logout"
            onClick={handleLogout}
          >
            <i className="bi bi-box-arrow-right fs-5" aria-hidden="true"></i>
          </Button>
        </div>
      </div>
    </div>
  );
}
