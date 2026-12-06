import json

# Input and output files
INPUT_FILE = "pokedex.json"
OUTPUT_FILE = "pokedex_updated.json"

REGIONAL_FORMS = [
    "Alolan",
    "Galarian",
    "Hisuian",
    "Paldean"
]


def get_region(name):
    """Return the regional prefix if the Pokémon is a regional form."""
    for region in REGIONAL_FORMS:
        if region in name:
            return region
    return None


with open(INPUT_FILE, "r", encoding="utf-8") as f:
    pokemon_list = json.load(f)

current_dex = 1
last_base_number = "1"

for pokemon in pokemon_list:
    region = get_region(pokemon["name"])

    if region:
        # Regional form uses the previous base Pokémon's number
        pokemon["dex_number"] = f"{last_base_number}{region[0]}"
    else:
        # New base Pokémon
        last_base_number = str(current_dex)
        pokemon["dex_number"] = last_base_number
        current_dex += 1

with open(OUTPUT_FILE, "w", encoding="utf-8") as f:
    json.dump(pokemon_list, f, indent=2, ensure_ascii=False)

print(f"Updated dex numbers written to {OUTPUT_FILE}")