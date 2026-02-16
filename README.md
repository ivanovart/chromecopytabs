# Copy Tabs URLs

A minimal Chrome extension that copies tab URLs to your clipboard with a single keyboard shortcut.

## Install

### Chrome Web Store

[Install from Chrome Web Store](#) <!-- TODO: replace with actual CWS link -->

### Manual

1. Clone this repository
2. Open `chrome://extensions`
3. Enable **Developer mode**
4. Click **Load unpacked** and select the project folder

## Setup

A keyboard shortcut must be configured after installation:

1. Go to `chrome://extensions/shortcuts`
2. Find **Copy Tabs URLs**
3. Click the pencil icon next to the shortcut
4. Press your desired key combination (e.g. **Cmd+Shift+C**)
5. Choose **In Chrome** scope to make it work globally across all tabs

## Usage

Press your configured shortcut to copy URLs.

- **Single tab** — copies the active tab's URL
- **Multiple tabs** — select tabs with Cmd+Click or Shift+Click, then press the shortcut to copy all their URLs (one per line)

## Build

```bash
make build
```

Creates `chromecopy-<version>.zip` ready for Chrome Web Store upload.

## Permissions

| Permission | Reason |
|------------|--------|
| `tabs` | Read URLs of all selected tabs |
| `offscreen` | Create an offscreen document for clipboard access |
| `clipboardWrite` | Write URLs to the clipboard |

## Privacy

No data is collected, stored, or transmitted. See [Privacy Policy](privacy_policy.md).
