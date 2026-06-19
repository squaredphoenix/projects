"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Nav } from "react-bootstrap";

interface NavigationItemProps {
  item: {
    href: string;
    label: string;
    icon: string;
  };
}

export default function SidebarNavItem({ item }: NavigationItemProps) {
  const pathname = usePathname();
  const isActive = pathname === item.href;

  return (
    <Nav.Link
      as={Link}
      href={item.href}
      active={isActive}
      className={`py-2.5 mb-1 rounded text-truncate d-flex align-items-center nav-link-custom ${
        isActive ? "text-white bg-primary active-link" : "text-white-50"
      }`}
    >
      <i className={`bi ${item.icon} me-3`} aria-hidden="true"></i>
      <span>{item.label}</span>
    </Nav.Link>
  );
}
