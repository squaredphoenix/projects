from __future__ import annotations

from PySide6.QtCore import Signal
from PySide6.QtWidgets import (
    QCheckBox,
    QComboBox,
    QFrame,
    QGroupBox,
    QHBoxLayout,
    QLabel,
    QLineEdit,
    QPushButton,
    QScrollArea,
    QVBoxLayout,
    QWidget,
)

from constants import GAMES, REGIONAL_FORMS
from models import Pokemon


# ── RegionalFormRow ────────────────────────────────────────────────────────────

class RegionalFormRow(QWidget):
    """One regional form entry: a combo box + optional custom text field + Remove button."""

    changed = Signal()
    remove_requested = Signal(object)  # emits self

    def __init__(self, value: str = "", parent: QWidget | None = None) -> None:
        super().__init__(parent)
        layout = QHBoxLayout(self)
        layout.setContentsMargins(0, 0, 0, 0)

        self.combo = QComboBox()
        self.combo.addItems(REGIONAL_FORMS)
        layout.addWidget(self.combo)

        self.custom_edit = QLineEdit()
        self.custom_edit.setMaxLength(50)
        self.custom_edit.setPlaceholderText("Custom name…")
        self.custom_edit.setVisible(False)
        layout.addWidget(self.custom_edit)

        remove_btn = QPushButton("Remove")
        remove_btn.clicked.connect(lambda: self.remove_requested.emit(self))
        layout.addWidget(remove_btn)

        # Load the initial value
        self._set_value(value)

        # Wire signals after initial load to avoid spurious emissions
        self.combo.currentTextChanged.connect(self._on_combo_changed)
        self.custom_edit.textChanged.connect(lambda _: self.changed.emit())

    def _set_value(self, value: str) -> None:
        if value in REGIONAL_FORMS and value != "Custom":
            self.combo.setCurrentText(value)
            self.custom_edit.setVisible(False)
        elif value:
            self.combo.setCurrentText("Custom")
            self.custom_edit.setText(value)
            self.custom_edit.setVisible(True)
        else:
            self.combo.setCurrentIndex(0)
            self.custom_edit.setVisible(False)

    def _on_combo_changed(self, text: str) -> None:
        self.custom_edit.setVisible(text == "Custom")
        self.changed.emit()

    def get_value(self) -> str:
        """Return the effective regional form string for this row."""
        if self.combo.currentText() == "Custom":
            return self.custom_edit.text().strip()
        return self.combo.currentText()


# ── GameRow ────────────────────────────────────────────────────────────────────

class GameRow(QWidget):
    """One row per game inside DetailPanel's Games group."""

    changed = Signal()

    def __init__(self, game_name: str, parent: QWidget | None = None) -> None:
        super().__init__(parent)
        self.game_name = game_name
        self._building = False  # suppress signals while loading

        layout = QVBoxLayout(self)
        layout.setContentsMargins(0, 2, 0, 2)

        self.checkbox = QCheckBox(f"Obtainable? — {game_name}")
        layout.addWidget(self.checkbox)

        self.locations_frame = QFrame()
        self.locations_frame.setVisible(False)
        loc_layout = QVBoxLayout(self.locations_frame)
        loc_layout.setContentsMargins(16, 0, 0, 0)

        self._loc_rows_layout = QVBoxLayout()
        loc_layout.addLayout(self._loc_rows_layout)

        self._add_btn = QPushButton("Add Location")
        self._add_btn.clicked.connect(self._add_location_row)
        loc_layout.addWidget(self._add_btn)

        layout.addWidget(self.locations_frame)

        self.checkbox.toggled.connect(self._on_checkbox_toggled)

    # ── public API ─────────────────────────────────────────────────────────────

    def load(self, pokemon: Pokemon | None) -> None:
        """Populate this row from pokemon.games[game_name], or clear if None."""
        self._building = True
        # Clear existing location rows
        while self._loc_rows_layout.count():
            item = self._loc_rows_layout.takeAt(0)
            if item.widget():
                item.widget().deleteLater()

        if pokemon is None or self.game_name not in pokemon.games:
            self.checkbox.setChecked(False)
            self.locations_frame.setVisible(False)
        else:
            self.checkbox.setChecked(True)
            self.locations_frame.setVisible(True)
            for loc in pokemon.games[self.game_name]:
                self._insert_location_row(loc)

        self._update_add_btn()
        self._building = False

    def write_to(self, pokemon: Pokemon) -> None:
        """Write current widget state back to pokemon.games."""
        if not self.checkbox.isChecked():
            pokemon.games.pop(self.game_name, None)
            return

        locs: list[str] = []
        for i in range(self._loc_rows_layout.count()):
            row_widget = self._loc_rows_layout.itemAt(i).widget()
            if row_widget:
                line_edit = row_widget.findChild(QLineEdit)
                if line_edit:
                    text = line_edit.text().strip()
                    if text:
                        locs.append(text)
        pokemon.games[self.game_name] = locs

    # ── internal helpers ───────────────────────────────────────────────────────

    def _on_checkbox_toggled(self, checked: bool) -> None:
        self.locations_frame.setVisible(checked)
        if checked and self._loc_rows_layout.count() == 0:
            self._insert_location_row("")
        self._update_add_btn()
        if not self._building:
            self.changed.emit()

    def _add_location_row(self) -> None:
        self._insert_location_row("")
        self._update_add_btn()
        if not self._building:
            self.changed.emit()

    def _insert_location_row(self, text: str) -> None:
        row = QWidget()
        row_layout = QHBoxLayout(row)
        row_layout.setContentsMargins(0, 0, 0, 0)

        line_edit = QLineEdit(text)
        line_edit.setMaxLength(200)
        line_edit.textChanged.connect(lambda _: self.changed.emit() if not self._building else None)
        row_layout.addWidget(line_edit)

        remove_btn = QPushButton("Remove")
        remove_btn.clicked.connect(lambda: self._remove_row(row))
        row_layout.addWidget(remove_btn)

        self._loc_rows_layout.addWidget(row)

    def _remove_row(self, row: QWidget) -> None:
        self._loc_rows_layout.removeWidget(row)
        row.deleteLater()
        self._update_add_btn()
        self.changed.emit()

    def _update_add_btn(self) -> None:
        self._add_btn.setEnabled(self._loc_rows_layout.count() < 20)


# ── DetailPanel ────────────────────────────────────────────────────────────────

class DetailPanel(QWidget):
    """Editing form for a single Pokémon. Emits `changed` on any user edit."""

    changed = Signal()

    def __init__(self, parent: QWidget | None = None) -> None:
        super().__init__(parent)
        self._pokemon: Pokemon | None = None
        self._building = False  # suppress signals while loading

        root = QVBoxLayout(self)
        root.setContentsMargins(8, 8, 8, 8)

        # ── Header ─────────────────────────────────────────────────────────────
        self.header_label = QLabel("")
        root.addWidget(self.header_label)

        # ── Forms group ────────────────────────────────────────────────────────
        forms_box = QGroupBox("Forms")
        forms_layout = QVBoxLayout(forms_box)

        self.mega_cb = QCheckBox("Has Mega?")
        forms_layout.addWidget(self.mega_cb)

        self.gmax_cb = QCheckBox("Has Gigantamax?")
        forms_layout.addWidget(self.gmax_cb)

        self.regional_cb = QCheckBox("Has Regional Form(s)?")
        forms_layout.addWidget(self.regional_cb)

        # Container for dynamic regional form rows
        self._regional_container = QWidget()
        self._regional_container.setVisible(False)
        regional_container_layout = QVBoxLayout(self._regional_container)
        regional_container_layout.setContentsMargins(16, 0, 0, 0)

        self._regional_rows_layout = QVBoxLayout()
        regional_container_layout.addLayout(self._regional_rows_layout)

        self._add_regional_btn = QPushButton("Add Regional Form")
        self._add_regional_btn.clicked.connect(self._add_regional_row)
        regional_container_layout.addWidget(self._add_regional_btn)

        forms_layout.addWidget(self._regional_container)
        root.addWidget(forms_box)

        # ── Games group ────────────────────────────────────────────────────────
        games_box = QGroupBox("Games")
        games_outer = QVBoxLayout(games_box)

        games_scroll = QScrollArea()
        games_scroll.setWidgetResizable(True)
        games_scroll.setFrameShape(QFrame.NoFrame)

        games_container = QWidget()
        games_inner = QVBoxLayout(games_container)
        games_inner.setContentsMargins(0, 0, 0, 0)

        self._game_rows: dict[str, GameRow] = {}
        for game in GAMES:
            row = GameRow(game)
            row.changed.connect(self._on_change)
            self._game_rows[game] = row
            games_inner.addWidget(row)

        games_inner.addStretch()
        games_scroll.setWidget(games_container)
        games_outer.addWidget(games_scroll)

        root.addWidget(games_box, stretch=1)

        # ── Wire up signals ────────────────────────────────────────────────────
        self.mega_cb.toggled.connect(self._on_change)
        self.gmax_cb.toggled.connect(self._on_change)
        self.regional_cb.toggled.connect(self._on_regional_cb_toggled)

        # ── Initial disabled state ─────────────────────────────────────────────
        self.load_pokemon(None)

    # ── Regional form row management ───────────────────────────────────────────

    def _add_regional_row(self, value: str = "") -> None:
        row = RegionalFormRow(value)
        row.changed.connect(self._on_change)
        row.remove_requested.connect(self._remove_regional_row)
        self._regional_rows_layout.addWidget(row)
        self._update_add_regional_btn()
        if not self._building:
            self._on_change()

    def _remove_regional_row(self, row: RegionalFormRow) -> None:
        self._regional_rows_layout.removeWidget(row)
        row.deleteLater()
        self._update_add_regional_btn()
        self._on_change()

    def _update_add_regional_btn(self) -> None:
        self._add_regional_btn.setEnabled(self._regional_rows_layout.count() < 10)

    def _clear_regional_rows(self) -> None:
        while self._regional_rows_layout.count():
            item = self._regional_rows_layout.takeAt(0)
            if item.widget():
                item.widget().deleteLater()

    # ── public API ─────────────────────────────────────────────────────────────

    def load_pokemon(self, pokemon: Pokemon | None) -> None:
        """Populate all widgets from the Pokemon record. None clears/disables the form."""
        self._building = True
        self._pokemon = pokemon

        if pokemon is None:
            self.header_label.setText("")
            self.mega_cb.setChecked(False)
            self.gmax_cb.setChecked(False)
            self.regional_cb.setChecked(False)
            self._regional_container.setVisible(False)
            self._clear_regional_rows()
            for row in self._game_rows.values():
                row.load(None)
            self._set_controls_enabled(False)
        else:
            self.header_label.setText(f"#{pokemon.dex_number:03d} {pokemon.name}")
            self.mega_cb.setChecked(bool(pokemon.forms.get("mega")))
            self.gmax_cb.setChecked(bool(pokemon.forms.get("gigantamax")))

            regional_vals: list[str] = pokemon.forms.get("regional") or []
            # Migrate old string value from pre-existing project files
            if isinstance(regional_vals, str):
                regional_vals = [regional_vals] if regional_vals else []

            self._clear_regional_rows()
            if regional_vals:
                self.regional_cb.setChecked(True)
                self._regional_container.setVisible(True)
                for val in regional_vals:
                    self._add_regional_row(val)
            else:
                self.regional_cb.setChecked(False)
                self._regional_container.setVisible(False)

            self._update_add_regional_btn()

            for row in self._game_rows.values():
                row.load(pokemon)

            self._set_controls_enabled(True)

        self._building = False

    # ── internal helpers ───────────────────────────────────────────────────────

    def _set_controls_enabled(self, enabled: bool) -> None:
        """Enable or disable all editable controls."""
        for widget in (
            self.mega_cb,
            self.gmax_cb,
            self.regional_cb,
            self._regional_container,
        ):
            widget.setEnabled(enabled)
        for row in self._game_rows.values():
            row.setEnabled(enabled)

    def _on_change(self) -> None:
        """Write widget state back to self._pokemon, then emit changed."""
        if self._building or self._pokemon is None:
            return
        self._write_to_pokemon()
        self.changed.emit()

    def _write_to_pokemon(self) -> None:
        if self._pokemon is None:
            return
        self._pokemon.forms["mega"] = self.mega_cb.isChecked()
        self._pokemon.forms["gigantamax"] = self.gmax_cb.isChecked()

        if self.regional_cb.isChecked():
            vals: list[str] = []
            for i in range(self._regional_rows_layout.count()):
                w = self._regional_rows_layout.itemAt(i).widget()
                if isinstance(w, RegionalFormRow):
                    v = w.get_value()
                    if v:
                        vals.append(v)
            self._pokemon.forms["regional"] = vals
        else:
            self._pokemon.forms["regional"] = []

        for row in self._game_rows.values():
            row.write_to(self._pokemon)

    def _on_regional_cb_toggled(self, checked: bool) -> None:
        self._regional_container.setVisible(checked)
        # Add a first row automatically when the checkbox is turned on
        if checked and self._regional_rows_layout.count() == 0:
            self._add_regional_row()
        if not self._building:
            self._on_change()
