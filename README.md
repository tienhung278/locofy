# Locofy UI Explorer

A React + TypeScript application (Create React App) that demonstrates a simple UI explorer/editor with:
- Layers TreeView to navigate nodes
- Preview Canvas to visualize the layout
- CSS Inspector to edit geometry and styles
- Automatic component grouping hints (C1, C2, …) for reusable patterns

## Features
- Visualize a mock UI tree and select nodes
- Inspect and edit common CSS properties: display, background, color, border
- Adjust node geometry: x, y, width, height
- Add/remove arbitrary style properties
- Highlight selected node in the preview
- Detect groups of similar nodes and label them (e.g., C1) to indicate potential component reuse

## Getting Started

### Prerequisites
- Node.js 16+ recommended
- npm (bundled with Node)

### Installation
```sh
npm install
```

### Run (development)
```sh
npm start
```
This launches the app in development mode at http://localhost:3000 and enables fast refresh.

### Build (production)
```sh
npm run build
```
Creates an optimized production build in the `build` folder.

### Test
```sh
npm test
```
Runs tests in watch mode.

## Usage Guide
- Layers (left):
  - Click rows to select a node.
  - Click the triangle to expand/collapse children.
  - Component badges like `C1` indicate similar nodes grouped together.
- Preview (center):
  - Click any element to select it. The selected node is outlined.
  - Click the blank area to select the root.
- CSS Inspector (right):
  - Edit text/content (for Div, Button, Input).
  - Update layout: x, y, width, height.
  - Change core CSS fields (display, background, color, border).
  - Add custom style key/value pairs or remove existing ones.

## Project Structure
```
locofy/
├─ src/
│  ├─ components/
│  │  ├─ TreeView.tsx
│  │  ├─ PreviewCanvas.tsx
│  │  └─ CSSInspector.tsx
│  ├─ utils/
│  │  ├─ tree.ts           # Find/update/walk nodes
│  │  └─ componentGrouper.ts
│  ├─ mockNodes.ts         # Mock data for the UI tree
│  ├─ types.ts             # Shared types
│  ├─ App.tsx, App.css
│  ├─ index.tsx, index.css
│  └─ ...
├─ package.json
├─ tsconfig.json
└─ README.md
```

## Troubleshooting
- TypeScript TS2802 / IterableIterator error during build:
  - This can occur with certain targets without downlevel iteration. Options:
    - Update `tsconfig.json` to a newer `target` (e.g., `ES2017` or higher), or
    - Enable `"downlevelIteration": true` in `compilerOptions`.
  - After adjusting tsconfig, re-run `npm run build`.

- Port already in use when starting dev server:
  - Close the process using the port or set a different port: `set PORT=3001 && npm start` (Windows PowerShell) or `PORT=3001 npm start` (macOS/Linux).

## Scripts
- `npm start` — start development server
- `npm run build` — create production build
- `npm test` — run tests
- `npm run eject` — eject CRA configuration (irreversible)
