from __future__ import annotations

import json
import pathlib

from PySide6.QtCore import Qt, QTimer
from PySide6.QtGui import QAction, QKeySequence
from PySide6.QtWidgets import (
    QDialog,
    QFileDialog,
    QHBoxLayout,
    QLabel,
    QLineEdit,
    QListWidget,
    QListWidgetItem,
    QMainWindow,
    QMessageBox,
    QPushButton,
    QScrollArea,
    QSplitter,
    QVBoxLayout,
    QWidget,
)
from PySide6.QtCore import QSettings

from constants import APP_NAME, ORG_NAME
from models import Pokemon, parse_import, pokemon_to_project_dict, project_dict_to_pokemon, serialize_pokemon
from ui_detail import DetailPanel
from ui_import import ImportDialog


class MainWindow(QMainWindow):
    def __init__(self, parent=None):
        super().__init__(parent)

        # ── 4.3 State ─────────────────────────────────────────────────────────
        self.pokemon_list: list[Pokemon] = []
        self.filtered_indices: list[int] = []
        self.current_index: int = -1
        self.project_path: str | None = None
        self.dirty: bool = False

        settings = QSettings(ORG_NAME, APP_NAME)
        self.last_project_dir: str = settings.value("last_project_dir", "")
        self.last_export_dir: str = settings.value("last_export_dir", "")

        # ── Window basics ──────────────────────────────────────────────────────
        self.setWindowTitle(APP_NAME)

        # Restore persisted window geometry if available
        if settings.contains("window/geometry"):
            self.restoreGeometry(settings.value("window/geometry"))

        # ── 4.1 Central widget / splitter layout ──────────────────────────────
        central = QWidget()
        self.setCentralWidget(central)

        root_layout = QVBoxLayout(central)
        root_layout.setContentsMargins(0, 0, 0, 0)

        splitter = QSplitter(Qt.Horizontal)
        root_layout.addWidget(splitter)

        # Left panel ────────────────────────────────────────────────────────────
        left_panel = QWidget()
        left_panel.setMinimumWidth(220)
        left_layout = QVBoxLayout(left_panel)
        left_layout.setContentsMargins(4, 4, 4, 4)

        self.search_input = QLineEdit()
        self.search_input.setMaxLength(100)
        self.search_input.setPlaceholderText("Search…")
        left_layout.addWidget(self.search_input)

        self.list_widget = QListWidget()
        left_layout.addWidget(self.list_widget)

        splitter.addWidget(left_panel)

        # Right panel ───────────────────────────────────────────────────────────
        right_panel = QWidget()
        right_layout = QVBoxLayout(right_panel)
        right_layout.setContentsMargins(4, 4, 4, 4)

        # Scroll area with DetailPanel
        self.scroll_area = QScrollArea()
        self.scroll_area.setWidgetResizable(True)
        self.detail_panel = DetailPanel()
        self.scroll_area.setWidget(self.detail_panel)
        right_layout.addWidget(self.scroll_area, stretch=1)

        # Navigation bar
        nav_bar = QWidget()
        nav_layout = QHBoxLayout(nav_bar)
        nav_layout.setContentsMargins(0, 0, 0, 0)

        self.prev_btn = QPushButton("← Previous")
        nav_layout.addWidget(self.prev_btn)

        self.progress_label = QLabel("0 / 0")
        self.progress_label.setAlignment(Qt.AlignCenter)
        nav_layout.addWidget(self.progress_label, stretch=1)

        self.next_btn = QPushButton("Next →")
        nav_layout.addWidget(self.next_btn)

        right_layout.addWidget(nav_bar)

        splitter.addWidget(right_panel)

        # Give the right panel more initial space
        splitter.setSizes([220, 600])

        # ── 4.2 File menu ─────────────────────────────────────────────────────
        menu_bar = self.menuBar()
        file_menu = menu_bar.addMenu("&File")

        self.act_import_paste = QAction("Import from &Paste", self)
        self.act_import_paste.setShortcut(QKeySequence("Ctrl+I"))
        file_menu.addAction(self.act_import_paste)

        self.act_import_file = QAction("Import from &File", self)
        file_menu.addAction(self.act_import_file)

        file_menu.addSeparator()

        self.act_save = QAction("&Save Project", self)
        self.act_save.setShortcut(QKeySequence("Ctrl+S"))
        file_menu.addAction(self.act_save)

        self.act_save_as = QAction("Save Project &As…", self)
        self.act_save_as.setShortcut(QKeySequence("Ctrl+Shift+S"))
        file_menu.addAction(self.act_save_as)

        self.act_open = QAction("&Open Project…", self)
        self.act_open.setShortcut(QKeySequence("Ctrl+O"))
        file_menu.addAction(self.act_open)

        file_menu.addSeparator()

        self.act_export = QAction("&Export JSON", self)
        self.act_export.setShortcut(QKeySequence("Ctrl+E"))
        file_menu.addAction(self.act_export)

        # ── 11.1 Auto-save timer ──────────────────────────────────────────────
        self._autosave_timer = QTimer(self)
        self._autosave_timer.setInterval(60000)
        self._autosave_timer.timeout.connect(self._autosave)
        self._autosave_timer.start()

        # ── 4.4 Initial list refresh ──────────────────────────────────────────
        self._refresh_list()

        # ── 5.x Signal connections ────────────────────────────────────────────
        self.list_widget.currentRowChanged.connect(self._on_list_selection_changed)
        self.prev_btn.clicked.connect(self._on_prev)
        self.next_btn.clicked.connect(self._on_next)

        # ── 8.3 / 8.4 Import menu connections ─────────────────────────────────
        self.act_import_paste.triggered.connect(self._on_import_paste)
        self.act_import_file.triggered.connect(self._import_from_file)

        # ── 9.3 / 9.4 Save menu connections ───────────────────────────────────
        self.act_save.triggered.connect(self._save_project)
        self.act_save_as.triggered.connect(self._save_project_as)

        # ── 9.5 Open menu connection ───────────────────────────────────────────
        self.act_open.triggered.connect(self._open_project)

        # ── 10.1 Export JSON connection ────────────────────────────────────────
        self.act_export.triggered.connect(self._export_json)

        # ── 12.1 Search signal connection ──────────────────────────────────────
        self.search_input.textChanged.connect(self._on_search_changed)

        # ── 13.1 Detail panel change tracking ─────────────────────────────────
        self.detail_panel.changed.connect(self._on_detail_changed)

    # ── 4.4 _refresh_list ─────────────────────────────────────────────────────
    def _refresh_list(self) -> None:
        """Rebuild the QListWidget from self.filtered_indices."""
        self.list_widget.blockSignals(True)
        self.list_widget.clear()

        if not self.filtered_indices:
            placeholder = QListWidgetItem("No results found")
            placeholder.setFlags(Qt.ItemFlag(0))  # non-selectable, non-enabled
            self.list_widget.addItem(placeholder)
            self.list_widget.blockSignals(False)
            # 5.4 — empty dataset: disable nav, clear detail panel
            self.prev_btn.setEnabled(False)
            self.next_btn.setEnabled(False)
            self.progress_label.setText("0 / 0")
            self.detail_panel.load_pokemon(None)
            return

        for i in self.filtered_indices:
            item = QListWidgetItem(self.pokemon_list[i].name)
            item.setData(Qt.UserRole, i)
            self.list_widget.addItem(item)

        self.list_widget.blockSignals(False)

    # ── 5.5 Auto-select first item ─────────────────────────────────────────────
    def _select_first(self) -> None:
        """Select the first item in the list and load it. Called after import/open."""
        if not self.filtered_indices:
            return
        self.list_widget.blockSignals(True)
        self.list_widget.setCurrentRow(0)
        self.list_widget.blockSignals(False)
        self.current_index = self.filtered_indices[0]
        self._load_pokemon_at(self.current_index)

    # ── 8.1 _import_from_text ─────────────────────────────────────────────────
    def _import_from_text(self, raw: str) -> None:
        """Parse raw text into Pokémon entries and add them to the dataset.

        Steps:
        1. Call parse_import() to get valid names and skipped line numbers.
        2. Show error dialog if no valid names → return without modifying dataset.
        3. Show warning listing skipped line numbers if any were skipped.
        4. If dataset is non-empty, ask user: Replace / Append / Cancel.
        5. Build new Pokemon objects with correct sequential dex numbers.
        6. Rebuild filtered_indices, set dirty, call _refresh_list(), select index 0.
        """
        valid_names, skipped = parse_import(raw)

        # Req 1.6 — no valid lines: error, dataset unchanged
        if not valid_names:
            QMessageBox.critical(
                self,
                "Import Error",
                "No valid Pokémon names found. The import source contains no non-empty lines.",
            )
            return

        # Req 1.9 — skipped lines warning
        if skipped:
            line_list = ", ".join(str(n) for n in skipped)
            QMessageBox.warning(
                self,
                "Import Warning",
                f"The following line numbers were skipped because the name exceeded "
                f"50 characters:\n{line_list}",
            )

        # Req 1.7 — replace/append prompt when dataset is non-empty
        mode = "replace"
        if self.pokemon_list:
            msg_box = QMessageBox(self)
            msg_box.setWindowTitle("Import Mode")
            msg_box.setText(
                "The current dataset is not empty.\n"
                "Do you want to replace it or append to it?"
            )
            replace_btn = msg_box.addButton("Replace", QMessageBox.ButtonRole.DestructiveRole)
            append_btn = msg_box.addButton("Append", QMessageBox.ButtonRole.AcceptRole)
            msg_box.addButton(QMessageBox.StandardButton.Cancel)
            msg_box.exec()

            clicked = msg_box.clickedButton()
            if clicked is replace_btn:
                mode = "replace"
            elif clicked is append_btn:
                mode = "append"
            else:
                # User clicked Cancel or closed the dialog
                return

        # Req 1.4 — sequential dex numbering
        if mode == "replace":
            start_dex = 1
            new_pokemon = [
                Pokemon(dex_number=start_dex + i, name=name)
                for i, name in enumerate(valid_names)
            ]
            self.pokemon_list = new_pokemon
        else:  # append
            if self.pokemon_list:
                start_dex = self.pokemon_list[-1].dex_number + 1
            else:
                start_dex = 1
            new_pokemon = [
                Pokemon(dex_number=start_dex + i, name=name)
                for i, name in enumerate(valid_names)
            ]
            self.pokemon_list.extend(new_pokemon)

        # Rebuild filtered_indices to match current search query (or all if no search)
        query = self.search_input.text().strip().lower()
        if query:
            self.filtered_indices = [
                i for i, p in enumerate(self.pokemon_list)
                if query in p.name.lower()
            ]
        else:
            self.filtered_indices = list(range(len(self.pokemon_list)))

        self.dirty = True
        self._refresh_list()

        # Auto-select index 0 (Req 2.9 / design spec)
        if self.filtered_indices:
            self.list_widget.setCurrentRow(0)
            self.current_index = self.filtered_indices[0]
            self._load_pokemon_at(self.current_index)

    # ── 8.2 _import_from_file ─────────────────────────────────────────────────
    def _import_from_file(self) -> None:
        """Open a file-open dialog filtered to .txt files, read the selected file,
        and delegate its contents to _import_from_text().

        On file read error: show an error dialog; do NOT modify the dataset.
        """
        path, _ = QFileDialog.getOpenFileName(
            self,
            "Import Pokémon Names",
            self.last_project_dir,
            "Text files (*.txt)",
        )
        if not path:
            # User cancelled the dialog
            return

        try:
            raw = pathlib.Path(path).read_text(encoding="utf-8")
        except Exception as exc:
            QMessageBox.critical(
                self,
                "File Read Error",
                f"Could not read the file:\n{path}\n\n{exc}",
            )
            return

        self._import_from_text(raw)

    # ── 9.1 _write_project ────────────────────────────────────────────────────
    def _write_project(self, path: str) -> None:
        """Serialize pokemon_list to .pkjson format and write to path.

        Raises IOError/OSError on write failure (callers handle the error dialog).
        """
        project_data = {
            "version": 1,
            "pokemon": [pokemon_to_project_dict(p) for p in self.pokemon_list],
        }
        text = json.dumps(project_data, indent=2, ensure_ascii=False)
        pathlib.Path(path).write_text(text, encoding="utf-8")

    # ── 9.2 _read_project ─────────────────────────────────────────────────────
    def _read_project(self, path: str) -> list[Pokemon]:
        """Read and parse a .pkjson project file, returning a list of Pokemon.

        Raises ValueError with a descriptive message if the file cannot be read,
        is not valid JSON, is missing the top-level "pokemon" key, or contains
        malformed entries.
        """
        # Read and parse JSON
        try:
            text = pathlib.Path(path).read_text(encoding="utf-8")
        except Exception as exc:
            raise ValueError(f"Could not read project file:\n{path}\n\n{exc}") from exc

        try:
            data = json.loads(text)
        except json.JSONDecodeError as exc:
            raise ValueError(
                f"Project file is not valid JSON:\n{path}\n\n{exc}"
            ) from exc

        # Validate top-level structure
        if not isinstance(data, dict):
            raise ValueError(
                f"Project file has an unexpected format (expected a JSON object): {path}"
            )

        if "pokemon" not in data:
            raise ValueError(
                f"Project file is missing the required top-level \"pokemon\" key: {path}"
            )

        pokemon_entries = data["pokemon"]
        if not isinstance(pokemon_entries, list):
            raise ValueError(
                f"The \"pokemon\" value must be a JSON array, got "
                f"{type(pokemon_entries).__name__!r}: {path}"
            )

        # Reconstruct Pokemon dataclasses
        result: list[Pokemon] = []
        for i, entry in enumerate(pokemon_entries):
            try:
                result.append(project_dict_to_pokemon(entry))
            except (ValueError, KeyError, TypeError) as exc:
                raise ValueError(
                    f"Pokémon entry {i} in project file is malformed:\n{exc}"
                ) from exc

        return result

    # ── 9.3 _save_project / _save_project_as ─────────────────────────────────
    def _update_title(self) -> None:
        """Refresh the window title. Prefix with '*' when there are unsaved changes."""
        base = APP_NAME
        if self.project_path:
            base = pathlib.Path(self.project_path).name
        self.setWindowTitle(f"* {base}" if self.dirty else base)

    def _save_project(self) -> None:
        """9.3 — Save to project_path if set; otherwise prompt for a path first."""
        path = self.project_path

        if path is None:
            # No path yet — ask the user where to save
            path, _ = QFileDialog.getSaveFileName(
                self,
                "Save Project",
                self.last_project_dir,
                "Pokémon JSON Builder project (*.pkjson)",
            )
            if not path:
                # User cancelled the dialog
                return

        try:
            self._write_project(path)
        except Exception as exc:
            QMessageBox.critical(
                self,
                "Save Error",
                f"Could not save project to:\n{path}\n\n{exc}",
            )
            return

        # ── Post-save bookkeeping ──────────────────────────────────────────
        self.project_path = path
        self.dirty = False

        # Persist last_project_dir (Req 6 / task 9.7)
        self.last_project_dir = str(pathlib.Path(path).parent)
        settings = QSettings(ORG_NAME, APP_NAME)
        settings.setValue("last_project_dir", self.last_project_dir)

        # 11.3 — Restart autosave timer after a successful manual save
        self._autosave_timer.start()

        self._update_title()

    def _save_project_as(self) -> None:
        """9.4 — Always open a file-save dialog, then save (same as _save_project but unconditional)."""
        path, _ = QFileDialog.getSaveFileName(
            self,
            "Save Project As",
            self.last_project_dir,
            "Pokémon JSON Builder project (*.pkjson)",
        )
        if not path:
            # User cancelled the dialog
            return

        try:
            self._write_project(path)
        except Exception as exc:
            QMessageBox.critical(
                self,
                "Save Error",
                f"Could not save project to:\n{path}\n\n{exc}",
            )
            return

        # ── Post-save bookkeeping ──────────────────────────────────────────
        self.project_path = path
        self.dirty = False

        # Persist last_project_dir
        self.last_project_dir = str(pathlib.Path(path).parent)
        settings = QSettings(ORG_NAME, APP_NAME)
        settings.setValue("last_project_dir", self.last_project_dir)

        # 11.3 — Restart autosave timer after a successful manual save
        self._autosave_timer.start()

        self._update_title()

    # ── 11.2 _autosave ────────────────────────────────────────────────────────
    def _autosave(self) -> None:
        """Silently save to project_path if a path is set and there are unsaved changes."""
        if self.project_path is None or not self.dirty:
            return
        try:
            self._write_project(self.project_path)
        except Exception as e:
            self.statusBar().showMessage(str(e), 5000)
            return
        self.dirty = False
        self._update_title()
        self._autosave_timer.start()

    # ── 13.1 _on_detail_changed ───────────────────────────────────────────────
    def _on_detail_changed(self) -> None:
        """Mark the project dirty and reflect it in the window title."""
        self.dirty = True
        self._update_title()

    # ── Stub handlers for tasks 5-14 ──────────────────────────────────────────
    def _on_import_paste(self) -> None:
        """8.3 — Open ImportDialog; on accept pass the pasted text to _import_from_text()."""
        dialog = ImportDialog(self)
        if dialog.exec() == QDialog.DialogCode.Accepted:
            self._import_from_text(dialog.get_text())

    def _on_import_file(self) -> None:
        pass

    def _on_save(self) -> None:
        self._save_project()

    def _on_save_as(self) -> None:
        self._save_project_as()

    # ── 9.6 _check_unsaved_changes ────────────────────────────────────────────
    def _check_unsaved_changes(self) -> bool:
        """Return True if it is safe to proceed (discard or no unsaved changes).

        If dirty is False, return True immediately.
        If dirty, prompt the user: Save / Discard / Cancel.
        - Save    → call _save_project(); return True if dirty is now False
                    (save succeeded), False if dirty is still True (user cancelled
                    the save-file dialog or a write error occurred).
        - Discard → return True without saving.
        - Cancel  → return False (abort the pending operation).
        """
        if not self.dirty:
            return True

        msg_box = QMessageBox(self)
        msg_box.setWindowTitle("Unsaved Changes")
        msg_box.setText("You have unsaved changes. What would you like to do?")
        msg_box.setIcon(QMessageBox.Icon.Warning)

        save_btn = msg_box.addButton("Save", QMessageBox.ButtonRole.AcceptRole)
        discard_btn = msg_box.addButton("Discard", QMessageBox.ButtonRole.DestructiveRole)
        msg_box.addButton(QMessageBox.StandardButton.Cancel)

        msg_box.exec()

        clicked = msg_box.clickedButton()
        if clicked is save_btn:
            self._save_project()
            # If _save_project() succeeded, dirty is now False; if the user
            # cancelled the save dialog (or a write error occurred), dirty
            # remains True — in that case we should not proceed.
            return not self.dirty
        elif clicked is discard_btn:
            return True
        else:
            # Cancel button or dialog closed
            return False

    # ── 14.4 closeEvent ───────────────────────────────────────────────────────
    def closeEvent(self, event) -> None:
        """Check for unsaved changes before allowing the window to close."""
        if self._check_unsaved_changes():
            # Persist window geometry before closing
            settings = QSettings(ORG_NAME, APP_NAME)
            settings.setValue("window/geometry", self.saveGeometry())
            event.accept()
        else:
            event.ignore()

    # ── 9.5 _open_project ─────────────────────────────────────────────────────
    def _open_project(self) -> None:
        """Open a .pkjson project file, replacing the current dataset.

        Steps:
        1. Call _check_unsaved_changes(); abort if it returns False (user cancelled).
        2. Open a QFileDialog filtered to .pkjson files, starting in last_project_dir.
        3. Call _read_project(path) to parse the file.
           - On ValueError: show an error dialog and leave dataset unchanged.
        4. Replace pokemon_list and reset filtered_indices.
        5. Call _refresh_list() and auto-select index 0 via _load_pokemon_at(0).
        6. Post-load bookkeeping: set project_path, dirty=False, update title,
           persist last_project_dir in QSettings.
        """
        # Step 1 — check for unsaved changes; bail out if the user cancels
        if not self._check_unsaved_changes():
            return

        # Step 2 — file-open dialog filtered to .pkjson
        path, _ = QFileDialog.getOpenFileName(
            self,
            "Open Project",
            self.last_project_dir,
            "Pokémon JSON Builder project (*.pkjson)",
        )
        if not path:
            # User cancelled the dialog
            return

        # Step 3 — parse the project file
        try:
            new_pokemon = self._read_project(path)
        except ValueError as exc:
            QMessageBox.critical(
                self,
                "Open Error",
                f"Could not open project file:\n{path}\n\n{exc}",
            )
            return  # dataset unchanged

        # Step 4 — replace the dataset
        self.pokemon_list = new_pokemon
        self.filtered_indices = list(range(len(self.pokemon_list)))

        # Step 5 — refresh the list and auto-select index 0
        self._refresh_list()
        if self.pokemon_list:
            self.list_widget.setCurrentRow(0)
            self.current_index = self.filtered_indices[0]
            self._load_pokemon_at(self.current_index)
        else:
            self.current_index = -1

        # Step 6 — post-load bookkeeping
        self.project_path = path
        self.dirty = False

        self.last_project_dir = str(pathlib.Path(path).parent)
        settings = QSettings(ORG_NAME, APP_NAME)
        settings.setValue("last_project_dir", self.last_project_dir)

        self._update_title()

    def _on_open(self) -> None:
        self._open_project()

    def _export_json(self) -> None:
        """10.1 / 10.2 — Export the full dataset to a JSON file.

        Steps:
        1. Open a QFileDialog.getSaveFileName filtered to *.json, starting in
           last_export_dir.  Default suffix is .json.
        2. If the user cancels (empty path), return silently — no file written.
        3. Serialize every Pokémon via serialize_pokemon() and build a JSON array.
        4. Write the file with indent=2 and ensure_ascii=False.
        5. On any write error: show a QMessageBox.critical including the path.
        6. On success: update last_export_dir and persist it to QSettings.
        """
        path, _ = QFileDialog.getSaveFileName(
            self,
            "Export JSON",
            self.last_export_dir,
            "JSON Files (*.json)",
        )
        if not path:
            # User cancelled — abort silently
            return

        # Ensure the file ends with .json (Qt may or may not append it)
        if not path.lower().endswith(".json"):
            path += ".json"

        data = [serialize_pokemon(p) for p in self.pokemon_list]
        text = json.dumps(data, indent=2, ensure_ascii=False)

        try:
            pathlib.Path(path).write_text(text, encoding="utf-8")
        except Exception as exc:
            QMessageBox.critical(
                self,
                "Export Error",
                f"Could not write export file:\n{path}\n\n{exc}",
            )
            return

        # 10.2 — persist last_export_dir after a successful export
        self.last_export_dir = str(pathlib.Path(path).parent)
        settings = QSettings(ORG_NAME, APP_NAME)
        settings.setValue("last_export_dir", self.last_export_dir)

    def _on_prev(self) -> None:
        """5.3 — Move to the previous entry in filtered_indices."""
        if not self.filtered_indices:
            return
        try:
            pos = self.filtered_indices.index(self.current_index)
        except ValueError:
            return
        if pos <= 0:
            return
        self.current_index = self.filtered_indices[pos - 1]
        # Sync list selection without re-triggering the handler in a loop
        self.list_widget.blockSignals(True)
        self.list_widget.setCurrentRow(pos - 1)
        self.list_widget.blockSignals(False)
        self._load_pokemon_at(self.current_index)

    def _on_next(self) -> None:
        """5.3 — Move to the next entry in filtered_indices."""
        if not self.filtered_indices:
            return
        try:
            pos = self.filtered_indices.index(self.current_index)
        except ValueError:
            return
        if pos >= len(self.filtered_indices) - 1:
            return
        self.current_index = self.filtered_indices[pos + 1]
        self.list_widget.blockSignals(True)
        self.list_widget.setCurrentRow(pos + 1)
        self.list_widget.blockSignals(False)
        self._load_pokemon_at(self.current_index)

    def _on_search_changed(self, text: str) -> None:
        """12.2 — Recompute filtered_indices from the search query and refresh the list.

        - Empty text: restore full list (all indices in dex-number order).
        - Non-empty text: keep only indices where the Pokémon name contains the
          query (case-insensitive).
        - Calls _refresh_list(), which inserts the non-selectable
          "No results found" item automatically when filtered_indices is empty.
        - The detail view is intentionally left unchanged when there are no results
          (Req 8.5).
        """
        query = text.strip().lower()
        if not query:
            # Req 8.3 — empty query restores the full list in dex-number order
            self.filtered_indices = list(range(len(self.pokemon_list)))
        else:
            # Req 8.2 — case-insensitive substring match on name
            self.filtered_indices = [
                i for i, p in enumerate(self.pokemon_list)
                if query in p.name.lower()
            ]
        self._refresh_list()

    def _on_list_selection_changed(self) -> None:
        """5.1 — Read UserRole index from the selected item and load it."""
        item = self.list_widget.currentItem()
        if item is None:
            return
        original_index = item.data(Qt.UserRole)
        if original_index is None:
            # Non-selectable placeholder item (e.g. "No results found")
            return
        self.current_index = original_index
        self._load_pokemon_at(self.current_index)

    def _load_pokemon_at(self, index: int) -> None:
        """5.2 — Load the pokemon at *index* into the detail panel and update nav UI."""
        if not self.pokemon_list or not self.filtered_indices:
            self.prev_btn.setEnabled(False)
            self.next_btn.setEnabled(False)
            self.progress_label.setText("0 / 0")
            self.detail_panel.load_pokemon(None)
            return

        self.detail_panel.load_pokemon(self.pokemon_list[index])

        # Position of current_index within filtered_indices (1-based for display)
        try:
            pos = self.filtered_indices.index(index)
        except ValueError:
            pos = 0
        total = len(self.filtered_indices)
        self.progress_label.setText(f"{pos + 1} / {total}")
        self.prev_btn.setEnabled(pos > 0)
        self.next_btn.setEnabled(pos < total - 1)
