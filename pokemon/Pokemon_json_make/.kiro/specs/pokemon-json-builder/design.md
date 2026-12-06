# Design Document: Pokémon JSON Builder

## Overview

The Pokémon JSON Builder is a single-window PySide6 desktop application. The architecture is intentionally flat: a handful of Python modules, no frameworks beyond Qt, and no abstraction layers beyond what's needed to keep widgets manageable. The `MainWindow` class owns all application state and wires the UI together. A `DetailPanel` widget handles the per-Pokémon editing forms. Data is stored in plain Python dataclasses and serialized with the stdlib `json` module.

Run with:
```
python main.py
```

## Architecture

The application is organized as six Python files. Dependencies flow in one direction — UI files import from models and constants, never the reverse.

```
pokemon_json_make/
├── main.py        # Entry point: creates QApplication, instantiates MainWindow, runs exec()
├── models.py      # Pokemon dataclass, dataset helpers (parse_import, serialize_pokemon)
├── ui_main.py     # MainWindow: menu bar, splitter layout, list panel, nav buttons, wiring
├── ui_detail.py   # DetailPanel widget: header label, Forms group, Games group (GameRow widgets)
├── ui_import.py   # ImportDialog: paste-text dialog with a QPlainTextEdit and OK/Cancel
└── constants.py   # GAMES list (19 entries in order), REGIONAL_FORMS list, app-level constants
```

Dependency direction: `ui_main` → `ui_detail`, `ui_import`, `models`, `constants`. `ui_detail` → `models`, `constants`. `models` → stdlib only.

### UI Layout

```
QMainWindow
└── central widget: QWidget
    └── QVBoxLayout
        └── QSplitter (Horizontal)
            ├── Left panel: QWidget (~220px)
            │   └── QVBoxLayout
            │       ├── QLineEdit  (search, maxLength=100)
            │       └── QListWidget
            └── Right panel: QWidget
                └── QVBoxLayout
                    ├── QScrollArea → DetailPanel (scrollable, widgetResizable=True)
                    └── Nav bar: QHBoxLayout
                        ├── QPushButton "← Previous"
                        ├── QLabel "X / Y" (centered, stretch)
                        └── QPushButton "Next →"
Menu bar
├── File
│   ├── Import from Paste   (Ctrl+I)
│   ├── Import from File
│   ├── ──────────
│   ├── Save Project        (Ctrl+S)
│   ├── Save Project As     (Ctrl+Shift+S)
│   ├── Open Project        (Ctrl+O)
│   ├── ──────────
│   └── Export JSON         (Ctrl+E)
```

### Key Interactions / Signal Flow

| Trigger | Handler | Effect |
|---|---|---|
| `QListWidget.currentRowChanged` | `_on_list_selection_changed()` | Save current state → `detail_panel.load_pokemon(new)` → update nav + progress label |
| "← Previous" clicked | `_on_prev()` | Decrement `current_index` → sync list selection → `load_pokemon` |
| "Next →" clicked | `_on_next()` | Increment `current_index` → sync list selection → `load_pokemon` |
| `DetailPanel.changed` | `_on_detail_changed()` | `self.dirty = True`; update window title with `*` prefix |
| Import confirmed | `_on_import_done(names, mode)` | Rebuild `pokemon_list` → `_refresh_list()` → select index 0 |
| "Save Project" | `_save_project()` | If no path: open dialog → write JSON → update `project_path`, `dirty=False`, reset timer |
| "Save Project As" | `_save_project_as()` | Always open dialog → same as above |
| "Open Project" | `_open_project()` | Check dirty → unsaved-changes prompt if needed → open dialog → load file → refresh |
| "Export JSON" | `_export_json()` | Open save dialog (default `.json`) → serialize all → write file |
| `QTimer.timeout` (60s) | `_autosave()` | If path set and dirty: write project → reset timer; on error: status bar message |
| `search_input.textChanged` | `_on_search_changed(text)` | Recompute `filtered_indices` → `_refresh_list()` |

When Prev/Next is activated, `current_index` is updated and `list_widget.setCurrentRow()` is called to keep the list highlight in sync. When a list item is clicked, the handler reads `Qt.UserRole` data from the item to get the original index in `pokemon_list`.

### Auto-Save

A `QTimer` fires every 60 seconds. If `project_path` is set and `dirty` is True, the project is saved silently. The timer restarts after any successful save (auto or manual). On error, `QStatusBar.showMessage(msg, 5000)` shows a non-blocking 5-second notification.

### Search / Filter

`search_input.textChanged` → `_on_search_changed(text)` rebuilds `filtered_indices` (indices into `pokemon_list` whose names contain the query, case-insensitive). `_refresh_list()` repopulates the `QListWidget` with `QListWidgetItem` entries that store the original index as `Qt.UserRole`. When no results match, a non-selectable "No results found" item is added; the detail view is left unchanged.

## Components and Interfaces

### MainWindow (`ui_main.py`)

Owns all application state and wires the UI together.

```python
# State fields
self.pokemon_list: list[Pokemon]   # master list in dex-number order
self.filtered_indices: list[int]   # indices into pokemon_list matching current search
self.current_index: int            # index into pokemon_list (-1 when empty)
self.project_path: str | None      # current .pkjson file path
self.dirty: bool                   # True when there are unsaved changes
self.last_project_dir: str         # persisted in QSettings
self.last_export_dir: str          # persisted in QSettings
```

`QSettings(org="PokeJSONBuilder", app="PokeJSONBuilder")` persists `last_project_dir`, `last_export_dir`, and `window/geometry` across sessions.

Key methods:
- `_refresh_list()` — rebuild `QListWidget` from `filtered_indices`
- `_load_pokemon_at(index)` — call `detail_panel.load_pokemon()`, update nav buttons and progress label
- `_save_project()` / `_save_project_as()` — write `.pkjson`, update `project_path`, `dirty=False`, reset timer
- `_open_project()` — check dirty, prompt if needed, read `.pkjson`, rebuild list
- `_export_json()` — serialize all Pokémon, write `.json`
- `_import_from_text(raw)` / `_import_from_file(path)` — parse names, handle replace/append

### DetailPanel (`ui_detail.py`)

Self-contained editing form for a single Pokémon.

```python
class DetailPanel(QWidget):
    changed = Signal()   # emitted on any user edit

    def load_pokemon(self, pokemon: Pokemon | None) -> None:
        """Populate all widgets from the Pokemon record. None clears/disables the form."""

    def _on_change(self) -> None:
        """Write widget state back to self._pokemon, then emit changed."""
```

Internal layout:
```
DetailPanel
└── QVBoxLayout
    ├── header_label: QLabel  ("#001 Bulbasaur")
    ├── QGroupBox "Forms"
    │   └── QVBoxLayout
    │       ├── QCheckBox "Has Mega?"
    │       ├── QCheckBox "Has Gigantamax?"
    │       ├── QCheckBox "Has Regional Form?"
    │       └── regional_row: QHBoxLayout (hidden when unchecked)
    │           ├── QComboBox  [Alolan, Galarian, Hisuian, Paldean, Custom]
    │           └── QLineEdit  (custom name, maxLength=50, hidden unless Custom selected)
    └── QGroupBox "Games"
        └── QScrollArea
            └── QVBoxLayout  (one GameRow per game, 19 total)
```

### GameRow (`ui_detail.py`)

One widget per game, embedded inside `DetailPanel`.

```
GameRow
└── QVBoxLayout
    ├── QCheckBox  "Obtainable? — <Game Name>"
    └── locations_frame: QFrame (shown/hidden)
        └── QVBoxLayout
            ├── [QHBoxLayout: QLineEdit(maxLength=100) + QPushButton "Remove"] × N
            └── QPushButton "Add Location"  (disabled when N == 20)
```

`GameRow.write_to(pokemon)`:
- If checkbox unchecked: remove game key from `pokemon.games`
- If checked: set `pokemon.games[game] = [loc for loc in field_values if loc.strip()]`

### ImportDialog (`ui_import.py`)

Used for paste-import only. File-import reads directly with `pathlib.Path.read_text()`.

```
ImportDialog (QDialog)
└── QVBoxLayout
    ├── QLabel "Paste Pokémon names (one per line):"
    ├── QPlainTextEdit
    └── QDialogButtonBox (OK, Cancel)
```

### models.py

```python
def parse_import(raw: str) -> tuple[list[str], list[int]]:
    """Returns (valid_names, skipped_line_numbers_1indexed).
    Trims whitespace, drops empty lines, skips lines >50 chars."""

def serialize_pokemon(p: Pokemon) -> dict:
    """Returns export dict with enforced key order."""
```

### constants.py

```python
GAMES: list[str]          # 19 game names in required order
REGIONAL_FORMS: list[str] # ["Alolan", "Galarian", "Hisuian", "Paldean", "Custom"]
APP_NAME = "Pokémon JSON Builder"
ORG_NAME = "PokeJSONBuilder"
```

## Data Models

### Pokemon Dataclass

```python
from dataclasses import dataclass, field

@dataclass
class Pokemon:
    dex_number: int
    name: str
    captured: bool = False
    forms: dict = field(default_factory=lambda: {
        "mega": False,
        "gigantamax": False,
        "regional": None,   # None | str (e.g. "Alolan", "Kalosian")
    })
    games: dict = field(default_factory=dict)
    # games: {game_name: [location_str, ...]}
    # A game key is only present when "Obtainable?" is checked for that game.
```

`forms["regional"]` is either `None` or the region string. For custom regions it is the raw user text. The UI determines whether to show the preset combo or the free-text input by checking if the stored value is in `REGIONAL_FORMS` (excluding "Custom").

### Export Serialization

Key order is enforced by inserting into a plain `dict` in sequence:

```python
def serialize_pokemon(p: Pokemon) -> dict:
    forms_list = []
    if p.forms.get("mega"):      forms_list.append("Mega")
    if p.forms.get("gigantamax"): forms_list.append("Gigantamax")
    if p.forms.get("regional"):  forms_list.append(p.forms["regional"])

    games_obj = {}
    for game in GAMES:
        if game in p.games:
            games_obj[game] = p.games[game]   # [] or [location, ...]

    return {
        "dex_number": str(p.dex_number),
        "name": p.name,
        "captured": p.captured,
        "Forms": forms_list,
        "Games": games_obj,
    }
```

Written with `json.dumps(data, indent=2, ensure_ascii=False)`.

### Project File Format

`.pkjson` stores the full in-memory state for round-trip editing:

```json
{
  "version": 1,
  "pokemon": [
    {
      "dex_number": 1,
      "name": "Bulbasaur",
      "captured": false,
      "forms": { "mega": false, "gigantamax": false, "regional": null },
      "games": { "Scarlet": ["South Province (Area One)"] }
    }
  ]
}
```

Project files use integer `dex_number` and the full `forms` dict (not the export array form). On load: parse JSON → check for top-level `"pokemon"` list key → reconstruct `Pokemon` dataclasses. Missing key or parse error → show error, leave dataset unchanged.

## Error Handling

| Scenario | Behavior |
|---|---|
| Import: empty source | Error dialog; dataset unchanged |
| Import: file read error | Error dialog with failure message; dataset unchanged |
| Import: name >50 chars | Skip entry; warning lists affected line numbers; rest of import proceeds |
| Import: user cancels replace/append dialog | No change |
| Export: user cancels save dialog | Abort silently; no file written |
| Export: file write error | Error dialog with path and failure description |
| Save Project: write error | Error dialog with path; `project_path` unchanged |
| Open Project: not a Valid_Project_File | Error dialog; dataset unchanged |
| Open Project: unsaved changes | Prompt (Save / Discard / Cancel) before proceeding |
| Auto-save: write error | Status bar message (non-blocking, auto-dismisses in 5s) |
| Search: no results | "No results found" (non-selectable) in list; detail view unchanged |

## Correctness Properties

### Property 1: Sequential Dex Numbering
Dex numbers are always sequential integers. In replace mode they start at 1. In append mode they continue from (last existing Dex_Number + 1). No gaps or duplicates are introduced by the import process.

**Validates: Requirements 1.4**

### Property 2: Captured Default
`captured` is always `false` for newly imported Pokémon. The import process never sets `captured` to `true`.

**Validates: Requirements 1.5**

### Property 3: Export Key Order
The export serialization always produces JSON object keys in this exact order: `dex_number`, `name`, `captured`, `Forms`, `Games`.

**Validates: Requirements 5.5**

### Property 4: Forms Array Invariant
`Forms` in the export is always a JSON array. It is `[]` when no form checkboxes are checked.

**Validates: Requirements 5.6**

### Property 5: Games Object Invariant
`Games` in the export is always a JSON object. It is `{}` when no games have "Obtainable?" checked.

**Validates: Requirements 5.7**

### Property 6: No Empty Locations
Empty and whitespace-only location strings are never written to the in-memory record or the export file.

**Validates: Requirements 4.8**

### Property 7: Auto-Save Timer Reset
The auto-save timer always resets after any successful save (manual or automatic), preventing back-to-back rapid saves within the 60-second window.

**Validates: Requirements 7.1**

### Property 8: Navigation Save-Before-Load
Navigating away from a Pokémon always writes the current widget state back to the in-memory model before loading the next entry, so no edits are lost during navigation.

**Validates: Requirements 3.8, 4.7**

## Testing Strategy

The application targets manual functional testing. There are no automated tests beyond what can be verified by running the app. Key scenarios to verify manually:

- Import via paste and file; append and replace modes; empty source; names >50 chars
- Navigation (Prev/Next, list click, empty dataset, single-entry dataset)
- Forms: check/uncheck each checkbox; custom regional free-text; load state on navigation
- Games: check/uncheck obtainable; add/remove locations; max 20 locations; empty location not saved
- Export: output file matches required JSON structure and key order; cancel aborts silently
- Save/Open project: round-trip (save → close → reopen → verify); unsaved-changes prompt
- Auto-save: verify timer fires at 60s; verify error notification appears on write failure
- Search: filter, clear, no-results message, selection from results
