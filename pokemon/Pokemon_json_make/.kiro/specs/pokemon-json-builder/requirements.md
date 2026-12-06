# Requirements Document

## Introduction

The Pokémon JSON Builder is a simple desktop application built with Python 3 and PySide6 (Qt) that runs natively on Linux. It allows a user to rapidly build a structured Pokémon JSON file by importing a list of Pokémon names, editing per-Pokémon data (forms and per-game availability with locations), and exporting the result to a formatted JSON file. The application also supports save/open project files and auto-save to avoid data loss.

## Glossary

- **Application**: The Pokémon JSON Builder desktop program.
- **Pokémon**: An entry in the dataset, identified by a dex number and name.
- **Dex_Number**: A sequential integer (starting at 1) assigned to each Pokémon in the order they were imported.
- **Name**: The display name of a Pokémon as entered by the user.
- **Captured**: A boolean flag (default `false`) indicating whether the Pokémon has been caught.
- **Forms**: Optional alternate forms a Pokémon may have (Mega, Gigantamax, Regional).
- **Regional_Form**: A named variant of a Pokémon tied to a specific region (Alolan, Galarian, Hisuian, Paldean, or Custom).
- **Games**: The set of supported games in which a Pokémon may be obtainable.
- **Game_Entry**: A record for a specific game containing an obtainable flag and a list of locations.
- **Location**: A string describing where a Pokémon can be found in a specific game.
- **Project_File**: An internal save file (JSON format) storing all application state for later editing.
- **Export_File**: The final output JSON file intended for external use.
- **Import_Source**: Either a pasted text block or a plain text file containing one Pokémon name per line.
- **Search_Query**: A string typed by the user to filter the Pokémon list by name.
- **Unsaved_Changes**: Any modification to the dataset made since the last successful save or open operation that has not yet been written to the project file.
- **Valid_Project_File**: A `.pkjson` file that is parseable as JSON and contains a top-level `pokemon` array key.

## Requirements

### Requirement 1: Import Pokémon Names

**User Story:** As a user, I want to import a list of Pokémon names from pasted text or a file, so that I can quickly populate the dataset without manually creating each entry.

#### Acceptance Criteria

1. THE Application SHALL provide a UI action to open an import dialog where the user can paste a list of Pokémon names, one name per line.
2. THE Application SHALL provide a UI action to open a file chooser that accepts plain text files (`.txt`) containing one Pokémon name per line.
3. WHEN an Import_Source is provided, THE Application SHALL parse each non-empty line as a distinct Pokémon name, trimming leading and trailing whitespace.
4. WHEN an Import_Source is provided and the import mode is replace, THE Application SHALL assign sequential Dex_Number values starting at 1; WHEN the import mode is append, THE Application SHALL continue numbering from (last existing Dex_Number + 1).
5. WHEN an Import_Source is provided, THE Application SHALL set `captured` to `false` for every newly created Pokémon.
6. IF an Import_Source contains no valid (non-empty) lines, THEN THE Application SHALL display an error message and not modify the existing dataset.
7. WHEN importing into a non-empty dataset, THE Application SHALL ask the user whether to replace the existing dataset or append to it before proceeding; IF the user cancels or dismisses the dialog, THE Application SHALL not modify the existing dataset.
8. IF a file read error occurs during file import, THEN THE Application SHALL display an error message describing the failure and not modify the existing dataset.
9. IF any parsed Pokémon name exceeds 50 characters after trimming, THEN THE Application SHALL skip that entry and display a warning listing the affected line numbers.

### Requirement 2: Display and Navigate Pokémon

**User Story:** As a user, I want to see one Pokémon at a time with its name and dex number, and navigate between entries, so that I can focus on editing a single entry without distraction.

#### Acceptance Criteria

1. THE Application SHALL display a list panel on the left side showing all Pokémon names in dex-number order.
2. WHEN a Pokémon is selected in the list panel, THE Application SHALL display that Pokémon's detail view in the main panel.
3. WHILE a Pokémon is selected, THE Application SHALL display that Pokémon's Dex_Number and Name at the top of the detail view.
4. THE Application SHALL provide a "Previous" button; WHEN the user activates it, THE Application SHALL select the Pokémon with the immediately lower Dex_Number, update the detail view, and highlight that entry in the list panel.
5. THE Application SHALL provide a "Next" button; WHEN the user activates it, THE Application SHALL select the Pokémon with the immediately higher Dex_Number, update the detail view, and highlight that entry in the list panel.
6. WHILE the first Pokémon is selected, THE Application SHALL disable the "Previous" button.
7. WHILE the last Pokémon is selected, THE Application SHALL disable the "Next" button.
8. WHILE a Pokémon is selected, THE Application SHALL display a progress indicator in the format "[current position] / [total count]" (e.g., "3 / 151").
9. WHEN the Application loads with a non-empty dataset, THE Application SHALL automatically select the first Pokémon in dex-number order and display its detail view.
10. WHILE the dataset is empty, THE Application SHALL display an empty detail view with all edit controls disabled, and disable both the "Previous" and "Next" buttons.

### Requirement 3: Edit Pokémon Forms

**User Story:** As a user, I want to mark which alternate forms a Pokémon has, so that the exported data reflects form availability accurately.

#### Acceptance Criteria

1. WHILE a Pokémon is selected, THE Application SHALL display a "Has Mega?" checkbox in the detail view.
2. WHILE a Pokémon is selected, THE Application SHALL display a "Has Gigantamax?" checkbox in the detail view.
3. WHILE a Pokémon is selected, THE Application SHALL display a "Has Regional Form?" checkbox in the detail view.
4. WHEN a Pokémon is loaded into the detail view, THE Application SHALL set the state of each form checkbox to reflect that Pokémon's stored form values.
5. WHEN "Has Regional Form?" is checked, THE Application SHALL display a selector allowing the user to choose one of: Alolan, Galarian, Hisuian, Paldean, or Custom.
6. WHEN "Has Regional Form?" is checked and "Custom" is selected in the selector, THE Application SHALL display a free-text input field for the custom region name, accepting a maximum of 50 characters.
7. WHEN "Has Regional Form?" is unchecked, THE Application SHALL hide the regional form selector and free-text input (if visible) and clear any previously selected regional form value.
8. WHEN a form checkbox is changed, THE Application SHALL update the in-memory Pokémon record before the next UI render cycle.

### Requirement 4: Edit Game Availability and Locations

**User Story:** As a user, I want to specify for each supported game whether a Pokémon is obtainable, and if so where, so that I can track game-specific availability.

#### Acceptance Criteria

1. THE Application SHALL display an entry for each of the following games in the detail view, in this order: Let's Go Pikachu, Let's Go Eevee, Sword, Shield, Sword - Isle of Armor, Shield - Isle of Armor, Sword - Crown Tundra, Shield - Crown Tundra, Brilliant Diamond, Shining Pearl, Scarlet, Violet, Scarlet - Teal Mask, Violet - Teal Mask, Scarlet - Indigo Disk, Violet - Indigo Disk, Legends: Arceus, Legends: Z-A, Legends: Z-A - Mega Dimension.
2. THE Application SHALL display an "Obtainable?" checkbox for each game; each checkbox SHALL default to unchecked (false) when a new Pokémon is created.
3. WHEN "Obtainable?" is checked for a game, THE Application SHALL display an input area allowing the user to enter one or more location strings for that game; the input area SHALL accept at most 20 location strings, each no longer than 100 characters.
4. WHEN the user activates the "Add Location" button for a game, THE Application SHALL append a new empty text field to the locations list for that game.
5. WHEN the user activates the "Remove" control next to a location entry, THE Application SHALL remove that entry from the locations list for that game.
6. WHEN "Obtainable?" is unchecked for a game, THE Application SHALL hide the locations input area and clear all location entries for that game.
7. WHEN a game availability or location value is changed, THE Application SHALL update the in-memory Pokémon record within 100 milliseconds of the change event.
8. WHEN saving a game's locations to the in-memory record, THE Application SHALL exclude any location text field whose value is empty or contains only whitespace.

### Requirement 5: Export to JSON

**User Story:** As a user, I want to export the complete dataset to a formatted JSON file, so that I can use the data in other applications.

#### Acceptance Criteria

1. THE Application SHALL provide an "Export JSON" action.
2. WHEN the export action is triggered, THE Application SHALL open a file-save dialog allowing the user to choose the output file path and name, with `.json` as the default file extension.
3. IF the user cancels the file-save dialog, THEN THE Application SHALL abort the export without writing any file and without displaying an error.
4. WHEN the export file path is confirmed, THE Application SHALL write the dataset as a JSON array to the selected file with 2-space indentation.
5. THE Application SHALL serialize each Pokémon as a JSON object with the keys `dex_number` (string), `name` (string), `captured` (boolean), `Forms` (array), and `Games` (object), in that key order.
6. WHEN a Pokémon has no checked forms, THE Application SHALL serialize `Forms` as an empty array `[]`.
7. WHEN a Pokémon has no obtainable games, THE Application SHALL serialize `Games` as an empty object `{}`.
8. WHEN a game is marked obtainable and has location entries, THE Application SHALL include it as a key in `Games` with its non-empty locations array as the value; WHEN a game is marked obtainable but has no locations entered, THE Application SHALL include it as a key in `Games` with an empty array `[]` as the value.
9. IF a file write error occurs, THEN THE Application SHALL display an error message that includes the file path and a description of the failure.
10. THE Application SHALL remember the last folder used for export and pre-populate the file-save dialog with that folder on subsequent exports.

### Requirement 6: Save and Open Project

**User Story:** As a user, I want to save my work to a project file and reopen it later, so that I can continue editing across sessions without losing data.

#### Acceptance Criteria

1. THE Application SHALL provide a "Save Project" action.
2. IF no project file path is currently set, THEN WHEN "Save Project" is triggered, THE Application SHALL open a file-save dialog filtered to `.pkjson` files to let the user choose a project file path.
3. IF a project file path is already set, THEN WHEN "Save Project" is triggered, THE Application SHALL save directly to that path without opening a dialog.
4. THE Application SHALL provide a "Save Project As" action that always opens a file-save dialog filtered to `.pkjson` files, regardless of whether a path is already set.
5. IF a write error occurs during "Save Project" or "Save Project As", THEN THE Application SHALL display an error message including the file path and failure description, and leave the project file path unchanged.
6. THE Application SHALL provide an "Open Project" action.
7. WHEN "Open Project" is triggered, THE Application SHALL open a file-open dialog filtered to `.pkjson` files.
8. IF the current dataset has Unsaved_Changes when "Open Project" is triggered, THEN THE Application SHALL prompt the user with the options: Save, Discard, or Cancel.
9. IF the user chooses "Save" in the unsaved-changes prompt, THEN THE Application SHALL save the current project before proceeding to open the new file.
10. IF the user chooses "Discard" in the unsaved-changes prompt, THEN THE Application SHALL discard unsaved changes and proceed to open the new file.
11. IF the user chooses "Cancel" in the unsaved-changes prompt, THEN THE Application SHALL close the prompt and leave the current dataset and project file path unchanged.
12. WHEN a Valid_Project_File is opened, THE Application SHALL replace the current dataset with the data from the file, reset the list panel to show the loaded dataset in dex-number order, and automatically select and display the first Pokémon.
13. IF an opened file is not a Valid_Project_File, THEN THE Application SHALL display an error message and leave the current dataset unchanged.
14. THE Application SHALL remember the last folder used for project save/open across sessions and pre-populate dialogs with that folder on subsequent operations.

### Requirement 7: Auto-Save

**User Story:** As a user, I want the application to automatically save my work periodically, so that I don't lose data if the application closes unexpectedly.

#### Acceptance Criteria

1. WHILE a project file path is set, THE Application SHALL automatically save the project to that path every 60 seconds; the 60-second timer SHALL reset after any successful save, whether triggered automatically or manually.
2. WHILE no project file path is set, THE Application SHALL skip auto-save silently.
3. IF an auto-save write error occurs, THEN THE Application SHALL display a non-blocking warning notification without interrupting the user's workflow; the notification SHALL auto-dismiss after 5 seconds or be dismissible manually by the user.

### Requirement 8: Search Pokémon

**User Story:** As a user, I want to search for a Pokémon by name in the list panel, so that I can quickly locate and edit a specific entry in a large dataset.

#### Acceptance Criteria

1. THE Application SHALL display a search input field above the Pokémon list panel.
2. WHEN the user types a Search_Query, THE Application SHALL filter the list panel to show only Pokémon whose names contain the Search_Query (case-insensitive); the search input SHALL accept at most 100 characters and SHALL NOT allow entry of additional characters beyond that limit.
3. WHEN the Search_Query contains no characters (is empty), THE Application SHALL restore the full list in dex-number order.
4. WHEN a Pokémon is selected from filtered search results, THE Application SHALL display that Pokémon's Dex_Number, Name, form checkbox states, and game availability data in the detail view.
5. IF the Search_Query matches no Pokémon names, THEN THE Application SHALL display a "No results found" message in the list panel and leave the detail view unchanged.
