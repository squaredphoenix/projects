"use client";

import { Badge, ProgressBar, Accordion, Button, Container } from "react-bootstrap";
import { filterGroups } from "../../types/filterConfig";
import { useFilter } from "@/context/PokemonContext";
import styles from "./Sidebar.module.css";

export default function FilterSidebar() {
  const total = 1025;
  const caturedPokemon = 231;
  const progress = (caturedPokemon / total) * 100;

  const { selectedFilter, setSelectedFilter } = useFilter();

  return (
    <Container fluid className={`p-3 ${styles.sidebar}`}>
      <div className="border border-success-subtle rounded-4 text-center p-3 mb-3">
        <h3 className="fw-bold text-light mb-1">Master Dex</h3>
        <small className="text-success">Completion - {progress.toFixed(2)}%</small>
      </div>
      <Badge bg="" className="w-100 p-3 mb-4 border border-success-subtle rounded-4" style={{ background: "linear-gradient(135deg, #2d6a4f 0%, #1b4332 100%)" }}>
        <div className="d-flex justify-content-between align-items-center">
          <strong>NATIONAL DEX</strong>
          <strong>
            {caturedPokemon} / {total}
          </strong>
        </div>
        <div className="pt-3">
          <ProgressBar now={progress} striped animated variant="success" />
        </div>
      </Badge>
      <Accordion alwaysOpen className="filter-accordion">
        {filterGroups.map((group, groupIndex) => (
          <Accordion.Item key={group.title} eventKey={groupIndex.toString()}>
            <Accordion.Header>{group.title}</Accordion.Header>
            <Accordion.Body>
              <Accordion alwaysOpen className="sub-filter-accordion">
                {group.subGroups.map((subGroup, subIndex) => (
                  <Accordion.Item key={subGroup.title} eventKey={`${groupIndex}-${subIndex}`}>
                    <Accordion.Header>{subGroup.title}</Accordion.Header>
                    <Accordion.Body>
                      <div className="d-flex flex-column gap-2">
                        {subGroup.options?.map((option) => (
                          <Button key={option.label} variant="" className="filter-option d-flex justify-content-center align-items-center text-center" onClick={() => setSelectedFilter(option.label)}>
                            {option.label}
                          </Button>
                        ))}
                      </div>
                    </Accordion.Body>
                  </Accordion.Item>
                ))}
              </Accordion>
            </Accordion.Body>
          </Accordion.Item>
        ))}
      </Accordion>
      <Button variant="" className="filter-option d-flex justify-content-center align-items-center text-center" onClick={() => setSelectedFilter("")}>
        Reset
      </Button>
    </Container>
  );
}
