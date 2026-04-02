import "./App.css";
import { Container, Row, Col, Button, Card, Nav, Navbar } from "react-bootstrap";

function App() {
    return (
        <div className="d-flex flex-column app">
            {/* Header Section */}
            <header>
                <Navbar collapseOnSelect expand="lg" className="bg-body-tertiary p-2" bg="dark" data-bs-theme="dark">
                    <Container>
                        <Navbar.Brand href="#">React-Bootstrap</Navbar.Brand>
                        <Navbar.Toggle aria-controls="responsive-navbar-nav" />
                        <Navbar.Collapse id="responsive-navbar-nav">
                            <Nav className="me-auto"></Nav>
                            <Nav style={{ textAlign: "center" }}>
                                <Nav.Link href="#">About me</Nav.Link>
                                <Nav.Link href="#">Education</Nav.Link>
                                <Nav.Link href="#">Skills</Nav.Link>
                                <Nav.Link href="#">Work</Nav.Link>
                                <Nav.Link href="#">Projects</Nav.Link>
                            </Nav>
                        </Navbar.Collapse>
                    </Container>
                </Navbar>
            </header>

            {/* Main Section */}
            <main>
                {/* <Container fluid>
                    <Row>
                        <Col md={12}>
                            <h3>About Me</h3>
                        </Col>
                    </Row>
                    <Row>
                        <Col md={12}>
                            <h3>Education</h3>
                        </Col>
                    </Row>
                    <Row>
                        <Col md={12}>
                            <h3>Skills</h3>
                        </Col>
                    </Row>
                    <Row>
                        <Col md={12}>
                            <h3>Work</h3>
                        </Col>
                    </Row>
                    <Row>
                        <Col md={12}>
                            <h3>Projects</h3>
                        </Col>
                    </Row>
                </Container> */}

                <Container fluid>
                    <Row>
                        <Col md={12}>
                            <h3>About Me</h3>
                        </Col>
                    </Row>
                </Container>
            </main>

            {/* Footer Section */}
            <footer className="bg-dark text-light py-3 mt-auto">
                <Container>
                    <Row>
                        <Col className="text-center">
                            <p className="mb-0">&copy; {new Date().getFullYear()} My Website. All Rights Reserved.</p>
                        </Col>
                    </Row>
                </Container>
            </footer>
        </div>
    );
}

export default App;
