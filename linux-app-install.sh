#!/usr/bin/env bash
# Add Support - install the student screen as a desktop app on Linux.
#   bash linux-app-install.sh                 (asks you questions)
#   bash linux-app-install.sh "STUDENT-LINK"  (optional: join a student straight away)
set -e
DEFAULT_URL="https://aurabotsubjects.github.io/addsupport/student.html"
APP="$HOME/.local/share/addsupport-app"; mkdir -p "$APP"

# browser
BROWSER=""; for b in chromium chromium-browser google-chrome google-chrome-stable brave-browser microsoft-edge; do
  command -v "$b" >/dev/null 2>&1 && { BROWSER="$b"; break; }; done
if [ -z "$BROWSER" ]; then echo "No Chrome or Chromium found. Install one first:  sudo apt install chromium"; exit 1; fi
echo "Using browser: $BROWSER"

LINK="$1"
if [ -z "$LINK" ]; then
  read -r -p "Web address of the student page [$DEFAULT_URL]: " U; U="${U:-$DEFAULT_URL}"
  echo "Paste the student link from the hub now, or just press Enter to type the join code in the app later:"
  read -r LINK
  [ -z "$LINK" ] && LINK="$U"
fi
case "$LINK" in http*://*) ;; *) echo "That doesn't look like a web address."; exit 1;; esac
read -r -p "Open full screen with no browser bars? (y/n) [n]: " K; K="${K:-n}"

echo "$LINK" > "$APP/url"
echo "$BROWSER" > "$APP/browser"
echo "$K" > "$APP/kiosk"

cat > "$APP/icon.svg" <<'SVG'
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 128 128"><rect width="128" height="128" rx="28" fill="#4E8F93"/><circle cx="64" cy="64" r="38" fill="#fff"/><path d="M64 38v28l18 12" stroke="#4E8F93" stroke-width="9" fill="none" stroke-linecap="round" stroke-linejoin="round"/><circle cx="96" cy="34" r="12" fill="#F7C948"/></svg>
SVG

cat > "$APP/launch.sh" <<'L'
#!/usr/bin/env bash
# Opens the Add Support student screen. "launch.sh --reset" forgets the student so a new one can join.
D="$HOME/.local/share/addsupport-app"; PROFILE="$D/profile"
[ "$1" = "--reset" ] && rm -rf "$PROFILE"
URL="$(cat "$D/url")"
# the student link is only needed once: the app remembers the student afterwards
case "$URL" in *\?*) echo "${URL%%\?*}" > "$D/url.base"; [ -f "$D/url.used" ] && URL="$(cat "$D/url.base")" || touch "$D/url.used";; esac
[ "$1" = "--reset" ] && [ -f "$D/url.base" ] && URL="$(cat "$D/url.base")"
B="$(cat "$D/browser")"; K="$(cat "$D/kiosk" 2>/dev/null)"
# Keep only one window: if it is already open, just stop here
pgrep -f "user-data-dir=$PROFILE" >/dev/null 2>&1 && exit 0
FLAGS=(--user-data-dir="$PROFILE" --no-first-run --no-default-browser-check --disable-session-crashed-bubble --noerrdialogs --autoplay-policy=no-user-gesture-required --disable-features=WebRtcHideLocalIpsWithMdns)
if [ "$K" = "y" ] || [ "$K" = "Y" ]; then exec "$B" "${FLAGS[@]}" --kiosk "$URL"; else exec "$B" "${FLAGS[@]}" --app="$URL" --start-maximized; fi
L
chmod +x "$APP/launch.sh"

APPS="$HOME/.local/share/applications"; mkdir -p "$APPS"
cat > "$APPS/addsupport.desktop" <<EOF2
[Desktop Entry]
Type=Application
Name=Add Support
Comment=My day - connects to my teacher
Exec=$APP/launch.sh
Icon=$APP/icon.svg
Terminal=false
Categories=Education;
StartupWMClass=addsupport
Actions=reset;

[Desktop Action reset]
Name=Change student (forget this one)
Exec=$APP/launch.sh --reset
EOF2
chmod +x "$APPS/addsupport.desktop"

DESK="$(xdg-user-dir DESKTOP 2>/dev/null || echo "$HOME/Desktop")"
if [ -d "$DESK" ]; then
  cp "$APPS/addsupport.desktop" "$DESK/Add Support.desktop"; chmod +x "$DESK/Add Support.desktop"
  command -v gio >/dev/null 2>&1 && gio set "$DESK/Add Support.desktop" metadata::trusted true 2>/dev/null || true
  echo "Added the Add Support icon to the Desktop."
fi
command -v update-desktop-database >/dev/null 2>&1 && update-desktop-database "$APPS" 2>/dev/null || true

read -r -p "Open it automatically when this computer starts? (y/n) [y]: " A; A="${A:-y}"
if [ "$A" = "y" ] || [ "$A" = "Y" ]; then mkdir -p "$HOME/.config/autostart"; cp "$APPS/addsupport.desktop" "$HOME/.config/autostart/addsupport.desktop"; echo "It will open at login."; fi
read -r -p "Stop the screen going blank or locking? (y/n) [y]: " W; W="${W:-y}"
if [ "$W" = "y" ] || [ "$W" = "Y" ]; then
  for s in org.cinnamon.desktop org.gnome.desktop; do
    gsettings set $s.session idle-delay 0 2>/dev/null || true; gsettings set $s.screensaver lock-enabled false 2>/dev/null || true; done
  command -v xset >/dev/null 2>&1 && { xset s off -dpms 2>/dev/null || true; }
fi

echo; echo "Done! Double-click the Add Support icon on the Desktop (right-click it for 'Change student')."
nohup "$APP/launch.sh" >/dev/null 2>&1 &
