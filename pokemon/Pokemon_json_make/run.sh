#!/usr/bin/env bash
# Launch Pokémon JSON Builder
# Installs PySide6 via pacman if it isn't already present.

set -euo pipefail

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"

# Check for PySide6
if ! python3 -c "import PySide6" &>/dev/null; then
    echo "PySide6 not found. Installing via pacman..."
    sudo pacman -S --noconfirm pyside6
fi

exec python3 "$SCRIPT_DIR/main.py" "$@"
