"use client";

import { Dropdown, Nav } from "react-bootstrap";

import { POKEDEX_GROUPS } from "@/constants/pokedex";

export default function PokedexMenu() {
  return (
    <Nav className="flex-column">
      {POKEDEX_GROUPS.map((group) => (
        <Dropdown key={group.category} className="mb-2">
          <Dropdown.Toggle
            variant="outline-success"
            className="
                                    w-100
                                    text-start
                                "
          >
            {getCategoryIcon(group.category)} {group.category}
          </Dropdown.Toggle>

          <Dropdown.Menu
            className="
                                    dex-dropdown
                                    w-100
                                "
          >
            {group.items.map((item) => (
              <Dropdown.Item
                key={item.name}
                onClick={() => console.log(item.name)}
              >
                {getItemIcon(item.type)} {item.name}
              </Dropdown.Item>
            ))}
          </Dropdown.Menu>
        </Dropdown>
      ))}
    </Nav>
  );
}

function getCategoryIcon(category: string) {
  switch (category) {
    case "Generations":
      return "📖";

    case "Forms":
      return "✨";

    case "Games":
      return "🎮";

    default:
      return "📁";
  }
}

function getItemIcon(type: "dex" | "form" | "game") {
  switch (type) {
    case "dex":
      return "📘";

    case "form":
      return "✨";

    case "game":
      return "🎮";
  }
}
