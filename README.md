# Selection Sync

An Obsidian plugin that syncs the current editor selection, heading, file, and cursor position to a JSON file (`.brain-selection.json`) in the vault root. Designed for external tools (like CLI assistants) that need to know what you're working on.

## What it does

Every 2 seconds (and on editor/leaf changes), writes a JSON file to the vault root:

```json
{
  "file": "my-note.md",
  "heading": "Section Title",
  "selection": "the selected text",
  "line": 12,
  "timestamp": "2026-03-30T05:40:50.760Z"
}
```

External tools can read this file to get context about the active editor state.

## Install

### Manual

Copy `manifest.json` and `main.js` into your vault's `.obsidian/plugins/selection-sync/` directory, then enable the plugin in Settings > Community Plugins.

### BRAT

1. Install the [BRAT](https://github.com/TfTHacker/obsidian42-brat) plugin.
2. Add `nandastone/obsidian-selection-sync` as a beta plugin.

## License

MIT
