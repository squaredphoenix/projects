from __future__ import annotations

import re
from dataclasses import dataclass, field

from constants import GAME_GROUPS, GAMES


@dataclass
class Pokemon:
    dex_number: int
    name: str
    captured: bool = False
    forms: dict = field(default_factory=lambda: {
        "mega": False,
        "gigantamax": False,
        # Now a list of strings, e.g. ["Alolan", "Galarian"] or []
        "regional": [],
    })
    games: dict = field(default_factory=dict)


# ── Location expansion ─────────────────────────────────────────────────────────

def expand_locations(raw: str) -> list[str]:
    """Expand a shorthand location string into a list of individual location strings.

    Supported shorthand patterns:

    1. Suffix list after a separator (either " - " or ": "):
       "Prefix - A, B, C"        → ["Prefix - A", "Prefix - B", "Prefix - C"]
       "Prefix: A, B, C"         → ["Prefix: A", "Prefix: B", "Prefix: C"]

       Each suffix may itself carry a parenthetical tag, e.g.:
       "Hyperspace Lumiose - Poison (4 Star), Grass (4 Star)"
         → ["Hyperspace Lumiose - Poison (4 Star)", "Hyperspace Lumiose - Grass (4 Star)"]

       The first separator found (leftmost " - " or ": ") is used as the split
       point. Everything before it is the prefix; everything after is parsed as a
       comma-separated list of suffixes.

    2. No recognised separator — returned as-is in a single-element list.
    """
    raw = raw.strip()
    if not raw:
        return []

    # Find the leftmost separator: either " - " or ": "
    dash_pos = raw.find(" - ")
    colon_pos = raw.find(": ")

    # Pick whichever comes first (both present → take the earlier one)
    sep = None
    sep_len = 0
    if dash_pos != -1 and (colon_pos == -1 or dash_pos <= colon_pos):
        sep = " - "
        sep_pos = dash_pos
        sep_len = 3
    elif colon_pos != -1:
        sep = ": "
        sep_pos = colon_pos
        sep_len = 2

    if sep is None:
        # No separator found — treat as a single plain location
        return [raw]

    prefix = raw[:sep_pos]
    rest = raw[sep_pos + sep_len:]

    # Split the rest by commas, but only at the top level
    # (i.e. commas NOT inside parentheses)
    suffixes = _split_top_level(rest)

    if len(suffixes) <= 1:
        # Only one suffix — no expansion needed
        return [raw]

    return [f"{prefix}{sep}{s.strip()}" for s in suffixes if s.strip()]


def _split_top_level(text: str) -> list[str]:
    """Split *text* by commas that are not inside parentheses."""
    parts: list[str] = []
    depth = 0
    current: list[str] = []
    for ch in text:
        if ch == "(":
            depth += 1
            current.append(ch)
        elif ch == ")":
            depth -= 1
            current.append(ch)
        elif ch == "," and depth == 0:
            parts.append("".join(current))
            current = []
        else:
            current.append(ch)
    if current:
        parts.append("".join(current))
    return parts


# ── Import parsing ─────────────────────────────────────────────────────────────

def parse_import(raw: str) -> tuple[list[str], list[int]]:
    """Returns (valid_names, skipped_line_numbers_1indexed).
    Trims whitespace, drops empty lines, skips lines >50 chars."""
    valid_names: list[str] = []
    skipped: list[int] = []

    for line_num, line in enumerate(raw.splitlines(), start=1):
        trimmed = line.strip()
        if not trimmed:
            continue
        if len(trimmed) > 50:
            skipped.append(line_num)
            continue
        valid_names.append(trimmed)

    return valid_names, skipped


# ── Serialization ──────────────────────────────────────────────────────────────

def serialize_pokemon(p: Pokemon) -> dict:
    """Returns export dict with enforced key order and grouped Games structure."""
    forms_list: list[str] = []
    if p.forms.get("mega"):
        forms_list.append("Mega")
    if p.forms.get("gigantamax"):
        forms_list.append("Gigantamax")
    # regional is now a list
    for r in p.forms.get("regional") or []:
        if r:
            forms_list.append(r)

    # Build grouped Games dict
    games_dict: dict = {}
    for group_name, group_games in GAME_GROUPS.items():
        group_dict: dict = {}
        for game in group_games:
            if game in p.games:
                raw_locs: list[str] = p.games[game]
                # Expand each location entry
                expanded: list[str] = []
                for loc in raw_locs:
                    expanded.extend(expand_locations(loc))
                entry: dict = {"In game": True}
                if expanded:
                    entry["Locations"] = expanded
                else:
                    entry["Locations"] = []
                group_dict[game] = entry
            else:
                group_dict[game] = {"In game": False}
        games_dict[group_name] = group_dict

    return {
        "dex_number": str(p.dex_number),
        "name": p.name,
        "captured": p.captured,
        "Forms": forms_list,
        "Games": games_dict,
    }


# ── Project round-trip ─────────────────────────────────────────────────────────

def pokemon_to_project_dict(p: Pokemon) -> dict:
    """Serialize a Pokemon to the .pkjson project file format (full round-trip dict)."""
    forms = dict(p.forms)
    # Ensure regional is stored as a list
    if not isinstance(forms.get("regional"), list):
        old = forms.get("regional")
        forms["regional"] = [old] if old else []
    return {
        "dex_number": p.dex_number,
        "name": p.name,
        "captured": p.captured,
        "forms": forms,
        "games": dict(p.games),
    }


def project_dict_to_pokemon(d: dict) -> Pokemon:
    """Reconstruct a Pokemon dataclass from a .pkjson project dict.

    Raises ValueError if required fields are missing or have incorrect types.
    """
    if not isinstance(d, dict):
        raise ValueError(f"Expected a dict for Pokémon entry, got {type(d).__name__}")

    if "dex_number" not in d:
        raise ValueError("Pokémon entry is missing required field 'dex_number'")
    if "name" not in d:
        raise ValueError("Pokémon entry is missing required field 'name'")

    dex_number = d["dex_number"]
    name = d["name"]

    if not isinstance(dex_number, int):
        raise ValueError(
            f"Field 'dex_number' must be an int, got {type(dex_number).__name__!r}"
        )
    if not isinstance(name, str):
        raise ValueError(
            f"Field 'name' must be a str, got {type(name).__name__!r}"
        )

    captured = d.get("captured", False)
    if not isinstance(captured, bool):
        raise ValueError(
            f"Field 'captured' must be a bool, got {type(captured).__name__!r}"
        )

    games = d.get("games", {})
    if not isinstance(games, dict):
        raise ValueError(
            f"Field 'games' must be a dict, got {type(games).__name__!r}"
        )

    raw_forms = d.get("forms", {})
    if not isinstance(raw_forms, dict):
        raise ValueError(
            f"Field 'forms' must be a dict, got {type(raw_forms).__name__!r}"
        )

    # Migrate old str regional → list
    raw_regional = raw_forms.get("regional", [])
    if isinstance(raw_regional, str):
        regional: list[str] = [raw_regional] if raw_regional else []
    elif isinstance(raw_regional, list):
        regional = [r for r in raw_regional if isinstance(r, str) and r]
    else:
        regional = []

    forms = {
        "mega": raw_forms.get("mega", False),
        "gigantamax": raw_forms.get("gigantamax", False),
        "regional": regional,
    }

    return Pokemon(
        dex_number=dex_number,
        name=name,
        captured=captured,
        forms=forms,
        games=games,
    )
