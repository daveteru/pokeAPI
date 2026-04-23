# PokéDex Webapp

A Pokédex web app built with React + TypeScript that pulls live data from [PokéAPI](https://pokeapi.co). It has two main sections: a **Pokédex browser** and a **data insight / analytics panel**.

---

## Features

### Pokédex Browser

**Paginated Pokémon Grid**
- Displays 51 Pokémon per page in a card grid
- Each card shows: sprite image, Pokédex number (zero-padded `#001`), and name
- Previous / Next page navigation with buttons disabled while loading
- Selected card is visually highlighted

**Pokémon Detail Panel**
- Official artwork sprite (falls back to front sprite)
- Name, Pokédex number, and type badges with type-accurate colors (18 types supported)
- Info grid: height (m), weight (kg), classification genus, capture rate, egg steps, gender ratio
- Gender bar — visual male/female percentage bar; shows "Genderless" when applicable

**Base Stats**
- Colored bars for HP, Attack, Defense, Sp. Atk, Sp. Def, and Speed
- Total BST displayed with its own bar
- Evolution-stage baseline overlay — a dashed marker on each stat bar shows the average for that Pokémon's evolution stage (First / Second / Final / No Evolution / Mega / Legendary), sourced from a precomputed dataset of 800 Pokémon

---

### Insight & Analytics Panel

**Scatter Chart 1 — Capture Rate**
- Plots all Pokémon in a generation: X = Pokédex ID, Y = capture rate
- Tooltip shows Pokémon name and rate on hover
- Clicking a data point selects that Pokémon in the detail panel

**Scatter Chart 2 — Stat Comparator**
- Plots any two stats against each other
- X and Y axes are independently selectable via dropdowns: HP, Attack, Defense, Sp. Atk, Sp. Def, Speed
- Tooltip shows Pokémon name and both stat values
- Clicking a data point selects that Pokémon in the detail panel

**Generation Filter**
- Buttons to switch between Gen 1–5 (Red/Blue through Black/White)
- Both scatter charts update to reflect the selected generation

---

## Tech Stack

| Concern | Detail |
|---|---|
| Framework | React + TypeScript (Vite) |
| API | PokéAPI (live REST) |
| Charts | MUI X ScatterChart |
| Baseline stats | Precomputed local dataset — 800 Pokémon across 6 evolution tiers |
| Evolution stage map | Local lookup table mapping Pokémon names to evolution stage |
| State management | React `useState` / `useEffect` |

---

## Getting Started

```bash
npm install
npm run dev
```
