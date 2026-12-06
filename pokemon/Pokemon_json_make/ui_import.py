from PySide6.QtWidgets import (
    QDialog,
    QDialogButtonBox,
    QLabel,
    QPlainTextEdit,
    QVBoxLayout,
)


class ImportDialog(QDialog):
    """Dialog for pasting Pokémon names, one per line."""

    def __init__(self, parent=None):
        super().__init__(parent)
        self.setWindowTitle("Import Pokémon Names")
        self.setMinimumWidth(400)

        layout = QVBoxLayout(self)

        label = QLabel("Paste Pokémon names (one per line):")
        layout.addWidget(label)

        self._text_edit = QPlainTextEdit()
        layout.addWidget(self._text_edit)

        button_box = QDialogButtonBox(
            QDialogButtonBox.StandardButton.Ok | QDialogButtonBox.StandardButton.Cancel
        )
        button_box.accepted.connect(self.accept)
        button_box.rejected.connect(self.reject)
        layout.addWidget(button_box)

    def get_text(self) -> str:
        """Return the current contents of the text edit as a plain string."""
        return self._text_edit.toPlainText()
