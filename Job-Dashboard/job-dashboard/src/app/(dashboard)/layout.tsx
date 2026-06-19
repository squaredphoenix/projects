import { Container, Row, Col } from "react-bootstrap";
import SidebarNav from "@/components/layout/SidebarNav";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <Container fluid className="p-0 overflow-hidden">
      <Row className="g-0">
        <Col
          xs={12}
          md={3}
          lg={2}
          className="sidebar-col p-2 d-flex flex-column"
        >
          <SidebarNav />
        </Col>
        {children}
      </Row>
    </Container>
  );
}
