import React from "react";
import { Row, Col, Form } from "react-bootstrap";

const FilterSection = ({ title, options, selected, toggle }) => (
    <>
        <h5>{title}</h5>
        <Row>
            {options.map((option) => (
                <Col key={option}>
                    <Form.Check type="checkbox" id={option} label={option} checked={Array.isArray(selected) ? selected.includes(option) : selected === option} onChange={() => toggle(option)} />
                </Col>
            ))}
        </Row>
        <br />
    </>
);

export default FilterSection;
