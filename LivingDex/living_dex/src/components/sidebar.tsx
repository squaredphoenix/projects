// "use client";

// import { Dropdown } from "react-bootstrap";

// export default function Sidebar() {
//   return (
//     <aside className="w-25 h-100 d-flex justify-content-center p-3 flex-column">
//       <h2 className="text-center">🌿 Living Dex Dashboard</h2>
//       <div className="text-center mb-3">Pokémon collection progress</div>
//       <PokedexDropdown />
//       text
//     </aside>
//   );
// }

"use client";

import { Nav, Card, ProgressBar } from "react-bootstrap";

import PokedexMenu from "@/components/PokedexMenu";
import PokedexDropdown from "./PokedexDropdown";

export default function Sidebar() {
  // Later replace these with calculatePokemonStats()
  const totalPokemon = 1025;
  const captured = 734;

  const completion = Math.round((captured / totalPokemon) * 100);

  return (
    <aside className="dex-sidebar w-25 h-100 d-flex flex-column p-3">
      {/* Logo / Progress */}
      <Card className="dex-card sidebar-card mb-3">
        <Card.Body>
          <h4 className="mb-1">🌿 Living Dex</h4>
          <div className="dex-muted small">
            {captured} / {totalPokemon}
          </div>

          <ProgressBar
            className="mt-2 dex-progress"
            now={completion}
            label={`${completion}%`}
          />
        </Card.Body>
      </Card>

      {/* Navigation */}
      <Card className="dex-card sidebar-card mb-3">
        <Card.Body className="p-2">
          <Nav className="flex-column">
            <Nav.Link className="dex-link">📊 Statistics</Nav.Link>
            <Nav.Link className="dex-link">🔎 Search Pokémon</Nav.Link>
          </Nav>
        </Card.Body>
      </Card>

      {/* Pokédex Menu */}
      <Card className="dex-card sidebar-card mb-3">
        <Card.Header>📖 Pokédex</Card.Header>
        <Card.Body className="p-2">
          <PokedexMenu />
        </Card.Body>
      </Card>

      {/* Filters */}
      <Card className="dex-card sidebar-card">
        <Card.Header>🔍 Filters</Card.Header>

        <Card.Body className="p-2">
          <Nav className="flex-column">
            <Nav.Link className="dex-link">❌ Missing Pokémon</Nav.Link>
            <Nav.Link className="dex-link">✅ Captured Pokémon</Nav.Link>
          </Nav>
        </Card.Body>
      </Card>
    </aside>
  );
}
