// ============================================================================
// 12. GLOBAL APPLICATION INTERFACE (BRIDGING UI & WINDOW SCOPE)
// ============================================================================

window.app = {
  openGoogleApiKeyModal() {
    GoogleMapsController.openModal();
  },

  switchMapLayer(layerKey) {
    GoogleMapsController.switchBaseLayer(layerKey);
  },

  openHumanoidModal() {
    const modal = document.getElementById('humanoidModal');
    if (modal) modal.classList.add('active');
    HumanoidAIController.speakHumanoid("VAJRA AI Disaster Assistant online. How can I assist your evacuation plan?");
  },

  askHumanoid(prompt) {
    HumanoidAIController.processUserQuery(prompt);
  },

  inspectHabitation(habId) {
    const hab = state.currentScenario.habitations.find(h => h.id === habId);
    if (!hab) return;

    document.getElementById('tabMapBtn').click();
    TacticalMapController.handleMapPinDrop(hab.coords[0], hab.coords[1], hab.name, hab);

    if (hab.zone === "RED") {
      UIController.openRedAlertModal();
    }
  },

  triggerRouteToShelter(shelterId) {
    const shelter = state.currentScenario.shelters.find(s => s.id === shelterId);
    if (!shelter) return;

    document.getElementById('tabMapBtn').click();

    const origin = state.selectedLocation || {
      lat: state.currentScenario.center[0],
      lng: state.currentScenario.center[1],
      label: "Selected Origin"
    };

    TacticalMapController.drawEvacuationRoute(origin.lat, origin.lng, origin.label, shelter);
    UIController.expandRouteDrawer();
  },

  showCityHistory(cityKey) {
    UIController.showCityHistoryModal(cityKey);
  },

  loadScenarioFromHistory(scenarioKey) {
    UIController.loadScenarioFromHistory(scenarioKey);
  },

  filterZoneView(zoneType) {
    document.getElementById('tabMapBtn').click();
    const hab = state.currentScenario.habitations.find(h => h.zone === zoneType) || state.currentScenario.habitations[0];
    TacticalMapController.handleMapPinDrop(hab.coords[0], hab.coords[1], hab.name, hab);
    if (zoneType === "RED") {
      UIController.openRedAlertModal();
    }
  }
};

// ============================================================================
// 13. BOOTSTRAP APPLICATION ON DOM CONTENT LOADED
// ============================================================================

document.addEventListener('DOMContentLoaded', () => {
  RadarBackground.init();
  TacticalMapController.init();
  UIController.init();
  HumanoidCanvasRenderer.initAll();
  HumanoidAIController.init();
  console.log("Suraksha Sathan SIH Engine & VAJRA Humanoid AI initialized successfully.");
});
