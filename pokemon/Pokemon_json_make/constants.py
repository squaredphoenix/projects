APP_NAME = "Pokémon JSON Builder"
ORG_NAME = "PokeJSONBuilder"

GAMES: list[str] = [
    "Let's Go Pikachu",
    "Let's Go Eevee",
    "Sword",
    "Shield",
    "Sword - Isle of Armor",
    "Shield - Isle of Armor",
    "Sword - Crown Tundra",
    "Shield - Crown Tundra",
    "Brilliant Diamond",
    "Shining Pearl",
    "Scarlet",
    "Violet",
    "Scarlet - Teal Mask",
    "Violet - Teal Mask",
    "Scarlet - Indigo Disk",
    "Violet - Indigo Disk",
    "Legends: Arceus",
    "Legends: Z-A",
    "Legends: Z-A - Mega Dimension",
]

# Maps export group label → ordered list of game names within that group.
# The order here controls the order of keys in the exported JSON.
GAME_GROUPS: dict[str, list[str]] = {
    "Let's GO": [
        "Let's Go Pikachu",
        "Let's Go Eevee",
    ],
    "SwSh": [
        "Sword",
        "Shield",
        "Sword - Isle of Armor",
        "Shield - Isle of Armor",
        "Sword - Crown Tundra",
        "Shield - Crown Tundra",
    ],
    "BDSP": [
        "Brilliant Diamond",
        "Shining Pearl",
    ],
    "SV": [
        "Scarlet",
        "Violet",
        "Scarlet - Teal Mask",
        "Violet - Teal Mask",
        "Scarlet - Indigo Disk",
        "Violet - Indigo Disk",
    ],
    "LA": [
        "Legends: Arceus",
    ],
    "LZA": [
        "Legends: Z-A",
        "Legends: Z-A - Mega Dimension",
    ],
}

REGIONAL_FORMS: list[str] = [
    "Alolan",
    "Galarian",
    "Hisuian",
    "Paldean",
    "Custom",
]
