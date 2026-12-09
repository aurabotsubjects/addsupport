#!/usr/bin/env bash
# Add Support - set up a Linux classroom computer as a student screen.
#
# How to use (in a Terminal on the Linux computer):
#   1. On the teacher hub, click "Connect iPad" for the student and copy the link.
#   2. Run:   bash linux-setup.sh "PASTE-THE-STUDENT-LINK-HERE"
#      (or just run  bash linux-setup.sh  and it will ask for the link)
#
# It makes an "Add Support" icon in the app menu and on the Desktop, and can
# open the student screen automatically when the computer logs in.
# Nothing is installed system-wide and no password is needed.

set -e

LINK="$1"
if [ -z "$LINK" ]; then
  echo "Paste the student link from the teacher hub, then press Enter:"
  read -r LINK
fi
case "$LINK" in
  http*://*student.html*) ;;
  *) echo "That doesn't look like a student link (it should end with student.html?h=...&s=...)."; exit 1 ;;
esac

# Find a browser. Chromium/Chrome open it as a clean app window; Firefox works too.
BROWSER=""; KIND=""
for b in chromium chromium-browser google-chrome google-chrome-stable brave-browser microsoft-edge; do
  if command -v "$b" >/dev/null 2>&1; then BROWSER="$b"; KIND="chrome"; break; fi
done
if [ -z "$BROWSER" ] && command -v firefox >/dev/null 2>&1; then BROWSER="firefox"; KIND="firefox"; fi
if [ -z "$BROWSER" ]; then
  echo "No web browser found. Install Chromium first, for example:"
  echo "   sudo apt install chromium      (Debian / Ubuntu / Mint)"
  echo "   sudo dnf install chromium      (Fedora)"
  exit 1
fi
echo "Using browser: $BROWSER"

echo
echo "How should it open?"
echo "  1) In its own window (recommended - you can still close it)"
echo "  2) Full screen kiosk (no browser bars; press Alt+F4 to close)"
read -r -p "Choose 1 or 2 [1]: " MODE
MODE="${MODE:-1}"

if [ "$KIND" = "chrome" ]; then
  if [ "$MODE" = "2" ]; then
    CMD="$BROWSER --kiosk --noerrdialogs --disable-session-crashed-bubble --disable-infobars --no-first-run \"$LINK\""
  else
    CMD="$BROWSER --app=\"$LINK\" --start-maximized --no-first-run"
  fi
else
  if [ "$MODE" = "2" ]; then CMD="firefox --kiosk \"$LINK\""; else CMD="firefox --new-window \"$LINK\""; fi
fi

APPS="$HOME/.local/share/applications"; mkdir -p "$APPS"
DESK="$APPS/addsupport.desktop"
cat > "$DESK" <<EOF
[Desktop Entry]
Type=Application
Name=Add Support
Comment=My day - connects to the teacher hub
Exec=sh -c '$CMD'
Icon=web-browser
Terminal=false
Categories=Education;
EOF
chmod +x "$DESK"
echo "Added 'Add Support' to the app menu."

DESKTOP_DIR="$(xdg-user-dir DESKTOP 2>/dev/null || echo "$HOME/Desktop")"
if [ -d "$DESKTOP_DIR" ]; then
  cp "$DESK" "$DESKTOP_DIR/addsupport.desktop"; chmod +x "$DESKTOP_DIR/addsupport.desktop"
  command -v gio >/dev/null 2>&1 && gio set "$DESKTOP_DIR/addsupport.desktop" metadata::trusted true 2>/dev/null || true
  echo "Added an icon to the Desktop (if it shows a warning, right-click it and choose 'Allow Launching')."
fi

read -r -p "Open it automatically when this computer logs in? (y/n) [y]: " AUTO
AUTO="${AUTO:-y}"
if [ "$AUTO" = "y" ] || [ "$AUTO" = "Y" ]; then
  mkdir -p "$HOME/.config/autostart"
  cp "$DESK" "$HOME/.config/autostart/addsupport.desktop"
  echo "It will open at login."
fi

read -r -p "Stop the screen going blank or locking during the day? (y/n) [y]: " AWAKE
AWAKE="${AWAKE:-y}"
if [ "$AWAKE" = "y" ] || [ "$AWAKE" = "Y" ]; then
  if command -v gsettings >/dev/null 2>&1; then
    gsettings set org.gnome.desktop.session idle-delay 0 2>/dev/null || true
    gsettings set org.gnome.desktop.screensaver lock-enabled false 2>/dev/null || true
    gsettings set org.cinnamon.desktop.session idle-delay 0 2>/dev/null || true
    gsettings set org.cinnamon.desktop.screensaver lock-enabled false 2>/dev/null || true
  fi
  command -v xset >/dev/null 2>&1 && { xset s off -dpms 2>/dev/null || true; }
  echo "Screen blanking turned off (where this desktop allows it)."
fi

echo
echo "All done. Opening Add Support now..."
nohup sh -c "$CMD" >/dev/null 2>&1 &
