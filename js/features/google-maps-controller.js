// ============================================================================
// 9.5 GOOGLE MAPS API & SATELLITE TILE CONTROLLER
// ============================================================================

class GoogleMapsController {
  static init() {
    // 1. Define Leaflet tile layers for Google Maps & CartoDB Dark
    state.baseLayers = {
      google_satellite: L.tileLayer('https://mt{s}.google.com/vt/lyrs=s&x={x}&y={y}&z={z}', {
        subdomains: ['0', '1', '2', '3'],
        maxZoom: 21,
        attribution: '&copy; <a href="https://maps.google.com" target="_blank">Google Maps Satellite</a> | Suraksha Sathan'
      }),
      google_hybrid: L.tileLayer('https://mt{s}.google.com/vt/lyrs=y&x={x}&y={y}&z={z}', {
        subdomains: ['0', '1', '2', '3'],
        maxZoom: 21,
        attribution: '&copy; <a href="https://maps.google.com" target="_blank">Google Maps Hybrid</a> | Suraksha Sathan'
      }),
      google_terrain: L.tileLayer('https://mt{s}.google.com/vt/lyrs=p&x={x}&y={y}&z={z}', {
        subdomains: ['0', '1', '2', '3'],
        maxZoom: 21,
        attribution: '&copy; <a href="https://maps.google.com" target="_blank">Google Maps Terrain</a> | Suraksha Sathan'
      }),
      carto_dark: L.tileLayer('https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png', {
        subdomains: 'abcd',
        maxZoom: 19,
        attribution: '&copy; <a href="https://carto.com/" target="_blank">CARTO Dark</a> | Suraksha Sathan SIH Engine'
      })
    };

    // 2. Add initial active base layer (Default: Google Satellite)
    state.currentBaseLayerKey = state.currentBaseLayerKey || 'google_satellite';
    state.baseLayers[state.currentBaseLayerKey].addTo(state.map);

    // 3. Check for saved Google API Key
    this.loadSavedApiKey();

    // 4. Setup Layer switcher button clicks
    this.bindLayerSwitcher();

    // 5. Setup Modal handlers
    this.bindModalHandlers();
  }

  static switchBaseLayer(layerKey) {
    if (!state.baseLayers[layerKey]) return;

    if (state.baseLayers[state.currentBaseLayerKey]) {
      state.map.removeLayer(state.baseLayers[state.currentBaseLayerKey]);
    }

    state.currentBaseLayerKey = layerKey;
    state.baseLayers[layerKey].addTo(state.map);

    // Ensure overlays remain above the base tile layer
    if (state.layers.zones) state.layers.zones.bringToFront();
    if (state.layers.shelters) state.layers.shelters.bringToFront();
    if (state.layers.habitations) state.layers.habitations.bringToFront();
    if (state.layers.activeRoute) state.layers.activeRoute.bringToFront();

    // Update UI chip active state
    document.querySelectorAll('#googleLayerBtnGroup .btn-toggle-chip').forEach(btn => {
      btn.classList.toggle('active', btn.getAttribute('data-map-layer') === layerKey);
    });

    // Update active layer label in sidebar
    const names = {
      google_satellite: "Google Satellite",
      google_hybrid: "Google Hybrid",
      google_terrain: "Google Terrain",
      carto_dark: "Tactical Dark"
    };
    const labelElem = document.getElementById('activeMapLayerName');
    if (labelElem) {
      labelElem.textContent = names[layerKey] || layerKey;
    }

    SoundEngine.playSuccessTone();
  }

  static bindLayerSwitcher() {
    const chips = document.querySelectorAll('#googleLayerBtnGroup .btn-toggle-chip');
    chips.forEach(chip => {
      chip.onclick = () => {
        const layerKey = chip.getAttribute('data-map-layer');
        if (layerKey) {
          this.switchBaseLayer(layerKey);
        }
      };
    });
  }

  static loadSavedApiKey() {
    const savedKey = localStorage.getItem('suraksha_google_api_key');
    const input = document.getElementById('inputGoogleApiKey');
    const badge = document.getElementById('googleApiKeyBadge');

    if (savedKey) {
      state.googleApiKey = savedKey;
      if (input) input.value = savedKey;
      if (badge) {
        badge.className = "badge badge-green";
        badge.innerHTML = '<i class="fa-solid fa-circle-check"></i> API Key Active';
      }
      this.injectGoogleMapsSdk(savedKey);
    } else {
      if (badge) {
        badge.className = "badge badge-green";
        badge.innerHTML = '<i class="fa-solid fa-satellite"></i> Satellite Online';
      }
    }
  }

  static injectGoogleMapsSdk(key) {
    if (!key || document.getElementById('googleMapsSdkScript')) return;
    const script = document.createElement('script');
    script.id = 'googleMapsSdkScript';
    script.src = `https://maps.googleapis.com/maps/api/js?key=${encodeURIComponent(key)}&libraries=places,geometry`;
    script.async = true;
    script.defer = true;
    script.onload = () => {
      console.log("Google Maps JS API loaded successfully with custom API key.");
    };
    document.head.appendChild(script);
  }

  static bindModalHandlers() {
    const btnOpenTop = document.getElementById('btnGoogleApiKeyTop');
    const btnClose = document.getElementById('btnCloseGoogleApiModal');
    const btnSave = document.getElementById('btnSaveGoogleApiKey');
    const btnReset = document.getElementById('btnResetDefaultKey');
    const btnToggleVis = document.getElementById('btnToggleApiKeyVisibility');
    const keyInput = document.getElementById('inputGoogleApiKey');
    const keyVisIcon = document.getElementById('keyVisIcon');

    if (btnOpenTop) {
      btnOpenTop.onclick = () => this.openModal();
    }

    if (btnClose) {
      btnClose.onclick = () => this.closeModal();
    }

    if (btnToggleVis && keyInput && keyVisIcon) {
      btnToggleVis.onclick = () => {
        if (keyInput.type === 'password') {
          keyInput.type = 'text';
          keyVisIcon.className = 'fa-solid fa-eye-slash';
        } else {
          keyInput.type = 'password';
          keyVisIcon.className = 'fa-solid fa-eye';
        }
      };
    }

    if (btnSave && keyInput) {
      btnSave.onclick = () => {
        const key = keyInput.value.trim();
        if (key) {
          localStorage.setItem('suraksha_google_api_key', key);
          state.googleApiKey = key;
          const badge = document.getElementById('googleApiKeyBadge');
          if (badge) {
            badge.className = "badge badge-green";
            badge.innerHTML = '<i class="fa-solid fa-circle-check"></i> API Key Active';
          }
          this.injectGoogleMapsSdk(key);
          SoundEngine.playSuccessTone();
          alert("✅ Google Maps API Key saved & applied successfully! Google Satellite and Cloud Map services are active.");
          this.closeModal();
        } else {
          alert("Please enter a valid Google Maps API Key or click 'Reset to Default Satellite'.");
        }
      };
    }

    if (btnReset) {
      btnReset.onclick = () => {
        localStorage.removeItem('suraksha_google_api_key');
        state.googleApiKey = "";
        if (keyInput) keyInput.value = "";
        const badge = document.getElementById('googleApiKeyBadge');
        if (badge) {
          badge.className = "badge badge-green";
          badge.innerHTML = '<i class="fa-solid fa-satellite"></i> Satellite Online';
        }
        SoundEngine.playSuccessTone();
        alert("Reset to default high-resolution Google Satellite imagery.");
        this.closeModal();
      };
    }
  }

  static openModal() {
    const modal = document.getElementById('googleApiKeyModal');
    if (modal) modal.classList.add('active');
  }

  static closeModal() {
    const modal = document.getElementById('googleApiKeyModal');
    if (modal) modal.classList.remove('active');
  }

  static getGoogleMapsDirectionsUrl(originLat, originLng, destLat, destLng, mode = 'walking') {
    return `https://www.google.com/maps/dir/?api=1&origin=${originLat},${originLng}&destination=${destLat},${destLng}&travelmode=${mode}`;
  }

  static openGoogleMapsNavigation(originLat, originLng, destLat, destLng) {
    const url = this.getGoogleMapsDirectionsUrl(originLat, originLng, destLat, destLng, 'walking');
    window.open(url, '_blank');
  }
}
