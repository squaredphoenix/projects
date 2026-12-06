import json


def process_multiple_pokemon_keys(input_file, output_file):
    # 1. Define your forms whitelist
    allowed_forms = [
        "Kantonian Form",
        "Alolan Form",
        "Galarian Form",
        "Hisuian Form",
        "Paldean Form",
        "Max Raid Battle"
    ]

    # 2. Define DLC keywords
    teal_mask_areas = [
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

    indigo_disk_areas = [
        "Biome",
        "Blueberry Academy",
        "Canyon Biome",
        "Coastal Biome",
        "Polar Biome",
        "Savanna Biome",
        "Chargestone Cavern",
        "Central Plaza",
        "Torchlit Labyrinth",
    ]

    isle_of_armor_areas = [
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

    crown_tundra_areas = [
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

    # 3. List all keys you want to transform
    target_keys = [
        "Scarlet - The Hidden Treasure of Area Zero",
        "Violet - The Hidden Treasure of Area Zero",
        "Expansion Pass",
        "The Hidden Treasure of Area Zero",
        "Sword - Expansion Pass",
        "Shield - Expansion Pass",
    ]

    try:
        with open(input_file, "r", encoding="utf-8") as f:
            data = json.load(f)

        for pokemon in data:
            locs = pokemon.get("locations", {})

            # Loop through every key we are interested in
            for key in target_keys:
                if key in locs and isinstance(locs[key], str):
                    original_text = locs[key].replace("/n", "\n")
                    lines = original_text.split("\n")

                    structured_data = {}

                    for line in lines:
                        if not line.strip():
                            continue

                        # Identify Form
                        detected_form = "General"
                        clean_line = line
                        for form in allowed_forms:
                            if f"({form})" in line:
                                detected_form = form
                                clean_line = line.replace(f"({form})", "").strip()
                                break

                        if detected_form not in structured_data:
                            structured_data[detected_form] = {
                                "Teal Mask": [],
                                "Indigo Disk": [],
                                "Other": [],
                                "Isle of Armor": [],
                                "Crown Tundra": [],
                            }

                        # Split by comma
                        raw_locations = [
                            l.strip() for l in clean_line.split(",") if l.strip()
                        ]

                        for loc in raw_locations:
                            if any(area in loc for area in teal_mask_areas):
                                structured_data[detected_form]["Teal Mask"].append(loc)
                            elif any(area in loc for area in indigo_disk_areas):
                                structured_data[detected_form]["Indigo Disk"].append(
                                    loc
                                )
                            elif any(area in loc for area in isle_of_armor_areas):
                                structured_data[detected_form]["Isle of Armor"].append(
                                    loc
                                )
                            elif any(area in loc for area in crown_tundra_areas):
                                structured_data[detected_form]["Crown Tundra"].append(
                                    loc
                                )
                            else:
                                structured_data[detected_form]["Other"].append(loc)

                    # Cleanup: Remove empty buckets
                    for form in structured_data:
                        structured_data[form] = {
                            k: v for k, v in structured_data[form].items() if v
                        }

                    # Overwrite the specific key with the new dictionary
                    locs[key] = structured_data

        with open(output_file, "w", encoding="utf-8") as f:
            json.dump(data, f, indent=4, ensure_ascii=False)

        print(f"Successfully processed {len(target_keys)} keys across all objects.")

    except Exception as e:
        print(f"Error: {e}")


process_multiple_pokemon_keys("input.json", "output.json")
