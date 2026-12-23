// ============================================================================
// 10. TACTICAL LEAFLET MAP CONTROLLER
// ============================================================================

class TacticalMapController {
  static init() {
    const initialScenario = state.currentScenario;
    state.map = L.map('tacticalMap', {
      center: initialScenario.center,
      zoom: initialScenario.zoom,
      zoomControl: false
    });

    L.control.zoom({ position: 'topleft' }).addTo(state.map);

    // Initialize Google Maps Controller & Base Tile Layers
    GoogleMapsController.init();

    state.layers.zones = L.layerGroup().addTo(state.map);
    state.layers.shelters = L.layerGroup().addTo(state.map);
    state.layers.habitations = L.layerGroup().addTo(state.map);
    state.layers.activeRoute = L.layerGroup().addTo(state.map);

    state.map.on('click', (e) => {
      this.handleMapPinDrop(e.latlng.lat, e.latlng.lng, "Inspected Map Coordinate");
    });

    this.renderScenarioLayers();
  }

  static renderScenarioLayers() {
    const sc = state.currentScenario;
    state.map.flyTo(sc.center, sc.zoom, { duration: 1.2 });

    state.layers.zones.clearLayers();
    state.layers.shelters.clearLayers();
    state.layers.habitations.clearLayers();
    state.layers.activeRoute.clearLayers();
    if (state.layers.customPin) {
      state.map.removeLayer(state.layers.customPin);
      state.layers.customPin = null;
    }

    const orderedZones = [...sc.zones].reverse();
    orderedZones.forEach(zone => {
      const fillOpacity = zone.type === 'RED' ? 0.38 : (zone.type === 'ORANGE' ? 0.26 : 0.18);
      const weight = zone.type === 'RED' ? 3.5 : 2;
      const dashArray = zone.type === 'RED' ? null : '6, 6';

      const poly = L.polygon(zone.coords, {
        color: zone.color,
        fillColor: zone.color,
        fillOpacity: fillOpacity,
        weight: weight,
        dashArray: dashArray
      }).addTo(state.layers.zones);

      poly.bindPopup(`
        <div style="padding: 6px; font-family: var(--font-body);">
          <strong style="color: ${zone.color}; font-size: 13px;">${zone.name}</strong>
          <p style="font-size: 11px; margin: 4px 0 6px 0; color: #cbd5e1;">Hazard Probability: <strong>${zone.probability}%</strong></p>
          <span style="font-size: 10px; background: rgba(255,255,255,0.1); padding: 2px 6px; border-radius: 4px;">Suraksha Sathan Zone Layer</span>
        </div>
      `);
    });

    sc.shelters.forEach(shelter => {
      const availableBeds = shelter.totalCapacity - shelter.occupiedCapacity;
      const loadPercent = Math.round((shelter.occupiedCapacity / shelter.totalCapacity) * 100);

      const shelterIcon = L.divIcon({
        className: 'custom-leaflet-icon',
        html: `
          <div class="custom-map-pin pin-safe" style="width: 36px; height: 36px;">
            <i class="fa-solid fa-shield-heart"></i>
          </div>
        `,
        iconSize: [36, 36],
        iconAnchor: [18, 18]
      });

      const marker = L.marker(shelter.coords, { icon: shelterIcon }).addTo(state.layers.shelters);
      marker.bindPopup(`
        <div style="padding: 8px; width: 220px; font-family: var(--font-body);">
          <div style="font-size: 11px; font-weight: 700; color: #34d399; text-transform: uppercase;">
            <i class="fa-solid fa-shield-check"></i> Designated Safe Sanctuary
          </div>
          <strong style="font-size: 14px; color: #fff; display: block; margin: 2px 0 4px 0;">${shelter.name}</strong>
          <div style="font-size: 11px; color: #94a3b8; margin-bottom: 6px;">Elevation: ${shelter.elevation}</div>
          <div style="background: rgba(0,0,0,0.3); padding: 6px; border-radius: 6px; font-size: 11px; margin-bottom: 8px;">
            <div>Capacity Load: <strong>${loadPercent}%</strong></div>
            <div style="color: #6ee7b7;">Available Beds: <strong>${availableBeds.toLocaleString()}</strong></div>
          </div>
          <button onclick="window.app.triggerRouteToShelter('${shelter.id}')" style="width: 100%; padding: 6px; background: #059669; color: #fff; border: none; border-radius: 4px; font-weight: 600; cursor: pointer; font-size: 11px;">
            <i class="fa-solid fa-route"></i> Route From Target Pin
          </button>
        </div>
      `);
    });

    sc.habitations.forEach(hab => {
      const isRed = hab.zone === "RED";
      const pinClass = isRed ? "pin-danger" : (hab.zone === "ORANGE" ? "pin-orange" : "pin-village");
      const iconFa = isRed ? "fa-house-fire" : "fa-house-chimney-crack";

      const habIcon = L.divIcon({
        className: 'custom-leaflet-icon',
        html: `
          <div class="custom-map-pin ${pinClass}" style="width: 32px; height: 32px;">
            <i class="fa-solid ${iconFa}"></i>
          </div>
        `,
        iconSize: [32, 32],
        iconAnchor: [16, 16]
      });

      const marker = L.marker(hab.coords, { icon: habIcon }).addTo(state.layers.habitations);
      marker.bindPopup(`
        <div style="padding: 8px; width: 230px; font-family: var(--font-body);">
          <div style="font-size: 10px; font-weight: 800; color: ${isRed ? '#f87171' : '#fb923c'}; text-transform: uppercase;">
            <i class="fa-solid fa-triangle-exclamation"></i> ${hab.zone} ZONE HABITATION
          </div>
          <strong style="font-size: 14px; color: #fff; display: block; margin: 2px 0 4px 0;">${hab.name}</strong>
          <div style="font-size: 11px; color: #cbd5e1; margin-bottom: 6px;">
            Population: <strong>${hab.population.toLocaleString()}</strong> (${hab.elderlyCount} elderly, ${hab.childrenCount} kids)
          </div>
          <button onclick="window.app.inspectHabitation('${hab.id}')" style="width: 100%; padding: 6px; background: ${isRed ? '#dc2626' : '#2563eb'}; color: #fff; border: none; border-radius: 4px; font-weight: 600; cursor: pointer; font-size: 11px;">
            <i class="fa-solid fa-triangle-exclamation"></i> Assess &amp; Evacuate
          </button>
        </div>
      `);
    });

    const firstRedHab = sc.habitations.find(h => h.zone === "RED") || sc.habitations[0];
    if (firstRedHab) {
      this.handleMapPinDrop(firstRedHab.coords[0], firstRedHab.coords[1], firstRedHab.name, firstRedHab);
    }
  }

  static handleMapPinDrop(lat, lng, label = "Inspected Coordinate", habitationData = null) {
    const sc = state.currentScenario;
    const assessment = HazardEngine.evaluateCoordinate(lat, lng, sc);
    const havenResult = HazardEngine.findBestSafeHaven(lat, lng, habitationData ? habitationData.population : 1);
    const nearestHaven = havenResult.primaryShelter;

    state.selectedLocation = {
      lat,
      lng,
      label,
      assessment,
      havenResult,
      habitationData
    };

    if (state.layers.customPin) {
      state.map.removeLayer(state.layers.customPin);
    }

    const pinHtml = `
      <div class="custom-map-pin ${assessment.zone === 'RED' ? 'pin-danger' : 'pin-safe'}" style="width: 38px; height: 38px; border: 3px solid #fff;">
        <i class="fa-solid fa-location-crosshairs"></i>
      </div>
    `;

    state.layers.customPin = L.marker([lat, lng], {
      icon: L.divIcon({
        className: 'custom-leaflet-icon',
        html: pinHtml,
        iconSize: [38, 38],
        iconAnchor: [19, 19]
      })
    }).addTo(state.map);

    this.updateHUDCard(label, lat, lng, assessment, nearestHaven);
    this.drawEvacuationRoute(lat, lng, label, nearestHaven, havenResult.isOverflowRedirected);
  }

  static updateHUDCard(name, lat, lng, assessment, nearestHaven) {
    const hudLocName = document.getElementById('hudLocName');
    const hudLocCoords = document.getElementById('hudLocCoords');
    const hudLocProb = document.getElementById('hudLocProb');
    const hudNearestSafeHaven = document.getElementById('hudNearestSafeHaven');
    const hudZoneBadge = document.getElementById('hudZoneBadge');
    const btnTriggerAlert = document.getElementById('btnTriggerAlertFromHud');
    const btnNavigate = document.getElementById('btnNavigateFromHud');
    const btnViewHistory = document.getElementById('btnViewHistoryFromHud');

    hudLocName.textContent = name;
    hudLocCoords.textContent = `${lat.toFixed(4)}° N, ${lng.toFixed(4)}° E`;
    hudLocProb.textContent = `${assessment.probability}% (${assessment.zone} Zone)`;
    hudNearestSafeHaven.textContent = `${nearestHaven.name} (${nearestHaven.distKm} km)`;

    hudZoneBadge.className = `hud-badge ${assessment.badgeClass}`;
    hudZoneBadge.textContent = `${assessment.zone} ZONE (${assessment.probability}%)`;

    btnNavigate.style.display = 'inline-flex';
    btnViewHistory.style.display = 'inline-flex';

    btnViewHistory.onclick = () => {
      document.getElementById('tabHistoryBtn').click();
    };

    if (assessment.zone === "RED") {
      btnTriggerAlert.style.display = 'inline-flex';
      btnTriggerAlert.onclick = () => {
        UIController.openRedAlertModal();
      };
    } else {
      btnTriggerAlert.style.display = 'none';
    }

    btnNavigate.onclick = () => {
      this.drawEvacuationRoute(lat, lng, name, nearestHaven);
      UIController.expandRouteDrawer();
    };
  }

  static drawEvacuationRoute(originLat, originLng, originName, haven, isOverflow = false) {
    state.layers.activeRoute.clearLayers();

    const destLat = haven.coords[0];
    const destLng = haven.coords[1];

    const midLat = (originLat + destLat) / 2 + 0.006;
    const midLng = (originLng + destLng) / 2 - 0.005;

    const routeWaypoints = [
      [originLat, originLng],
      [midLat, midLng],
      [destLat, destLng]
    ];

    const routeLine = L.polyline(routeWaypoints, {
      color: isOverflow ? '#f59e0b' : '#10b981',
      weight: 5,
      opacity: 0.9,
      dashArray: '8, 8',
      lineCap: 'round'
    }).addTo(state.layers.activeRoute);

    state.map.fitBounds(routeLine.getBounds(), { padding: [80, 80] });

    const distanceKm = HazardEngine.calculateDistanceKm(originLat, originLng, destLat, destLng);
    const walkMinutes = Math.round((distanceKm / 4.2) * 60);
    const driveMinutes = Math.max(4, Math.round((distanceKm / 28) * 60));

    state.currentRouteData = {
      originName,
      havenName: haven.name,
      distanceKm: distanceKm.toFixed(2),
      walkMinutes,
      driveMinutes,
      haven,
      isOverflow
    };

    this.updateRouteDrawerUI(state.currentRouteData);
  }

  static updateRouteDrawerUI(route) {
    const routeOriginName = document.getElementById('routeOriginName');
    const routeDestName = document.getElementById('routeDestName');
    const routeDistanceVal = document.getElementById('routeDistanceVal');
    const routeWalkEta = document.getElementById('routeWalkEta');
    const routeDriveEta = document.getElementById('routeDriveEta');
    const routeStepsList = document.getElementById('routeStepsList');
    const drawerShelterSummary = document.getElementById('drawerShelterSummary');

    routeOriginName.textContent = route.originName;
    routeDestName.textContent = route.havenName;
    routeDistanceVal.textContent = `${route.distanceKm} km`;
    routeWalkEta.textContent = `${route.walkMinutes} min`;
    routeDriveEta.textContent = `${route.driveMinutes} min`;

    routeStepsList.innerHTML = `
      <div class="route-step-item">
        <span class="step-num"><i class="fa-solid fa-circle-dot"></i> STEP 1:</span>
        <span class="step-text">Depart immediately from <strong>${route.originName}</strong>. Avoid low-elevation inundation runoff channels.</span>
      </div>
      <div class="route-step-item">
        <span class="step-num"><i class="fa-solid fa-arrow-turn-up"></i> STEP 2:</span>
        <span class="step-text">Ascend along designated fortified Ridge Highway (Corridor Alpha-3). Keep emergency kits and whistles ready.</span>
      </div>
      <div class="route-step-item">
        <span class="step-num"><i class="fa-solid fa-shield-check"></i> STEP 3:</span>
        <span class="step-text">Arrive at <strong>${route.havenName}</strong> check-in gate. Present offline QR pass for instant bed allocation.</span>
      </div>
    `;

    const availableBeds = route.haven.totalCapacity - route.haven.occupiedCapacity;
    drawerShelterSummary.innerHTML = `
      <div class="arrival-title">
        <i class="fa-solid fa-hospital-user"></i> Destination: ${route.haven.name}
      </div>
      <div style="font-size: 11px; color: #cbd5e1; display: grid; grid-template-columns: 1fr 1fr; gap: 6px;">
        <div>Available Beds: <strong class="text-green">${availableBeds.toLocaleString()}</strong></div>
        <div>Drinking Water: <strong>${route.haven.waterStockLiters.toLocaleString()} L</strong></div>
        <div>Food Supplies: <strong>${route.haven.foodRationDays} Days</strong></div>
        <div>Medical Station: <strong>Active (${route.haven.medicalBeds} beds)</strong></div>
      </div>
      ${route.isOverflow ? `
        <div style="background: rgba(245, 158, 11, 0.15); border: 1px solid rgba(245, 158, 11, 0.4); padding: 6px 10px; border-radius: 6px; font-size: 11px; color: #fbbf24; margin-top: 4px;">
          <i class="fa-solid fa-arrows-split-up-and-left"></i> Dynamic Load-Balancing Active: Primary shelter near capacity; route adjusted to optimal high-capacity sanctuary.
        </div>
      ` : ''}
    `;
  }
}
