# Brutal Keep

A lightweight **Neo-Brutalist Google Keep clone** built with zero dependencies (pure HTML, CSS, and Vanilla JS).

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https%3A%2F%2Fgithub.com%2FParames8803%2Fbrutal-keep)

## Features
- **Notes & Checklists**: Pin/unpin, drag-and-drop reorder, live progress bars, text ↔ checklist conversion, duplicate, undo/redo, Export as Markdown
- **Organization**: Custom labels (+ Label Manager modal), 12 neo-brutalist color swatches, Archive, Trash (Restore, Delete Forever, Empty Trash), multi-select bulk actions
- **Media & Drawing**: Image upload & clipboard paste (auto-compressed), built-in HTML5 Drawing Pad (8 colors, brush sizes, eraser, grid toggle, undo, clear)
- **Reminders**: Preset & custom date/time reminders with overdue badges and live toast alerts (Snooze / Done)
- **Search & Shortcuts**: Instant search (`/` or `Ctrl+K`), filter chips (type/color/label), Grid/List (`G`), Dark/Light theme (`D`), New note (`C`), JSON backup Export/Import

## Local Development
```bash
npm start
# Open http://localhost:8080
```

All notes are persisted locally in `localStorage`.
