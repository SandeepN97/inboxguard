# Architecture Workshops

This directory holds editable Excalidraw scenes used for discovery, design reviews, and explanations.

## Role in the documentation system

Excalidraw is intentionally **exploratory, not canonical**:

1. Sketch alternatives and unresolved questions in a `.excalidraw` scene.
2. Record an accepted decision in `docs/adr/`.
3. Update structural truth in `docs/architecture/inboxguard.c4`.
4. Update runtime behavior in the relevant Mermaid diagram in `docs/architecture/system.md`.
5. Publish the change and rationale in `frontend/src/content/blog/`.

Do not use an Excalidraw scene as the only record of an accepted architecture decision.

## Editing

Open a scene with either:

- [Excalidraw](https://excalidraw.com) using **Open → Load from file**, or
- the [Excalidraw VS Code extension](https://github.com/excalidraw/excalidraw-vscode).

The `.excalidraw` source is plain JSON and must remain committed. Exported PNG/SVG files are presentation artifacts and should only be committed when another document consumes them.
