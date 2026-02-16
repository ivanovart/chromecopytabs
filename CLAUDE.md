# Copy Tabs URLs - Chrome Extension

## Project overview

Minimal Chrome extension (Manifest V3) that copies tab URLs to clipboard via keyboard shortcut (Cmd+Shift+C / Ctrl+Shift+C).

## Architecture

- `manifest.json` — Extension manifest (MV3), declares permissions, shortcut, icons
- `background.js` — Service worker handling the `copy-tabs` command: queries highlighted tabs, copies URLs via offscreen document
- `offscreen.html` / `offscreen.js` — Offscreen document used for clipboard write (avoids browser permission prompts)
- `icon{16,48,128}.png` — Extension icons
- `generate_icons.py` — Script to regenerate icons (requires Pillow in `.venv`)
- `Makefile` — `make build` to zip for Chrome Web Store, `make clean` to remove zips

## Key decisions

- Uses offscreen document with `document.execCommand('copy')` for clipboard access (avoids page-level clipboard permission prompts)
- Queries `highlighted: true` tabs to support multi-tab selection; falls back to `active: true` when only one tab is highlighted
- Badge text provides visual feedback (checkmark on success, ! on error)

## Development

- Load unpacked from `chrome://extensions` with Developer mode enabled
- `make build` produces a versioned zip; version is read from `manifest.json`
- No build tools, no dependencies at runtime
