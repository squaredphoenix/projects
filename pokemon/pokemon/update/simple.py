#!/usr/bin/env python3
"""
simplify_locations.py

Simplifies nested Pokémon location data in a JSON file.

Usage:
    python simplify_locations.py input.json output.json
"""

import json
import sys
from typing import Dict, List


def load_json(path: str):
    """Load JSON file."""
    with open(path, "r", encoding="utf-8") as f:
        return json.load(f)


def save_json(data, path: str):
    """Save JSON file with formatting."""
    with open(path, "w", encoding="utf-8") as f:
        json.dump(data, f, indent=4, ensure_ascii=False)


def format_locations(locations: List[str]) -> str:
    """
    Sort and join locations into a readable string.
    """
    return ", ".join(sorted(set(locations)))


def process_forms(form_data: Dict) -> Dict[str, Dict[str, List[str]]]:
    """
    Convert:
        {
            "Kantonian Form": {
                "Isle of Armor": [..]
            }
        }

    Into:
        {
            "Isle of Armor": {
                "Kantonian Form": [...]
            }
        }
    """

    result = {}

    for form, expansions in form_data.items():
        for expansion, locations in expansions.items():

            if expansion not in result:
                result[expansion] = {}

            if form not in result[expansion]:
                result[expansion][form] = []

            result[expansion][form].extend(locations)

    return result


def merge_forms(form_map: Dict[str, Dict[str, List[str]]]) -> Dict[str, str]:
    """
    Convert form/location structure into final display strings.
    """

    final = {}

    for expansion, forms in form_map.items():

        parts = []

        for form, locs in forms.items():

            formatted = format_locations(locs)
            parts.append(f"{formatted} ({form})")

        final[expansion] = "\n".join(parts)

    return final


def process_expansion_pass(data: Dict) -> Dict[str, str]:
    """
    Handle "Expansion Pass"
    """

    form_map = process_forms(data)
    return merge_forms(form_map)


def process_hidden_treasure(data: Dict, game_name: str) -> Dict[str, str]:
    """
    Handle Scarlet/Violet Hidden Treasure DLC
    with special handling for "Other"
    """

    result = {}

    for form, sections in data.items():

        for section, locations in sections.items():

            # SPECIAL HANDLING FOR "Other"
            if section == "Other":

                # Kantonian → shared "Other"
                if form == "Kantonian Form":
                    key = "Other"

                # Alolan → version-specific
                else:
                    key = f"{game_name} - other"

            # Normal sections
            elif section == "Teal Mask":
                key = "Teal Mask"

            elif section == "Indigo Disk":
                key = f"{game_name} - Indigo Disk"

            else:
                continue

            if key not in result:
                result[key] = {}

            if form not in result[key]:
                result[key][form] = []

            result[key][form].extend(locations)

    return merge_forms(result)


def simplify_locations(locations: Dict) -> Dict:
    """
    Main transformation function.
    """

    new_locations = {}

    # Copy simple entries
    for key, value in locations.items():

        if isinstance(value, str):
            new_locations[key] = value

    # Expansion Pass
    if "Expansion Pass" in locations:
        expansion_data = locations["Expansion Pass"]

        expanded = process_expansion_pass(expansion_data)

        new_locations.update(expanded)

    # Scarlet DLC
    if "Scarlet - The Hidden Treasure of Area Zero" in locations:

        scarlet_data = locations["Scarlet - The Hidden Treasure of Area Zero"]

        scarlet_processed = process_hidden_treasure(
            scarlet_data,
            "Scarlet"
        )

        new_locations.update(scarlet_processed)

    # Violet DLC
    if "Violet - The Hidden Treasure of Area Zero" in locations:

        violet_data = locations["Violet - The Hidden Treasure of Area Zero"]

        violet_processed = process_hidden_treasure(
            violet_data,
            "Violet"
        )

        new_locations.update(violet_processed)

    return new_locations


def process_pokemon_entry(entry: Dict) -> Dict:
    """
    Process a single Pokémon record.
    """

    if "locations" not in entry:
        return entry

    entry["locations"] = simplify_locations(entry["locations"])

    return entry


def main():

    if len(sys.argv) != 3:
        print("Usage: python simplify_locations.py input.json output.json")
        sys.exit(1)

    input_file = sys.argv[1]
    output_file = sys.argv[2]

    try:
        data = load_json(input_file)
    except Exception as e:
        print(f"Error loading file: {e}")
        sys.exit(1)

    if not isinstance(data, list):
        print("Input JSON must be an array.")
        sys.exit(1)

    processed = []

    for entry in data:
        processed.append(process_pokemon_entry(entry))

    try:
        save_json(processed, output_file)
    except Exception as e:
        print(f"Error saving file: {e}")
        sys.exit(1)

    print("Location simplification complete.")
    print(f"Output saved to: {output_file}")


if __name__ == "__main__":
    main()
