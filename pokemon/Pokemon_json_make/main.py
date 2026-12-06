import sys

from PySide6.QtWidgets import QApplication

from constants import APP_NAME, ORG_NAME
from ui_main import MainWindow

if __name__ == "__main__":
    app = QApplication(sys.argv)
    app.setApplicationName(APP_NAME)
    app.setOrganizationName(ORG_NAME)
    window = MainWindow()
    window.show()
    sys.exit(app.exec())
