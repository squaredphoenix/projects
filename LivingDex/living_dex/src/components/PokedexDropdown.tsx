"use client";

import { useState } from "react";
import { Dropdown } from "react-bootstrap";

import { POKEDEX_GROUPS } from "@/constants/pokedex";

export default function PokedexDropdown() {
  const [selectedDex, setSelectedDex] = useState("National Dex");

  return (
    <Dropdown className="dex-dropdown-container w-100 mb-3">
      <Dropdown.Toggle variant="outline-success w-100">
        📖 {selectedDex}
      </Dropdown.Toggle>

      <Dropdown.Menu className="dex-dropdown">
        {POKEDEX_GROUPS.map((group) => (
          <div key={group.category}>
            <Dropdown.Header className="dex-dropdown">
              {group.category}
            </Dropdown.Header>

            {group.items.map((item) => (
              <Dropdown.Item
                key={item.name}
                onClick={() => setSelectedDex(item.name)}
              >
                {getIcon(item.type)} {item.name}
              </Dropdown.Item>
            ))}

            <Dropdown.Divider />
          </div>
        ))}
      </Dropdown.Menu>
    </Dropdown>
  );
}

function getIcon(type: "dex" | "form" | "game") {
  switch (type) {
    case "dex":
      return "📘";

    case "form":
      return "✨";

    case "game":
      return "🎮";

    default:
      return "";
  }
}
