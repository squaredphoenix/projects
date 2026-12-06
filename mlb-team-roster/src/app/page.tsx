"use client";

import { useState } from "react";
import { Container, Nav, NavDropdown, Navbar } from "react-bootstrap";
import styles from "./page.module.css";
import rosters from "../data/roster.json";

type Player = { slot: string; pos: string; name: string };

function RosterSection({
  title,
  accent,
  players,
}: {
  title: string;
  accent: string;
  players: Player[];
}) {
  return (
    <div className={styles.section}>
      <div className={styles.sectionHeader} style={{ borderLeftColor: accent }}>
        <span className={styles.sectionTitle}>{title}</span>
        <span className={styles.sectionCount}>{players.length}</span>
      </div>
      <div className={styles.playerList}>
        {players.map((p, i) => (
          <div key={i} className={styles.playerRow}>
            <span className={styles.slot} style={{ color: accent }}>
              {p.slot}
            </span>
            <span className={styles.pos}>{p.pos}</span>
            <span className={styles.name}>{p.name}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function Home() {
  const [activeIndex, setActiveIndex] = useState(0);
  const roster = rosters[activeIndex];
  const { lineup, bench, rotation, bullpen } = roster;

  return (
    <div className={styles.page}>
      <Navbar bg="dark" data-bs-theme="dark" className="w-100" expand="lg">
        <Container>
          <Navbar.Brand href="#" className={styles.brand}>
            <span className={styles.brandIcon}>⚾</span> MLB Roster Viewer
          </Navbar.Brand>
          <Navbar.Toggle aria-controls="main-nav" />
          <Navbar.Collapse id="main-nav">
            <Nav className="me-auto">
              <Nav.Link href="#">Home</Nav.Link>
              <NavDropdown title="Teams" id="teams-dropdown">
                {rosters.map((r, i) => (
                  <NavDropdown.Item
                    key={i}
                    active={i === activeIndex}
                    onClick={() => setActiveIndex(i)}
                  >
                    {r.team}
                  </NavDropdown.Item>
                ))}
              </NavDropdown>
            </Nav>
          </Navbar.Collapse>
        </Container>
      </Navbar>

      <main className={styles.main}>
        <Container className={styles.container}>
          <div className={styles.teamHeader}>
            <div>
              <h1 className={styles.teamName}>{roster.team}</h1>
              <p className={styles.teamMeta}>{roster.season} Season Roster</p>
            </div>
            <div className={styles.teamBadge}>{roster.abbreviation}</div>
          </div>

          <div className={styles.grid}>
            <div className={styles.column}>
              <RosterSection title="Starting Lineup" accent="#c9a84c" players={lineup} />
              <RosterSection title="Bench" accent="#6ea8d8" players={bench} />
            </div>
            <div className={styles.column}>
              <RosterSection title="Starting Rotation" accent="#e07b54" players={rotation} />
              <RosterSection title="Bullpen" accent="#7ecba1" players={bullpen} />
            </div>
          </div>
        </Container>
      </main>
    </div>
  );
}
