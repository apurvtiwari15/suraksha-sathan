// ============================================================================
// 3. SIH JUDGE CODE ARCHIVES
// ============================================================================

const SIH_CODE_ARCHIVES = {
  pip: `// ALGORITHM 1: POINT-IN-POLYGON (PIP) RAY-CASTING HAZARD RISK MATRIX
function isPointInPolygon(point, polygon) {
  const [lat, lng] = point;
  let inside = false;
  for (let i = 0, j = polygon.length - 1; i < polygon.length; j = i++) {
    const [xi, yi] = polygon[i];
    const [xj, yj] = polygon[j];
    const intersect = ((yi > lng) !== (yj > lng)) &&
      (lat < (xj - xi) * (lng - yi) / (yj - yi) + xi);
    if (intersect) inside = !inside;
  }
  return inside;
}`,

  capacity: `// ALGORITHM 2: DYNAMIC CARRYING CAPACITY & OVERFLOW LOAD-BALANCER
function assessCarryingCapacity(shelters, evacueePopulation, originLat, originLng) {
  const rankedShelters = shelters.map(shelter => {
    const dist = calculateHaversineKm(originLat, originLng, shelter.coords[0], shelter.coords[1]);
    const availableBeds = shelter.totalCapacity - shelter.occupiedCapacity;
    const occupancyRatio = (shelter.occupiedCapacity / shelter.totalCapacity);
    return {
      ...shelter,
      distKm: dist,
      availableBeds,
      canAccommodate: (availableBeds >= evacueePopulation) && (occupancyRatio < 0.90)
    };
  }).sort((a, b) => a.distKm - b.distKm);

  const assigned = rankedShelters.find(s => s.canAccommodate) || rankedShelters[0];
  return { assigned, isRerouted: assigned.id !== rankedShelters[0].id };
}`,

  routing: `// ALGORITHM 3: HAVERSINE DISTANCE & CLEAR-CORRIDOR SAFE ROUTING
function calculateHaversineKm(lat1, lon1, lat2, lon2) {
  const R = 6371; // Earth Radius in km
  const dLat = (lat2 - lat1) * Math.PI / 180;
  const dLon = (lon2 - lon1) * Math.PI / 180;
  const a = Math.sin(dLat / 2) * Math.sin(dLat / 2) +
            Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) *
            Math.sin(dLon / 2) * Math.sin(dLon / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return parseFloat((R * c).toFixed(2));
}`,

  google: `// ALGORITHM 4: GOOGLE MAPS API & SATELLITE TILE INTEGRATION ENGINE
class GoogleMapsTileEngine {
  constructor(apiKey = null) {
    this.apiKey = apiKey;
    this.tileLayers = {
      satellite: 'https://mt1.google.com/vt/lyrs=s&x={x}&y={y}&z={z}',
      hybrid: 'https://mt1.google.com/vt/lyrs=y&x={x}&y={y}&z={z}',
      terrain: 'https://mt1.google.com/vt/lyrs=p&x={x}&y={y}&z={z}',
      roadmap: 'https://mt1.google.com/vt/lyrs=m&x={x}&y={y}&z={z}'
    };
  }

  getDeepLinkNavigation(originLat, originLng, destLat, destLng, mode = 'walking') {
    return \`https://www.google.com/maps/dir/?api=1&origin=\${originLat},\${originLng}&destination=\${destLat},\${destLng}&travelmode=\${mode}\`;
  }

  injectGoogleMapsScript(key, callback) {
    if (!key) return;
    const script = document.createElement('script');
    script.src = \`https://maps.googleapis.com/maps/api/js?key=\${encodeURIComponent(key)}&libraries=places,geometry\`;
    script.async = true;
    script.defer = true;
    script.onload = () => { if (callback) callback(); };
    document.head.appendChild(script);
  }
}`,

  broadcast: `// ALGORITHM 5: EBS WEB AUDIO SIREN & SYNTHESIZED SPEECH BROADCAST
function playEmergencySiren(ctx) {
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = 'sawtooth';
  const now = ctx.currentTime;
  osc.frequency.setValueAtTime(800, now);
  osc.frequency.exponentialRampToValueAtTime(1200, now + 0.35);
  osc.frequency.exponentialRampToValueAtTime(800, now + 0.7);
  gain.gain.setValueAtTime(0.01, now);
  gain.gain.linearRampToValueAtTime(0.3, now + 0.1);
  gain.gain.exponentialRampToValueAtTime(0.001, now + 1.5);
  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start(now);
  osc.stop(now + 1.5);
}`
};
