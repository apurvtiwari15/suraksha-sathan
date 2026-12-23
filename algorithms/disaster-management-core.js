/**
 * ============================================================================
 * SURAKSHA SATHAN (सुरक्षा स्थान) - SIH INNOVATION ARCHITECTURE
 * Core Backend Algorithms & Disaster Management Logic
 * ============================================================================
 * Topic: Intelligent Identification of Hazard-Based Red Zones,
 *        Carrying Capacity Assessment, and Immediate Relocation Needs
 * Target: Smart India Hackathon (SIH) Evaluation
 * ============================================================================
 */

// ============================================================================
// 1. POINT-IN-POLYGON (PIP) RAY-CASTING HAZARD RISK CLASSIFICATION
// ============================================================================

/**
 * Determines whether a given GPS coordinate [lat, lng] falls inside a defined
 * multi-polygon danger perimeter (Jordan Curve Theorem / Ray-Casting Algorithm).
 * 
 * Time Complexity: O(N) where N is the number of polygon vertices.
 * 
 * @param {Array<number>} point - [latitude, longitude] of the user or habitation.
 * @param {Array<Array<number>>} polygon - Array of polygon vertices [[lat1, lng1], ...].
 * @returns {boolean} - True if inside the hazard zone, False otherwise.
 */
function isPointInHazardPolygon(point, polygon) {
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
}

/**
 * 4-Tier Hazard Risk Stratification Engine
 * Evaluates risk percentage and protocol:
 * - Red Zone (100% Imminent Disaster) -> Mandatory Relocation Alert
 * - Orange Zone (75-99% High Risk)   -> Priority Standby for Vulnerable Groups
 * - Yellow Zone (50-74% Advisory)    -> Watch & Resource Storage
 * - Green Zone (<20% Safe Haven)     -> Safe Relocation Destination
 */
function evaluateHazardZone(lat, lng, scenario) {
  const pt = [lat, lng];

  // 1. Red Zone Evaluation
  const redZone = scenario.zones.find(z => z.type === "RED");
  if (redZone && isPointInHazardPolygon(pt, redZone.coords)) {
    return {
      zone: "RED",
      probability: 100,
      protocol: "MANDATORY_IMMEDIATE_RELOCATION",
      severityLevel: "CRITICAL_100",
      description: "Imminent catastrophe detected. Immediate evacuation required."
    };
  }

  // 2. Orange Zone Evaluation
  const orangeZone = scenario.zones.find(z => z.type === "ORANGE");
  if (orangeZone && isPointInHazardPolygon(pt, orangeZone.coords)) {
    return {
      zone: "ORANGE",
      probability: 85,
      protocol: "STANDBY_VULNERABLE_EVACUATION",
      severityLevel: "HIGH_85",
      description: "High hazard threat. Prioritize children and elderly evacuation."
    };
  }

  // 3. Yellow Zone Evaluation
  const yellowZone = scenario.zones.find(z => z.type === "YELLOW");
  if (yellowZone && isPointInHazardPolygon(pt, yellowZone.coords)) {
    return {
      zone: "YELLOW",
      probability: 60,
      protocol: "ADVISORY_MONITOR",
      severityLevel: "MODERATE_60",
      description: "Moderate threat. Monitor emergency bulletins and prepare rations."
    };
  }

  // 4. Green Safe Sanctuary
  return {
    zone: "GREEN",
    probability: 10,
    protocol: "SAFE_SANCTUARY",
    severityLevel: "SAFE_10",
    description: "Designated safe haven. Zero/minimal hazard risk."
  };
}

// ============================================================================
// 2. DYNAMIC CARRYING CAPACITY & OVERFLOW LOAD-BALANCING ALGORITHM
// ============================================================================

/**
 * Calculates spatial distance between two coordinates using the Haversine formula.
 */
function calculateSpatialDistanceKm(lat1, lon1, lat2, lon2) {
  const R = 6371; // Earth radius in km
  const dLat = (lat2 - lat1) * Math.PI / 180;
  const dLon = (lon2 - lon1) * Math.PI / 180;

  const a = Math.sin(dLat / 2) * Math.sin(dLat / 2) +
            Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) *
            Math.sin(dLon / 2) * Math.sin(dLon / 2);

  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return parseFloat((R * c).toFixed(2));
}

/**
 * Real-time Carrying Capacity Assessment with Automated Spillover Redirection.
 * 
 * Prevents dangerous shelter over-crowding (which causes stampedes and resource exhaustion)
 * by checking if occupancy >= 90% or available beds < evacuee population.
 * If true, dynamically reroutes incoming convoys to the next closest safe sanctuary.
 */
function assessCarryingCapacityAndReroute(shelters, evacueeCount, originLat, originLng) {
  // Rank all candidate shelters by distance
  const candidates = shelters.map(s => {
    const distKm = calculateSpatialDistanceKm(originLat, originLng, s.coords[0], s.coords[1]);
    const availableBeds = s.totalCapacity - s.occupiedCapacity;
    const loadPercentage = (s.occupiedCapacity / s.totalCapacity) * 100;

    return {
      id: s.id,
      name: s.name,
      coords: s.coords,
      totalCapacity: s.totalCapacity,
      occupiedCapacity: s.occupiedCapacity,
      availableBeds,
      loadPercentage: parseFloat(loadPercentage.toFixed(1)),
      waterStockLiters: s.waterStockLiters,
      foodRationDays: s.foodRationDays,
      medicalBeds: s.medicalBeds,
      distKm,
      canAccommodate: (availableBeds >= evacueeCount) && (loadPercentage < 90.0)
    };
  }).sort((a, b) => a.distKm - b.distKm);

  // Pick the optimal shelter with surplus capacity
  const optimalShelter = candidates.find(s => s.canAccommodate) || candidates[0];
  const isOverflowRedirected = (optimalShelter.id !== candidates[0].id);

  return {
    assignedShelter: optimalShelter,
    isOverflowRedirected,
    closestCandidate: candidates[0],
    allCandidates: candidates,
    rebalanceStatus: isOverflowRedirected ? "SPILLOVER_REROUTED_TO_SECONDARY_HAVEN" : "PRIMARY_HAVEN_OPTIMAL"
  };
}

// ============================================================================
// 3. EMERGENCY BROADCAST SYSTEM (EBS) VOICE & SIREN SYNTHESIS
// ============================================================================

/**
 * Synthesizes an emergency alarm siren using native Web Audio API oscillators.
 */
function synthesizeEmergencySiren() {
  const AudioCtx = window.AudioContext || window.webkitAudioContext;
  if (!AudioCtx) return;
  const ctx = new AudioCtx();

  const osc1 = ctx.createOscillator();
  const osc2 = ctx.createOscillator();
  const gain = ctx.createGain();

  osc1.type = 'sawtooth';
  osc2.type = 'sine';

  const now = ctx.currentTime;
  osc1.frequency.setValueAtTime(800, now);
  osc1.frequency.exponentialRampToValueAtTime(1200, now + 0.35);
  osc1.frequency.exponentialRampToValueAtTime(800, now + 0.7);

  gain.gain.setValueAtTime(0.01, now);
  gain.gain.linearRampToValueAtTime(0.3, now + 0.1);
  gain.gain.exponentialRampToValueAtTime(0.001, now + 1.5);

  osc1.connect(gain);
  osc2.connect(gain);
  gain.connect(ctx.destination);

  osc1.start(now);
  osc1.stop(now + 1.5);
}

/**
 * Synthesizes spoken emergency alert instructions using Web Speech API.
 */
function synthesizeEmergencySpeech(disasterType, isolationDays, havenName) {
  if (!('speechSynthesis' in window)) return;
  window.speechSynthesis.cancel();

  const text = `Warning! Suraksha Sathan Emergency Red Alert. Threat: ${disasterType}. You are in a mandatory evacuation zone. Immediate relocation required for ${isolationDays} days. Proceed immediately to ${havenName}.`;
  
  const utterance = new SpeechSynthesisUtterance(text);
  utterance.rate = 1.05;
  window.speechSynthesis.speak(utterance);
}

// Export module for testing / Node.js if applicable
if (typeof module !== 'undefined') {
  module.exports = {
    isPointInHazardPolygon,
    evaluateHazardZone,
    calculateSpatialDistanceKm,
    assessCarryingCapacityAndReroute,
    synthesizeEmergencySiren,
    synthesizeEmergencySpeech
  };
}
