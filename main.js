// Selection Sync - Obsidian plugin. Syncs selection to external tools.
const { Plugin } = require('obsidian');

class SelectionSyncPlugin extends Plugin {
  async onload() {
    this._lastSelectionJson = '';

    // Sync selection on editor changes and leaf changes.
    this.registerEvent(
      this.app.workspace.on('active-leaf-change', () => this.syncSelection())
    );
    this.registerEvent(
      this.app.workspace.on('editor-change', () => this.syncSelection())
    );
    // Fallback poll for selection changes (cursor moves don't fire editor-change).
    this.registerInterval(
      window.setInterval(() => this.syncSelection(), 2000)
    );
  }

  async syncSelection() {
    const view = this.app.workspace.activeEditor;
    if (!view) return;

    const editor = view.editor;
    const selection = editor.getSelection();
    const cursor = editor.getCursor('from');
    const heading = this.findNearestHeading(editor, cursor.line);
    const filePath = view.file?.path || '';

    const data = {
      file: filePath,
      heading,
      selection: selection || '',
      line: cursor.line,
      timestamp: new Date().toISOString(),
    };

    const json = JSON.stringify(data, null, 2);
    if (json === this._lastSelectionJson) return;
    this._lastSelectionJson = json;

    try {
      await this.app.vault.adapter.write('.brain-selection.json', json);
    } catch (err) {
      console.error('Selection Sync: failed to write .brain-selection.json', err);
    }
  }

  findNearestHeading(editor, lineNum) {
    for (let i = lineNum; i >= 0; i--) {
      const line = editor.getLine(i);
      const match = line.match(/^#{1,6}\s+(.+)/);
      if (match) return match[1].trim();
    }
    return '';
  }
}

module.exports = SelectionSyncPlugin;
