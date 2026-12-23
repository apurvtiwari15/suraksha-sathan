// ============================================================================
// 4. CORE APPLICATION STATE
// ============================================================================

class AppState {
  constructor() {
    this.activeScenarioKey = "flash_flood";
    this.currentScenario = HAZARD_SCENARIOS[this.activeScenarioKey];
    this.map = null;
    this.currentBaseLayerKey = "google_satellite";
    this.baseLayers = {};
    this.googleApiKey = localStorage.getItem('suraksha_google_api_key') || "";
    this.layers = {
      zones: null,
      shelters: null,
      habitations: null,
      activeRoute: null,
      customPin: null
    };
    this.layerVisibility = {
      zones: true,
      shelters: true,
      habitations: true,
      route: true
    };
    this.selectedLocation = null;
    this.audioEnabled = true;
    this.voiceEnabled = true;
    this.audioContext = null;
    this.currentRouteData = null;
    this.isHumanoidSpeaking = false;
  }
}

const state = new AppState();
