import React from "react";
import { ReactFlowProvider } from "reactflow";
import { SkillTabs } from "./components/SkillTabs";
import "reactflow/dist/style.css";
import { Container, Navbar, Nav } from "react-bootstrap";
import "./App.css"; // import custom styles

function Header() {
    return (
        <Navbar bg="dark" variant="dark" expand="lg">
            <Container fluid>
                <Navbar.Brand href="#home">My Website</Navbar.Brand>
                <Navbar.Toggle aria-controls="basic-navbar-nav" />
                <Navbar.Collapse id="basic-navbar-nav">
                    <Nav className="ms-auto">
                        <Nav.Link href="#home">Home</Nav.Link>
                        <Nav.Link href="#about">About</Nav.Link>
                        <Nav.Link href="#contact">Contact</Nav.Link>
                    </Nav>
                </Navbar.Collapse>
            </Container>
        </Navbar>
    );
}

function Main() {
    return (
        <main className="flex-grow-1">
            <Container fluid className="p-5 text-light main-container text-center">
                {/* <h1>Welcome to My Website</h1> */}
                <div className="mb-3" style={{ background: "gray" }}>
                    test
                </div>
                <ReactFlowProvider>
                    <div className="reactflow-provider-wrapper">
                        <SkillTabs />
                    </div>
                </ReactFlowProvider>
            </Container>
        </main>
    );
}

function Footer() {
    return (
        <footer className="bg-dark text-light text-center py-3 mt-auto">
            <Container fluid>
                <p className="mb-0">© {new Date().getFullYear()} My Website</p>
            </Container>
        </footer>
    );
}

function App() {
    return (
        <div className="d-flex flex-column max-vh-100 mobile-vh-fix">
            <Header />
            <Main />
            <Footer />
        </div>
    );
}

export default App;
