import json
import time
import re
import os
from collections import OrderedDict

JSON_FILE = "pokedex.json"
TEXT_FILE = "input_info.txt"

# Reference lists for DLC identification
ARMOR_LOCS = [
    "Fields of Honor",
    "Soothing Wetlands",
    "Forest of Focus",
    "Training Lowlands",
    "Potbottom Desert",
    "Challenge Beach",
    "Challenge Road",
    "Warm-Up Tunnel",
    "Courageous Cavern",
    "Brawlers’ Cave",
    "Workout Sea",
    "Stepping-Stone Sea",
    "Insular Sea",
    "Honeycalm Sea",
    "Loop Lagoon",
    "Honeycalm Island",
    "Master Dojo",
    "Tower of Darkness",
    "Tower of Waters",
    "Reward for finding",
]

TUNDRA_LOCS = [
    "Freezington",
    "Slippery Slope",
    "Frostpoint Field",
    "Giant’s Bed",
    "Old Cemetery",
    "Snowslide Slope",
    "Giant’s Foot",
    "Roaring-Sea Caves",
    "Giant’s Cap",
    "Frigid Sea",
    "Three-Point Pass",
    "Tunnel to the Top",
    "Path to the Peak",
    "Crown Shrine",
    "Max Lair",
    "Dyna Tree Hill",
    "Ballimere Lake",
    "Lakeside Cave",
    "Dynamax Adventures",
]

MASK_LOCS = [
    "Apple Hills",
    "Chilling Waterhead",
    "Crystal Pool",
    "Dreaded Den",
    "Fellhorn Gorge",
    "Infernal Pass",
    "Kitakami Hall",
    "Kitakami Road",
    "Kitakami Wilds",
    "Loyalty Plaza",
    "Mossfell Confluence",
    "Mossui Town",
    "Oni Mountain",
    "Oni's Maw",
    "Paradise Barrens",
    "Reveler's Road",
    "Timeless Woods",
    "Wistful Fields",
]

DISK_LOCS = [
    "Blueberry Academy",
    "Canyon Biome",
    "Coastal Biome",
    "Polar Biome",
    "Savanna Biome",
    "Chargestone Cavern",
    "Central Plaza",
    "Torchlit Labyrinth",
]

# Priority headers
ALL_HEADERS = [
    "Let's Go Pikachu",
    "Let's Go Eevee",
    "Sword",
    "Shield",
    "Expansion Pass",
    "Sword Expansion Pass",
    "Shield Expansion Pass",
    "Brilliant Diamond",
    "Shining Pearl",
    "Legends: Arceus",
    "The Hidden Treasure of Area Zero (Scarlet)",
    "The Hidden Treasure of Area Zero (Violet)",
    "The Hidden Treasure of Area Zero",
    "Scarlet",
    "Violet",
    "Legends: Z-A",
    "Mega Dimension",
]

# Mapping for group names to simplify parse logic
HEADER_GROUPS = {
    tuple(sorted(["Sword", "Shield"])): "SwSh",
    tuple(sorted(["Brilliant Diamond", "Shining Pearl"])): "BDSP",
    tuple(sorted(["Scarlet", "Violet"])): "ScVi",
    tuple(sorted(["Let's Go Pikachu", "Let's Go Eevee"])): "Let's Go",
}


def clean_content(content_list):
    """Filters out empty lines, 'Generation', 'Union Circle', 'TradeVersion' tags, and redundant headers."""
    # List of specific phrases to exclude
    exclude_phrases = ["Generation"]

    cleaned = [
        line.strip()
        for line in content_list
        if line.strip()
        and not any(phrase in line for phrase in exclude_phrases)
        and line.strip() not in ALL_HEADERS
    ]
    return "\n".join(cleaned)


def parse_pokemon_data(raw_text):
    lines = raw_text.split("\n")
    extracted_blocks = []
    current_headers, current_content = [], []

    for line in lines:
        found_headers = [h for h in ALL_HEADERS if h in line]

        if found_headers:
            if current_headers:
                extracted_blocks.append((current_headers, current_content))

            current_headers = found_headers
            # Grab any content trailing the first header on the same line
            first_h = found_headers[0]
            idx = line.find(first_h) + len(first_h)
            remainder = line[idx:].strip()
            current_content = [remainder] if remainder else []
        else:
            current_content.append(line)

    if current_headers:
        extracted_blocks.append((current_headers, current_content))

    final_locs = OrderedDict()

    for headers, content in extracted_blocks:
        location_text = clean_content(content) or "Unobtainable"

        # Determine Key Name
        sorted_h = tuple(sorted(headers))
        if sorted_h in HEADER_GROUPS:
            key = HEADER_GROUPS[sorted_h]
        else:
            header = headers[0]
            prefix = ""
            if "Scarlet" in header:
                prefix = "Scarlet - "
            elif "Violet" in header:
                prefix = "Violet - "
            elif "Sword" in header:
                prefix = "Sword - "
            elif "Shield" in header:
                prefix = "Shield - "

            # Specific DLC formatting
            if "Expansion Pass" in header:
                key = f"{prefix}Expansion Pass"
            elif "The Hidden Treasure of Area Zero" in header:
                key = f"{prefix}The Hidden Treasure of Area Zero"
            else:
                key = header

        final_locs[key] = location_text

    return final_locs


def update_json():
    try:
        if not os.path.exists(TEXT_FILE) or os.stat(TEXT_FILE).st_size == 0:
            return

        with open(TEXT_FILE, "r", encoding="utf-8") as f:
            text = f.read().strip()

        with open(JSON_FILE, "r", encoding="utf-8") as f:
            pokedex = json.load(f)

        target = next((p for p in pokedex if not p.get("locations")), None)

        if target:
            target["locations"] = parse_pokemon_data(text)
            with open(JSON_FILE, "w", encoding="utf-8") as f:
                json.dump(pokedex, f, indent=4)

            print(f"✅ Processed {target.get('name', 'Unknown')}")
            open(TEXT_FILE, "w").close()  # Clear file

    except Exception as e:
        print(f"❌ Error: {e}")


if __name__ == "__main__":
    last_mtime = 0
    print("Watching for changes in input_info.txt...")
    while True:
        try:
            if os.path.exists(TEXT_FILE):
                current_mtime = os.path.getmtime(TEXT_FILE)
                if current_mtime != last_mtime:
                    time.sleep(0.1)  # Buffer for file write completion
                    update_json()
                    last_mtime = current_mtime
            time.sleep(1)
        except KeyboardInterrupt:
            print("\nStopped.")
            break
