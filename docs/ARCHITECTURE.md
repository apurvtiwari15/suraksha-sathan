# Suraksha Sathan — Architecture Guide

## Overview

Suraksha Sathan uses a layered, zero-build-step Vanilla JavaScript architecture so it can be opened directly via `file://`, served statically, or deployed to GitHub Pages with zero bundling overhead.

## Script Load Order

Scripts in `index.html` are loaded in strict dependency order:

1. **Configuration & Static Data (`js/config/`)**
   - `scenarios.js` — `HAZARD_SCENARIOS` (polygons, habitations, shelters, metadata)
   - `history.js` — `INDIA_HAZARD_HISTORY` (regional disaster timelines)
   - `code-archives.js` — `SIH_CODE_ARCHIVES` (display snippets for the in-app code inspector)
2. **Core State & Engines (`js/core/`)**
   - `state.js` — `AppState` class and global `state` singleton
   - `sound-engine.js` — `SoundEngine` (Web Audio siren + Web Speech announcements)
   - `hazard-engine.js` — `HazardEngine` (PIP ray-casting, Haversine distance, capacity balancing)
3. **Feature Controllers (`js/features/`)**
   - `humanoid-renderer.js` — `HumanoidCanvasRenderer` (60 FPS VAJRA avatar)
   - `humanoid-ai.js` — `HumanoidAIController` (command triage & voice assistant)
   - `radar-background.js` — `RadarBackground` (ambient radar sweep canvas)
   - `google-maps-controller.js` — `GoogleMapsController` (API key persistence & tile layer switching)
   - `tactical-map-controller.js` — `TacticalMapController` (Leaflet map, hazard layers, evacuation routes)
4. **UI & Bootstrap (`js/ui/` & `js/`)**
   - `ui-controller.js` — `UIController` (DOM events, tabs, modals, broadcast ticker, export)
   - `app.js` — `window.app` facade used by inline handlers + `DOMContentLoaded` initializer

## Standalone Algorithms

[`algorithms/disaster-management-core.js`](../algorithms/disaster-management-core.js) exports the core geospatial and EBS functions via CommonJS (`module.exports`) so they can be imported and verified in Node.js independently of the browser UI.

## Data Flow

```text
User Input (Map Click / GPS / Scenario Select / Habitation Select)
        │
        ▼
TacticalMapController ──► HazardEngine (PIP + Haversine + Capacity)
        │                         │
        ▼                         ▼
    AppState ◄──────────── Optimal Sanctuary / Zone Tier
        │
        ├──► UIController (HUD, Modals, Tables, Red Alert Popup)
        ├──► SoundEngine (Siren + Speech Synthesis on Red Alert)
        └──► HumanoidAIController (Contextual Voice/Chat Guidance)
```
