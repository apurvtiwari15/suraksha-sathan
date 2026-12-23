# 🛡️ Suraksha Sathan (सुरक्षा स्थान)

### *Intelligent Identification of Hazard-Based Red Zones, Carrying Capacity Assessment & Immediate Relocation Needs for Vulnerable Habitations*

**Built for Smart India Hackathon (SIH) | Disaster Response & Public Safety Track**

---

## 🎯 Overview

Natural and human-made hazards — flash floods, cloudbursts, landslides, cyclones, and industrial gas leaks — threaten millions of lives in vulnerable habitations across India.

**Suraksha Sathan (सुरक्षा स्थान)** is a modular, zero-build geospatial disaster response and evacuation orchestration dashboard featuring:

1. **Google Maps Satellite & Topographic Engine**
   - Switch between **Google Satellite**, **Google Hybrid (Roads)**, **Google Terrain**, and **CartoDB Dark** tactical layers.
   - Built-in **Google Maps API Key Manager** with dynamic SDK loading and `localStorage` persistence (works out of the box with default tile layers).
   - Direct turn-by-turn **Google Maps App** evacuation deep-links.
2. **🤖 VAJRA AI Humanoid Disaster Defense Assistant**
   - 60 FPS animated cybernetic canvas face with pupil tracking, blinking, and particle dynamics.
   - Web Speech API voice synthesis and Web Audio API emergency siren synthesizer.
   - Interactive triage and evacuation command chat.
3. **4-Tier Hazard Risk Stratification**
   - 🔴 **Red Zone (100% Imminent Disaster)** — Mandatory immediate relocation alert with EBS popup & voice broadcast.
   - 🟠 **Orange Zone (75%–99% High Risk)** — Priority standby evacuation for vulnerable groups.
   - 🟡 **Yellow Zone (50%–74% Advisory)** — Watch & prepare advisory with supply readiness.
   - 🟢 **Green Zone (<20% Safe Sanctuary)** — Audited safe haven with capacity metrics.
4. **Dynamic Carrying Capacity & Overflow Load-Balancing**
   - Evaluates bed occupancy, water stock, food ration days, and medical capacity.
   - Automatically reroutes convoys to the next closest safe sanctuary when primary shelters reach ≥90% load or lack beds.
5. **India Historic Hazard Chronicles**
   - Interactive disaster timelines covering Delhi NCR, Uttarakhand, Wayanad (Kerala), Odisha Coast, Mumbai, Assam, and Himachal Pradesh.
6. **Live GPS Scanner, Code Inspector & Bundle Export**
   - Evaluates browser GPS coordinates in real time against active hazard polygons.
   - Built-in SIH judge algorithm inspector and one-click JSON bundle exporter.

---

## 📁 Project Structure

```text
suraksha-sathan/
├── index.html                            # Main UI, map viewport, HUD, dashboards & modals
├── css/
│   └── style.css                         # Cyber-tactical design system, radar & glassmorphism
├── js/
│   ├── config/
│   │   ├── scenarios.js                  # Multi-hazard scenarios, polygons & shelter datasets
│   │   ├── history.js                    # India historic hazard chronicles database
│   │   └── code-archives.js              # Curated algorithm snippets for SIH judge inspector
│   ├── core/
│   │   ├── state.js                      # Centralized reactive AppState instance
│   │   ├── sound-engine.js               # Web Audio siren & Web Speech broadcast engine
│   │   └── hazard-engine.js              # Point-in-polygon, Haversine & capacity balancer
│   ├── features/
│   │   ├── humanoid-renderer.js          # 60 FPS VAJRA AI humanoid canvas renderer
│   │   ├── humanoid-ai.js                # Conversational triage & voice controller
│   │   ├── radar-background.js           # Ambient tactical radar sweep canvas animation
│   │   ├── google-maps-controller.js     # Google Maps API key manager & base tile switcher
│   │   └── tactical-map-controller.js    # Leaflet tactical map, pins, zones & routing
│   ├── ui/
│   │   └── ui-controller.js              # Sidebar, tabs, modals, alerts, inspector & exporter
│   └── app.js                            # window.app bridge & DOMContentLoaded bootstrap
├── algorithms/
│   └── disaster-management-core.js       # Standalone Node.js-exportable core algorithms
├── docs/
│   └── ARCHITECTURE.md                   # Detailed architecture & data flow documentation
├── .gitignore
└── README.md
```

---

## 🚀 Run Locally

No build tools or package installation required — pure Vanilla HTML5, CSS3, and JavaScript.

```bash
# Option 1: Python 3 HTTP Server (Recommended)
python3 -m http.server 8088

# Option 2: Node.js
npx serve .
```

Then open [http://localhost:8088](http://localhost:8088) in your browser (or double-click `index.html`).

---

## 💻 Core Algorithms (Standalone)

For SIH evaluation or unit testing, the pure algorithms are also packaged separately in [`algorithms/disaster-management-core.js`](algorithms/disaster-management-core.js):

- `isPointInHazardPolygon(point, polygon)` — Ray-Casting Point-in-Polygon classifier ($O(N)$)
- `evaluateHazardZone(lat, lng, scenario)` — 4-tier hazard risk evaluation
- `calculateSpatialDistanceKm(lat1, lon1, lat2, lon2)` — Great-circle Haversine distance
- `assessCarryingCapacityAndReroute(shelters, evacueeCount, originLat, originLng)` — Overflow-safe shelter load balancing
- `synthesizeEmergencySiren()` & `synthesizeEmergencySpeech(...)` — EBS audio/voice alerts

---

## 🗺️ Google Maps API Setup (Optional)

The app works out of the box using default Google Satellite / Hybrid / Terrain tile layers. To load the full Google Maps JavaScript SDK:

1. Click **Google API** in the top bar (or the **Google Maps Engine** card in the sidebar).
2. Enter your Google Cloud Maps API key (`AIzaSy...`).
3. The key is stored locally in your browser's `localStorage` and never committed to git.
