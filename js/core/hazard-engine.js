// ============================================================================
// 8. MATHEMATICAL & GEOSPATIAL HAZARD RISK ENGINE
// ============================================================================

class HazardEngine {
  static isPointInPolygon(point, polygon) {
    const [x, y] = point;
    let inside = false;
    for (let i = 0, j = polygon.length - 1; i < polygon.length; j = i++) {
      const [xi, yi] = polygon[i];
      const [xj, yj] = polygon[j];
      const intersect = ((yi > y) !== (yj > y)) &&
        (x < (xj - xi) * (y - yi) / (yj - yi) + xi);
      if (intersect) inside = !inside;
    }
    return inside;
  }

  static calculateDistanceKm(lat1, lon1, lat2, lon2) {
    const R = 6371;
    const dLat = (lat2 - lat1) * Math.PI / 180;
    const dLon = (lon2 - lon1) * Math.PI / 180;
    const a =
      Math.sin(dLat / 2) * Math.sin(dLat / 2) +
      Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) *
      Math.sin(dLon / 2) * Math.sin(dLon / 2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    return R * c;
  }

  static evaluateCoordinate(lat, lng, scenario) {
    const point = [lat, lng];

    const redZone = scenario.zones.find(z => z.type === "RED");
    if (redZone && this.isPointInPolygon(point, redZone.coords)) {
      return {
        zone: "RED",
        probability: 100,
        badgeClass: "badge-red",
        title: "RED ZONE (100% Critical Danger)",
        description: "Catastrophic disaster threat imminent. Immediate mandatory evacuation required.",
        severity: "CRITICAL_100"
      };
    }

    const orangeZone = scenario.zones.find(z => z.type === "ORANGE");
    if (orangeZone && this.isPointInPolygon(point, orangeZone.coords)) {
      return {
        zone: "ORANGE",
        probability: 85,
        badgeClass: "badge-orange",
        title: "ORANGE ZONE (75-99% High Risk)",
        description: "Severe hazard threat. Standby for immediate evacuation; prioritize vulnerable populations.",
        severity: "HIGH_85"
      };
    }

    const yellowZone = scenario.zones.find(z => z.type === "YELLOW");
    if (yellowZone && this.isPointInPolygon(point, yellowZone.coords)) {
      return {
        zone: "YELLOW",
        probability: 60,
        badgeClass: "badge-yellow",
        title: "YELLOW ZONE (50-74% Advisory Alert)",
        description: "Moderate hazard risk. Monitor updates, secure essential resources, remain vigilant.",
        severity: "ADVISORY_60"
      };
    }

    return {
      zone: "GREEN",
      probability: 10,
      badgeClass: "badge-green",
      title: "GREEN ZONE (<20% Safe Sanctuary)",
      description: "Designated Safe Haven. Zero/minimal hazard risk. Suitable for long-term sanctuary & isolation.",
      severity: "SAFE_10"
    };
  }

  static findBestSafeHaven(originLat, originLng, populationToEvacuate = 1) {
    const shelters = state.currentScenario.shelters;
    
    const candidateShelters = shelters.map(s => {
      const distKm = this.calculateDistanceKm(originLat, originLng, s.coords[0], s.coords[1]);
      const availableBeds = s.totalCapacity - s.occupiedCapacity;
      const loadPercent = (s.occupiedCapacity / s.totalCapacity) * 100;
      return {
        ...s,
        distKm: parseFloat(distKm.toFixed(2)),
        availableBeds,
        loadPercent: parseFloat(loadPercent.toFixed(1)),
        canAccommodate: (availableBeds >= populationToEvacuate) && (loadPercent < 95)
      };
    }).sort((a, b) => a.distKm - b.distKm);

    const selected = candidateShelters.find(s => s.canAccommodate) || candidateShelters[0];
    const isOverflowRedirected = selected.id !== candidateShelters[0].id;

    return {
      primaryShelter: selected,
      allCandidates: candidateShelters,
      isOverflowRedirected,
      originalClosest: candidateShelters[0]
    };
  }
}
