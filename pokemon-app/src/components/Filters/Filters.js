import React from "react";
import { Container, Row, Col, Button } from "react-bootstrap";
import FilterSection from "./FilterSection";
import { CAPTURE_OPTIONS, EXCLUDE_OPTIONS, TRACKABLE_OPTIONS } from "../../constants/filterOptions";

const Filters = ({ allGames, selectedGames, selectCapture, selectExclude, selectTrackable, toggleGame, setSelectedCapture, toggleExclude, toggleTrackable }) => {
    return (
        <Col xs={12} md={6} style={{ maxHeight: "100vh", padding: "0px" }}>
            <h3 style={{ textAlign: "center" }}>Filters</h3>
            <Container style={{ border: "2px solid black", padding: "12px", marginTop: "16px" }}>
                <FilterSection title="Games" options={allGames} selected={selectedGames} toggle={toggleGame} />
                <FilterSection title="Registered" options={CAPTURE_OPTIONS} selected={selectCapture} toggle={(c) => setSelectedCapture(selectCapture === c ? [] : c)} />
                <FilterSection title="Boxed" options={EXCLUDE_OPTIONS} selected={selectExclude} toggle={toggleExclude} />
                <FilterSection title="Trackable" options={TRACKABLE_OPTIONS} selected={selectTrackable} toggle={toggleTrackable} />
            </Container>

            <Container style={{ padding: "12px", marginTop: "16px" }}>
                <Row>
                    <Col style={{ textAlign: "center" }}>
                        <h3>Download JSON Pokemon Info</h3>
                    </Col>
                </Row>
                <Row className="mt-3">
                    <Col className="d-flex justify-content-center">
                        <Button variant="success">Download</Button>
                    </Col>
                </Row>
            </Container>
        </Col>
    );
};

export default Filters;
