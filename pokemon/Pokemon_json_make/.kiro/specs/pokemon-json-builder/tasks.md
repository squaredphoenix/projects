# Implementation Plan

## Overview

14 tasks (58 sub-tasks) implement the Pokémon JSON Builder desktop application using Python 3 and PySide6. The build order follows natural dependencies: scaffold first, then the data model and import dialog in parallel, then the MainWindow shell, then detail panel sections, then all wiring and integration. Tasks 1–3 can run in parallel. Tasks 4–5 build the window skeleton. Tasks 6–7 build the detail panel. Tasks 8–14 integrate everything end-to-end.

## Task Dependency Graph

```json
{
  "waves": [
    { "wave": 1, "tasks": ["1"] },
    { "wave": 2, "tasks": ["2", "3"] },
    { "wave": 3, "tasks": ["4"] },
    { "wave": 4, "tasks": ["5"] },
    { "wave": 5, "tasks": ["6"] },
    { "wave": 6, "tasks": ["7"] },
    { "wave": 7, "tasks": ["8", "12"] },
    { "wave": 8, "tasks": ["9"] },
    { "wave": 9, "tasks": ["10", "11"] },
    { "wave": 10, "tasks": ["13"] },
    { "wave": 11, "tasks": ["14"] }
  ]
}
```

## Tasks

- [x] 1. Project scaffold and constants
  **Description:** Set up the project directory structure, create all empty/stub files, and populate constants.py with the full GAMES list and REGIONAL_FORMS.
  **Files:** `/home/squaredphoenix/Documents/Code/New_32_27_Monitors/Pokemon_json_make/constants.py`, `/home/squaredphoenix/Documents/Code/New_32_27_Monitors/Pokemon_json_make/models.py`, `/home/squaredphoenix/Documents/Code/New_32_27_Monitors/Pokemon_json_make/main.py`, `/home/squaredphoenix/Documents/Code/New_32_27_Monitors/Pokemon_json_make/ui_main.py`, `/home/squaredphoenix/Documents/Code/New_32_27_Monitors/Pokemon_json_make/ui_detail.py`, `/home/squaredphoenix/Documents/Code/New_32_27_Monitors/Pokemon_json_make/ui_import.py`

  - [x] 1.1 Create constants.py with GAMES list (19 entries in order), REGIONAL_FORMS list, APP_NAME, ORG_NAME
    **Description:** Populate constants.py with APP_NAME, ORG_NAME, the full ordered GAMES list of 19 entries, and the REGIONAL_FORMS list used throughout the application.
    **Files:** `/home/squaredphoenix/Documents/Code/New_32_27_Monitors/Pokemon_json_make/constants.py`

  - [x] 1.2 Create models.py stub (just imports and empty dataclass/function stubs)
    **Description:** Create models.py with the necessary imports and empty stubs for the Pokemon dataclass and all data-layer functions so the module is importable from the start.
    **Files:** `/home/squaredphoenix/Documents/Code/New_32_27_Monitors/Pokemon_json_make/models.py`

  - [x] 1.3 Create main.py stub (just QApplication + MainWindow import + exec)
    **Description:** Create main.py with a minimal entry point that constructs a QApplication, imports MainWindow, and calls exec() so the application can be launched immediately.
    **Files:** `/home/squaredphoenix/Documents/Code/New_32_27_Monitors/Pokemon_json_make/main.py`

  - [x] 1.4 Create ui_main.py, ui_detail.py, ui_import.py stubs (empty QWidget/QDialog subclasses)
    **Description:** Create each UI module with an empty subclass of the appropriate Qt base class (QMainWindow, QWidget, QDialog) so all imports resolve before implementation begins.
    **Files:** `/home/squaredphoenix/Documents/Code/New_32_27_Monitors/Pokemon_json_make/ui_main.py`, `/home/squaredphoenix/Documents/Code/New_32_27_Monitors/Pokemon_json_make/ui_detail.py`, `/home/squaredphoenix/Documents/Code/New_32_27_Monitors/Pokemon_json_make/ui_import.py`

- [x] 2. Data model
  **Description:** Implement the Pokemon dataclass and all data-layer functions in models.py.
  **Depends on:** 1
  **Files:** `/home/squaredphoenix/Documents/Code/New_32_27_Monitors/Pokemon_json_make/models.py`, `/home/squaredphoenix/Documents/Code/New_32_27_Monitors/Pokemon_json_make/constants.py`

  - [x] 2.1 Implement Pokemon dataclass with dex_number, name, captured, forms dict, games dict
    **Description:** Define the Pokemon dataclass with fields: dex_number (int), name (str), captured (bool), forms (dict), and games (dict) using Python's dataclasses module.
    **Files:** `/home/squaredphoenix/Documents/Code/New_32_27_Monitors/Pokemon_json_make/models.py`

  - [x] 2.2 Implement parse_import(raw: str) -> tuple[list[str], list[int]] — trims whitespace, drops empty lines, skips names >50 chars, returns (valid_names, skipped_line_numbers)
    **Description:** Implement parse_import() to split raw text into lines, trim whitespace, drop empty lines, skip any name exceeding 50 characters, and return a tuple of valid name strings and 1-based line numbers that were skipped.
    **Files:** `/home/squaredphoenix/Documents/Code/New_32_27_Monitors/Pokemon_json_make/models.py`

  - [x] 2.3 Implement serialize_pokemon(p: Pokemon) -> dict — enforces key order dex_number/name/captured/Forms/Games; builds Forms list and Games object per spec
    **Description:** Implement serialize_pokemon() to produce an ordered dict with keys dex_number, name, captured, Forms (list of form strings), and Games (object mapping game names to location lists), matching the export JSON specification.
    **Files:** `/home/squaredphoenix/Documents/Code/New_32_27_Monitors/Pokemon_json_make/models.py`

  - [x] 2.4 Implement pokemon_to_project_dict(p: Pokemon) -> dict and project_dict_to_pokemon(d: dict) -> Pokemon for .pkjson round-trip serialization
    **Description:** Implement pokemon_to_project_dict() and project_dict_to_pokemon() to enable lossless round-trip serialization of Pokemon instances to and from the .pkjson project file format.
    **Files:** `/home/squaredphoenix/Documents/Code/New_32_27_Monitors/Pokemon_json_make/models.py`

- [x] 3. ImportDialog
  **Description:** Implement the paste-import dialog in ui_import.py.
  **Depends on:** 1
  **Files:** `/home/squaredphoenix/Documents/Code/New_32_27_Monitors/Pokemon_json_make/ui_import.py`

  - [x] 3.1 Build ImportDialog(QDialog) with QPlainTextEdit and OK/Cancel buttons
    **Description:** Create ImportDialog as a QDialog subclass containing a QPlainTextEdit for pasting Pokémon names and a standard OK/Cancel button box that accepts or rejects the dialog.
    **Files:** `/home/squaredphoenix/Documents/Code/New_32_27_Monitors/Pokemon_json_make/ui_import.py`

  - [x] 3.2 Expose get_text() -> str method to retrieve the pasted text
    **Description:** Implement get_text() on ImportDialog to return the current contents of the QPlainTextEdit as a plain string for use by the import handler.
    **Files:** `/home/squaredphoenix/Documents/Code/New_32_27_Monitors/Pokemon_json_make/ui_import.py`

- [x] 4. MainWindow skeleton
  **Description:** Build the MainWindow shell: menu bar, splitter layout, left panel (search + list), right panel (scroll area placeholder + nav bar).
  **Depends on:** 1, 2
  **Files:** `/home/squaredphoenix/Documents/Code/New_32_27_Monitors/Pokemon_json_make/ui_main.py`, `/home/squaredphoenix/Documents/Code/New_32_27_Monitors/Pokemon_json_make/constants.py`

  - [x] 4.1 Create MainWindow with QSplitter layout, left panel (QLineEdit search + QListWidget), right panel with QScrollArea and nav bar (Previous label Next)
    **Description:** Construct the MainWindow central widget as a QSplitter with a left panel containing a search QLineEdit and QListWidget, and a right panel containing a QScrollArea (for the detail panel) and a navigation bar with Previous button, progress label, and Next button.
    **Files:** `/home/squaredphoenix/Documents/Code/New_32_27_Monitors/Pokemon_json_make/ui_main.py`

  - [x] 4.2 Add File menu with all actions: Import from Paste (Ctrl+I), Import from File, separator, Save Project (Ctrl+S), Save Project As (Ctrl+Shift+S), Open Project (Ctrl+O), separator, Export JSON (Ctrl+E)
    **Description:** Build the File menu on the MainWindow menu bar with all required actions and keyboard shortcuts, with separators placed as specified between import, project, and export action groups.
    **Files:** `/home/squaredphoenix/Documents/Code/New_32_27_Monitors/Pokemon_json_make/ui_main.py`

  - [x] 4.3 Initialize application state: pokemon_list, filtered_indices, current_index=-1, project_path=None, dirty=False; restore last_project_dir and last_export_dir from QSettings
    **Description:** Initialize all MainWindow instance variables for application state (pokemon_list, filtered_indices, current_index, project_path, dirty) and restore persisted directory preferences from QSettings using APP_NAME and ORG_NAME.
    **Files:** `/home/squaredphoenix/Documents/Code/New_32_27_Monitors/Pokemon_json_make/ui_main.py`, `/home/squaredphoenix/Documents/Code/New_32_27_Monitors/Pokemon_json_make/constants.py`

  - [x] 4.4 Implement _refresh_list() — repopulate QListWidget from filtered_indices, store original index as Qt.UserRole on each item; add non-selectable "No results found" item when empty
    **Description:** Implement _refresh_list() to clear and repopulate the QListWidget using filtered_indices, attaching the original pokemon_list index as Qt.UserRole data on each item, and inserting a non-selectable "No results found" item when filtered_indices is empty.
    **Files:** `/home/squaredphoenix/Documents/Code/New_32_27_Monitors/Pokemon_json_make/ui_main.py`

- [x] 5. Navigation and selection
  **Description:** Wire up list selection, Previous/Next buttons, and progress indicator.
  **Depends on:** 4
  **Files:** `/home/squaredphoenix/Documents/Code/New_32_27_Monitors/Pokemon_json_make/ui_main.py`

  - [x] 5.1 Implement _on_list_selection_changed() — read Qt.UserRole index, set current_index, call _load_pokemon_at()
    **Description:** Implement _on_list_selection_changed() to read the original pokemon_list index stored as Qt.UserRole from the selected list item, assign it to current_index, and call _load_pokemon_at() to update the detail view.
    **Files:** `/home/squaredphoenix/Documents/Code/New_32_27_Monitors/Pokemon_json_make/ui_main.py`

  - [x] 5.2 Implement _load_pokemon_at(index) — call detail_panel.load_pokemon(), update nav button enabled states, update progress label ("X / Y")
    **Description:** Implement _load_pokemon_at(index) to pass the Pokemon at the given index to detail_panel.load_pokemon(), update the enabled state of the Previous and Next buttons based on position, and update the progress label to show "X / Y" where X is 1-based current position and Y is total count.
    **Files:** `/home/squaredphoenix/Documents/Code/New_32_27_Monitors/Pokemon_json_make/ui_main.py`

  - [x] 5.3 Implement _on_prev() and _on_next() — update current_index, sync list selection, call _load_pokemon_at()
    **Description:** Implement _on_prev() and _on_next() to decrement or increment current_index within filtered_indices bounds, synchronize the QListWidget selection to match, and call _load_pokemon_at() to refresh the detail view.
    **Files:** `/home/squaredphoenix/Documents/Code/New_32_27_Monitors/Pokemon_json_make/ui_main.py`

  - [x] 5.4 Handle empty dataset: disable Previous, Next, and all detail edit controls; show empty detail view
    **Description:** When pokemon_list or filtered_indices is empty, disable the Previous and Next navigation buttons, call detail_panel.load_pokemon(None) to show an empty detail view, and ensure all editable controls in the detail panel are disabled.
    **Files:** `/home/squaredphoenix/Documents/Code/New_32_27_Monitors/Pokemon_json_make/ui_main.py`, `/home/squaredphoenix/Documents/Code/New_32_27_Monitors/Pokemon_json_make/ui_detail.py`

  - [x] 5.5 Auto-select first Pokémon on load when dataset is non-empty
    **Description:** After any operation that replaces the dataset (import, open project), automatically select the first item in the QListWidget and call _load_pokemon_at(0) when the dataset is non-empty.
    **Files:** `/home/squaredphoenix/Documents/Code/New_32_27_Monitors/Pokemon_json_make/ui_main.py`

- [x] 6. DetailPanel — Forms section
  **Description:** Implement the Forms group box in ui_detail.py: header label, Has Mega/Gigantamax/Regional checkboxes, regional combo, custom text input.
  **Depends on:** 2, 4
  **Files:** `/home/squaredphoenix/Documents/Code/New_32_27_Monitors/Pokemon_json_make/ui_detail.py`, `/home/squaredphoenix/Documents/Code/New_32_27_Monitors/Pokemon_json_make/constants.py`

  - [x] 6.1 Create DetailPanel(QWidget) with changed = Signal(); implement load_pokemon(pokemon | None) and _on_change()
    **Description:** Create the DetailPanel class as a QWidget subclass with a PySide6 Signal named changed. Implement load_pokemon() to populate all controls from a Pokemon instance or clear/disable them when None is passed, and stub _on_change() to emit the changed signal.
    **Files:** `/home/squaredphoenix/Documents/Code/New_32_27_Monitors/Pokemon_json_make/ui_detail.py`

  - [x] 6.2 Add header QLabel ("#NNN Name" format, zero-padded to 3 digits)
    **Description:** Add a header QLabel at the top of DetailPanel that displays the current Pokémon's dex number zero-padded to 3 digits followed by its name (e.g. "#001 Bulbasaur"), updated each time load_pokemon() is called.
    **Files:** `/home/squaredphoenix/Documents/Code/New_32_27_Monitors/Pokemon_json_make/ui_detail.py`

  - [x] 6.3 Add Forms QGroupBox with Has Mega?, Has Gigantamax?, Has Regional Form? checkboxes
    **Description:** Add a QGroupBox labelled "Forms" containing three QCheckBox widgets: "Has Mega?", "Has Gigantamax?", and "Has Regional Form?", each wired to _on_change().
    **Files:** `/home/squaredphoenix/Documents/Code/New_32_27_Monitors/Pokemon_json_make/ui_detail.py`

  - [x] 6.4 Add regional_row (hidden by default): QComboBox [Alolan, Galarian, Hisuian, Paldean, Custom] + QLineEdit (maxLength=50, hidden unless Custom selected)
    **Description:** Add a regional_row widget (hidden by default) inside the Forms group box containing a QComboBox populated from REGIONAL_FORMS with an additional "Custom" option, and a QLineEdit with maxLength=50 that is only visible when "Custom" is selected in the combo box.
    **Files:** `/home/squaredphoenix/Documents/Code/New_32_27_Monitors/Pokemon_json_make/ui_detail.py`, `/home/squaredphoenix/Documents/Code/New_32_27_Monitors/Pokemon_json_make/constants.py`

  - [x] 6.5 Wire Has Regional Form? toggle: show/hide regional_row; wire combo currentTextChanged: show/hide custom QLineEdit
    **Description:** Connect the "Has Regional Form?" checkbox so that checking it shows regional_row and unchecking hides it. Connect the QComboBox currentTextChanged signal so that selecting "Custom" shows the custom QLineEdit and any other selection hides it.
    **Files:** `/home/squaredphoenix/Documents/Code/New_32_27_Monitors/Pokemon_json_make/ui_detail.py`

  - [x] 6.6 Implement _on_change() for forms section: write mega/gigantamax/regional values back to self._pokemon.forms; emit changed
    **Description:** In _on_change(), read the current state of all Forms controls and write the corresponding values back to self._pokemon.forms (e.g. mega bool, gigantamax bool, regional string or None), then emit the changed signal.
    **Files:** `/home/squaredphoenix/Documents/Code/New_32_27_Monitors/Pokemon_json_make/ui_detail.py`

- [x] 7. DetailPanel — Games section
  **Description:** Implement the Games group box and GameRow widget.
  **Depends on:** 6
  **Files:** `/home/squaredphoenix/Documents/Code/New_32_27_Monitors/Pokemon_json_make/ui_detail.py`, `/home/squaredphoenix/Documents/Code/New_32_27_Monitors/Pokemon_json_make/constants.py`

  - [x] 7.1 Create GameRow(QWidget) with Obtainable? QCheckBox, locations_frame (QFrame, hidden by default)
    **Description:** Create the GameRow class as a QWidget subclass with a game-name label, an "Obtainable?" QCheckBox, and a locations_frame QFrame that is hidden by default and will hold the location input rows.
    **Files:** `/home/squaredphoenix/Documents/Code/New_32_27_Monitors/Pokemon_json_make/ui_detail.py`

  - [x] 7.2 Add "Add Location" QPushButton inside locations_frame; disable it when 20 locations are present
    **Description:** Add an "Add Location" QPushButton inside the locations_frame. After each add or remove operation, check the current count of location rows and disable the button when 20 locations are already present, re-enabling it when below that limit.
    **Files:** `/home/squaredphoenix/Documents/Code/New_32_27_Monitors/Pokemon_json_make/ui_detail.py`

  - [x] 7.3 Implement add_location_row() — append QHBoxLayout with QLineEdit(maxLength=100) + Remove QPushButton to locations_frame
    **Description:** Implement add_location_row() to dynamically append a new row to locations_frame consisting of a QHBoxLayout containing a QLineEdit with maxLength=100 for the location name and a "Remove" QPushButton connected to remove that row.
    **Files:** `/home/squaredphoenix/Documents/Code/New_32_27_Monitors/Pokemon_json_make/ui_detail.py`

  - [x] 7.4 Implement remove_location_row(row_widget) — remove the row from the layout and delete it
    **Description:** Implement remove_location_row() to remove the specified row widget from the locations_frame layout, delete it, and update the "Add Location" button's enabled state accordingly.
    **Files:** `/home/squaredphoenix/Documents/Code/New_32_27_Monitors/Pokemon_json_make/ui_detail.py`

  - [x] 7.5 Wire Obtainable? toggle: show/hide locations_frame; add/remove game key from pokemon.games
    **Description:** Connect the "Obtainable?" checkbox so that checking it shows locations_frame and unchecking hides it, and update pokemon.games to add the game key (with an empty list) when checked or remove it entirely when unchecked.
    **Files:** `/home/squaredphoenix/Documents/Code/New_32_27_Monitors/Pokemon_json_make/ui_detail.py`

  - [x] 7.6 Implement GameRow.write_to(pokemon) — if unchecked: remove game key; if checked: set game key to [loc.strip() for loc in fields if loc.strip()]
    **Description:** Implement write_to(pokemon) on GameRow to update the Pokemon's games dict: if the "Obtainable?" checkbox is unchecked remove the game's key entirely; if checked set the game's key to the list of non-empty stripped location strings from all location QLineEdit fields.
    **Files:** `/home/squaredphoenix/Documents/Code/New_32_27_Monitors/Pokemon_json_make/ui_detail.py`

  - [x] 7.7 Add Games QGroupBox with QScrollArea containing one GameRow per game in GAMES order
    **Description:** Add a "Games" QGroupBox to DetailPanel containing a QScrollArea that holds a vertical layout with one GameRow widget per entry in the GAMES constant list, in order.
    **Files:** `/home/squaredphoenix/Documents/Code/New_32_27_Monitors/Pokemon_json_make/ui_detail.py`, `/home/squaredphoenix/Documents/Code/New_32_27_Monitors/Pokemon_json_make/constants.py`

  - [x] 7.8 Wire all GameRow signals to DetailPanel._on_change()
    **Description:** Connect the changed signal (or relevant signals) from every GameRow to DetailPanel._on_change() so that any edit in any game row triggers dirty tracking and propagates up to MainWindow.
    **Files:** `/home/squaredphoenix/Documents/Code/New_32_27_Monitors/Pokemon_json_make/ui_detail.py`

- [x] 8. Import functionality
  **Description:** Implement import-from-paste and import-from-file in MainWindow.
  **Depends on:** 3, 5, 6, 7
  **Files:** `/home/squaredphoenix/Documents/Code/New_32_27_Monitors/Pokemon_json_make/ui_main.py`, `/home/squaredphoenix/Documents/Code/New_32_27_Monitors/Pokemon_json_make/models.py`

  - [x] 8.1 Implement _import_from_text(raw: str): call parse_import(), handle empty result error, handle names-skipped warning, ask replace/append if dataset non-empty, rebuild pokemon_list with correct dex numbering, call _refresh_list(), select index 0
    **Description:** Implement _import_from_text() to call parse_import() on the raw string, show an error dialog if no valid names result, show a warning listing skipped line numbers if any were skipped, prompt the user to replace or append when the current dataset is non-empty, rebuild pokemon_list assigning sequential dex numbers, call _refresh_list(), and auto-select index 0.
    **Files:** `/home/squaredphoenix/Documents/Code/New_32_27_Monitors/Pokemon_json_make/ui_main.py`, `/home/squaredphoenix/Documents/Code/New_32_27_Monitors/Pokemon_json_make/models.py`

  - [x] 8.2 Implement _import_from_file(): open file-open dialog filtered to .txt, read file with pathlib.Path.read_text(), handle file read error, delegate to _import_from_text()
    **Description:** Implement _import_from_file() to open a QFileDialog filtered to .txt files, read the selected file using pathlib.Path.read_text(), show an error dialog on read failure, and delegate the content string to _import_from_text().
    **Files:** `/home/squaredphoenix/Documents/Code/New_32_27_Monitors/Pokemon_json_make/ui_main.py`

  - [x] 8.3 Connect Import from Paste action: open ImportDialog, on accept call _import_from_text(dialog.get_text())
    **Description:** Connect the "Import from Paste" menu action to open an ImportDialog instance; if the user accepts the dialog, call _import_from_text() with the text returned by dialog.get_text().
    **Files:** `/home/squaredphoenix/Documents/Code/New_32_27_Monitors/Pokemon_json_make/ui_main.py`, `/home/squaredphoenix/Documents/Code/New_32_27_Monitors/Pokemon_json_make/ui_import.py`

  - [x] 8.4 Connect Import from File action: call _import_from_file()
    **Description:** Connect the "Import from File" menu action's triggered signal to _import_from_file().
    **Files:** `/home/squaredphoenix/Documents/Code/New_32_27_Monitors/Pokemon_json_make/ui_main.py`

- [x] 9. Save and Open Project
  **Description:** Implement save project, save project as, and open project in MainWindow.
  **Depends on:** 5, 8
  **Files:** `/home/squaredphoenix/Documents/Code/New_32_27_Monitors/Pokemon_json_make/ui_main.py`, `/home/squaredphoenix/Documents/Code/New_32_27_Monitors/Pokemon_json_make/models.py`

  - [x] 9.1 Implement _write_project(path: str) — serialize pokemon_list to .pkjson format and write with json.dumps(indent=2, ensure_ascii=False)
    **Description:** Implement _write_project() to serialize the full pokemon_list using pokemon_to_project_dict() and write the resulting structure to the given path using json.dumps with indent=2 and ensure_ascii=False.
    **Files:** `/home/squaredphoenix/Documents/Code/New_32_27_Monitors/Pokemon_json_make/ui_main.py`, `/home/squaredphoenix/Documents/Code/New_32_27_Monitors/Pokemon_json_make/models.py`

  - [x] 9.2 Implement _read_project(path: str) -> list[Pokemon] — read and parse .pkjson, validate top-level "pokemon" key, reconstruct Pokemon dataclasses; raise ValueError on invalid file
    **Description:** Implement _read_project() to read and JSON-parse the file at path, validate that the top-level object contains a "pokemon" key, reconstruct Pokemon dataclasses via project_dict_to_pokemon() for each entry, and raise ValueError with a descriptive message if the file is invalid or malformed.
    **Files:** `/home/squaredphoenix/Documents/Code/New_32_27_Monitors/Pokemon_json_make/ui_main.py`, `/home/squaredphoenix/Documents/Code/New_32_27_Monitors/Pokemon_json_make/models.py`

  - [x] 9.3 Implement _save_project(): if no project_path open dialog filtered to .pkjson; write project; update project_path, dirty=False, reset autosave timer, update window title; handle write error
    **Description:** Implement _save_project() to use project_path if set or otherwise open a QFileDialog filtered to .pkjson to obtain one; call _write_project(); on success update project_path, set dirty=False, restart the autosave timer, and update the window title; show an error dialog on write failure.
    **Files:** `/home/squaredphoenix/Documents/Code/New_32_27_Monitors/Pokemon_json_make/ui_main.py`

  - [x] 9.4 Implement _save_project_as(): always open dialog, otherwise same as _save_project()
    **Description:** Implement _save_project_as() identically to _save_project() except that it always opens the file-save dialog regardless of whether project_path is already set.
    **Files:** `/home/squaredphoenix/Documents/Code/New_32_27_Monitors/Pokemon_json_make/ui_main.py`

  - [x] 9.5 Implement _open_project(): check dirty → prompt Save/Discard/Cancel if needed; open file-open dialog filtered to .pkjson; call _read_project(); replace pokemon_list; _refresh_list(); select index 0; handle invalid file error
    **Description:** Implement _open_project() to call _check_unsaved_changes() and abort if the user cancels; open a QFileDialog filtered to .pkjson; call _read_project() and replace pokemon_list with the result; call _refresh_list() and auto-select index 0; show an error dialog if _read_project() raises ValueError.
    **Files:** `/home/squaredphoenix/Documents/Code/New_32_27_Monitors/Pokemon_json_make/ui_main.py`, `/home/squaredphoenix/Documents/Code/New_32_27_Monitors/Pokemon_json_make/models.py`

  - [x] 9.6 Implement _check_unsaved_changes() -> bool — show QMessageBox with Save/Discard/Cancel; return True to proceed, False to cancel
    **Description:** Implement _check_unsaved_changes() to return True immediately if dirty is False; otherwise show a QMessageBox with Save, Discard, and Cancel buttons; call _save_project() and return True on Save, return True on Discard, and return False on Cancel.
    **Files:** `/home/squaredphoenix/Documents/Code/New_32_27_Monitors/Pokemon_json_make/ui_main.py`

  - [x] 9.7 Persist last_project_dir in QSettings after each successful save/open; pre-populate dialogs with it
    **Description:** After every successful save or open operation, extract the directory from the file path and store it in QSettings under last_project_dir. Use this stored value as the starting directory when pre-populating all project file dialogs.
    **Files:** `/home/squaredphoenix/Documents/Code/New_32_27_Monitors/Pokemon_json_make/ui_main.py`

- [x] 10. Export JSON
  **Description:** Implement Export JSON in MainWindow.
  **Depends on:** 9
  **Files:** `/home/squaredphoenix/Documents/Code/New_32_27_Monitors/Pokemon_json_make/ui_main.py`, `/home/squaredphoenix/Documents/Code/New_32_27_Monitors/Pokemon_json_make/models.py`

  - [x] 10.1 Implement _export_json(): open file-save dialog (filter *.json, default extension .json, start in last_export_dir); on cancel abort silently; serialize with serialize_pokemon(); write file; handle write error with error dialog showing path
    **Description:** Implement _export_json() to open a QFileDialog filtered to *.json starting in last_export_dir; silently abort on cancel; serialize all Pokemon in pokemon_list using serialize_pokemon(); write the JSON file with indent=2 and ensure_ascii=False; show an error dialog including the target path if the write fails.
    **Files:** `/home/squaredphoenix/Documents/Code/New_32_27_Monitors/Pokemon_json_make/ui_main.py`, `/home/squaredphoenix/Documents/Code/New_32_27_Monitors/Pokemon_json_make/models.py`

  - [x] 10.2 Persist last_export_dir in QSettings after each successful export
    **Description:** After a successful export, extract the directory from the exported file path and save it to QSettings under last_export_dir so subsequent export dialogs open in the same location.
    **Files:** `/home/squaredphoenix/Documents/Code/New_32_27_Monitors/Pokemon_json_make/ui_main.py`

- [x] 11. Auto-save
  **Description:** Implement the 60-second auto-save timer.
  **Depends on:** 9
  **Files:** `/home/squaredphoenix/Documents/Code/New_32_27_Monitors/Pokemon_json_make/ui_main.py`

  - [x] 11.1 Create QTimer(interval=60000) in MainWindow.__init__, connect to _autosave(), start timer
    **Description:** In MainWindow.__init__, create a QTimer with a 60000 ms interval, connect its timeout signal to _autosave(), and start the timer.
    **Files:** `/home/squaredphoenix/Documents/Code/New_32_27_Monitors/Pokemon_json_make/ui_main.py`

  - [x] 11.2 Implement _autosave(): skip if no project_path or not dirty; call _write_project(); on success: dirty=False, restart timer; on error: statusBar().showMessage(msg, 5000)
    **Description:** Implement _autosave() to do nothing if project_path is None or dirty is False; otherwise call _write_project(project_path); on success set dirty=False and restart the timer; on any exception display the error message in the status bar for 5 seconds.
    **Files:** `/home/squaredphoenix/Documents/Code/New_32_27_Monitors/Pokemon_json_make/ui_main.py`

  - [x] 11.3 Reset (restart) timer in _save_project() and _save_project_as() after successful writes
    **Description:** After a successful write in both _save_project() and _save_project_as(), call timer.start() to restart the 60-second countdown, preventing an autosave from occurring immediately after a manual save.
    **Files:** `/home/squaredphoenix/Documents/Code/New_32_27_Monitors/Pokemon_json_make/ui_main.py`

- [x] 12. Search
  **Description:** Implement the search/filter in MainWindow.
  **Depends on:** 4, 5
  **Files:** `/home/squaredphoenix/Documents/Code/New_32_27_Monitors/Pokemon_json_make/ui_main.py`

  - [x] 12.1 Connect search_input.textChanged to _on_search_changed(text)
    **Description:** Connect the search QLineEdit's textChanged signal to _on_search_changed() in MainWindow.__init__ so that the list filters live as the user types.
    **Files:** `/home/squaredphoenix/Documents/Code/New_32_27_Monitors/Pokemon_json_make/ui_main.py`

  - [x] 12.2 Implement _on_search_changed(text): compute filtered_indices, call _refresh_list(); handle no-results "No results found" non-selectable item
    **Description:** Implement _on_search_changed() to filter pokemon_list case-insensitively by name against the search text, update filtered_indices with matching original indices, and call _refresh_list() (which will insert the non-selectable "No results found" item when filtered_indices is empty).
    **Files:** `/home/squaredphoenix/Documents/Code/New_32_27_Monitors/Pokemon_json_make/ui_main.py`

  - [x] 12.3 Enforce maxLength=100 on the search QLineEdit
    **Description:** Set the maxLength property of the search QLineEdit to 100 to prevent excessively long search queries.
    **Files:** `/home/squaredphoenix/Documents/Code/New_32_27_Monitors/Pokemon_json_make/ui_main.py`

- [x] 13. Dirty tracking and window title
  **Description:** Track unsaved changes and reflect them in the window title.
  **Depends on:** 9, 11
  **Files:** `/home/squaredphoenix/Documents/Code/New_32_27_Monitors/Pokemon_json_make/ui_main.py`

  - [x] 13.1 Connect DetailPanel.changed to _on_detail_changed(): set dirty=True, update window title with "*" prefix
    **Description:** Connect DetailPanel.changed to _on_detail_changed() in MainWindow; implement _on_detail_changed() to set dirty=True and update the window title to prepend an asterisk (e.g. "* Pokémon JSON Builder") to indicate unsaved changes.
    **Files:** `/home/squaredphoenix/Documents/Code/New_32_27_Monitors/Pokemon_json_make/ui_main.py`, `/home/squaredphoenix/Documents/Code/New_32_27_Monitors/Pokemon_json_make/ui_detail.py`

  - [x] 13.2 Clear dirty flag and update window title after successful save or open
    **Description:** After every successful save or open operation, set dirty=False and update the window title to remove the asterisk prefix, restoring it to the clean title (project filename or APP_NAME).
    **Files:** `/home/squaredphoenix/Documents/Code/New_32_27_Monitors/Pokemon_json_make/ui_main.py`

- [x] 14. Wire DetailPanel into MainWindow and finalize main.py
  **Description:** Connect DetailPanel into the right panel, finalize main.py entry point, and do end-to-end wiring.
  **Depends on:** 6, 7, 8, 9, 10, 11, 12, 13
  **Files:** `/home/squaredphoenix/Documents/Code/New_32_27_Monitors/Pokemon_json_make/ui_main.py`, `/home/squaredphoenix/Documents/Code/New_32_27_Monitors/Pokemon_json_make/ui_detail.py`, `/home/squaredphoenix/Documents/Code/New_32_27_Monitors/Pokemon_json_make/main.py`

  - [x] 14.1 Instantiate DetailPanel in MainWindow, insert into QScrollArea in right panel
    **Description:** In MainWindow.__init__, instantiate DetailPanel and set it as the widget of the right-panel QScrollArea so the detail view is properly embedded and scrollable.
    **Files:** `/home/squaredphoenix/Documents/Code/New_32_27_Monitors/Pokemon_json_make/ui_main.py`, `/home/squaredphoenix/Documents/Code/New_32_27_Monitors/Pokemon_json_make/ui_detail.py`

  - [x] 14.2 Connect DetailPanel.changed to _on_detail_changed()
    **Description:** Connect the DetailPanel instance's changed signal to _on_detail_changed() in MainWindow to ensure all edits in the detail view trigger dirty tracking and window title updates.
    **Files:** `/home/squaredphoenix/Documents/Code/New_32_27_Monitors/Pokemon_json_make/ui_main.py`, `/home/squaredphoenix/Documents/Code/New_32_27_Monitors/Pokemon_json_make/ui_detail.py`

  - [x] 14.3 Finalize main.py: create QApplication, set app name, instantiate MainWindow, call show(), run exec()
    **Description:** Complete main.py to create a QApplication with sys.argv, set the application name to APP_NAME and organization name to ORG_NAME, instantiate MainWindow, call window.show(), and run sys.exit(app.exec()).
    **Files:** `/home/squaredphoenix/Documents/Code/New_32_27_Monitors/Pokemon_json_make/main.py`, `/home/squaredphoenix/Documents/Code/New_32_27_Monitors/Pokemon_json_make/constants.py`

  - [x] 14.4 Set initial window title to APP_NAME; handle close event to check unsaved changes before quitting
    **Description:** Set the MainWindow title to APP_NAME on initialization. Override closeEvent() to call _check_unsaved_changes() and only call event.accept() to allow the close if the user does not cancel, otherwise call event.ignore() to abort the quit.
    **Files:** `/home/squaredphoenix/Documents/Code/New_32_27_Monitors/Pokemon_json_make/ui_main.py`, `/home/squaredphoenix/Documents/Code/New_32_27_Monitors/Pokemon_json_make/constants.py`

## Notes

- Install dependency: `pip install PySide6`
- Run the application with: `python main.py`
- No database, no extra frameworks — stdlib + PySide6 only.
- The `.pkjson` project file format uses integer `dex_number` and a full `forms` dict for round-trip editing. The export `.json` format uses string `dex_number` and a `Forms` array per the spec.
- `QSettings` (org: `PokeJSONBuilder`) persists `last_project_dir`, `last_export_dir`, and `window/geometry` across sessions.
- Empty and whitespace-only location strings are always excluded when writing to the in-memory record (enforced in `GameRow.write_to()`).
- The auto-save timer restarts after every successful save (manual or automatic) to avoid back-to-back rapid saves.
