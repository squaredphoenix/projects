# MLB Roster Viewer

A Next.js app for browsing MLB team rosters. Each roster shows the starting lineup, bench, starting rotation, and bullpen in a dark-themed card layout. Teams are stored in a single JSON file and switchable via the navbar dropdown.

## Tech Stack

- [Next.js](https://nextjs.org) (App Router)
- [React Bootstrap](https://react-bootstrap.github.io) for UI components
- TypeScript
- CSS Modules

## Getting Started

Install dependencies:

```bash
npm install
```

Run the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Adding or Editing Rosters

All roster data lives in `src/data/roster.json`. The file is an array of team objects — each one looks like this:

```json
{
  "team": "New York Yankees",
  "abbreviation": "NYY",
  "season": 2026,
  "lineup": [
    { "slot": "1", "pos": "DH", "name": "Ben Rice" }
  ],
  "bench": [...],
  "rotation": [...],
  "bullpen": [...]
}
```

To add a new team, append another object to the array. It will automatically appear in the Teams dropdown — no code changes needed.

Each player entry has three fields:

| Field  | Description                                      |
|--------|--------------------------------------------------|
| `slot` | Batting order number, `BN` for bench, role for pitchers (`SP1`, `CL`, `SU8`, etc.) |
| `pos`  | Position abbreviation (`DH`, `RF`, `SP`, `RP`, etc.) |
| `name` | Player's full name                               |

## Project Structure

```
src/
  app/
    page.tsx          # Main page — renders the roster UI
    page.module.css   # Dark-theme styles
    globals.css       # Base styles and Bootstrap import
    layout.tsx        # Root layout
  data/
    roster.json       # All team and player data
```

## Planned Features

### Live MLB API Integration
The current JSON-based roster data is a stepping stone. The goal is to replace it with live data from the [MLB Stats API](https://statsapi.mlb.com), which provides real-time roster information for all 30 teams. This will mean:

- Rosters always reflect the current 26-man active roster, injured list, and bullpen state
- No manual JSON updates needed when trades, call-ups, or roster moves happen
- Access to richer player data — jersey numbers, stats, headshots, and more

The JSON file will likely remain as a fallback or for custom/prediction rosters once the API is wired in.

## Design Decisions

### Dark Theme
Sports apps are often viewed in low-light environments — on a couch, at night, before a game. A forced dark theme reduces eye strain in those conditions and gives the app a sharper, more focused look that suits a stat-heavy layout. Rather than toggling based on system preference, dark mode is set unconditionally so the experience is consistent regardless of the user's OS settings.

### JSON-Driven Data
Roster data lives in `src/data/roster.json` rather than being hardcoded in components. This keeps the UI logic completely separate from the data, making it easy to update rosters without touching any React code. It also makes the transition to a live API cleaner — the components already consume a typed data structure, so swapping the source from a local file to a fetch call requires minimal changes to the UI layer.

### Two-Column Layout
Batters (lineup + bench) on the left, pitchers (rotation + bullpen) on the right. This mirrors how a baseball manager thinks about a roster — the hitting side and the pitching side are distinct concerns. It also makes efficient use of horizontal space, letting both halves be scanned at a glance without scrolling.

### Next.js
Next.js was chosen for its file-based routing, TypeScript support out of the box, and straightforward path to server-side data fetching. When the live MLB API integration is added, Next.js server components and `fetch` caching will make it easy to pull roster data at request time or on a timed revalidation without building a separate backend.

### React Bootstrap
React Bootstrap handles the navbar, dropdowns, and responsive behavior without writing a lot of boilerplate. The component-level dark theme support (`data-bs-theme="dark"`) integrates cleanly with the app's forced dark palette.
