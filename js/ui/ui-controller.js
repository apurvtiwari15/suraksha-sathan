// ============================================================================
// 11. UI & NOTIFICATION CONTROLLER
// ============================================================================

class UIController {
  static init() {
    this.setupClock();
    this.setupScenarioSelector();
    this.setupHabitationSelector();
    this.setupEventListeners();
    this.renderCarryingCapacityDashboard();
    this.renderRelocationDashboard();
    this.renderIndiaHistoryCards();
    this.setupCodeInspector();

    setTimeout(() => {
      this.promptLocationAccess();
    }, 600);
  }

  static setupClock() {
    const updateTime = () => {
      const now = new Date();
      const timeStr = now.toLocaleTimeString('en-IN', { hour12: true, hour: '2-digit', minute: '2-digit', second: '2-digit' });
      const clockElem = document.getElementById('liveClock');
      if (clockElem) clockElem.textContent = `${timeStr} IST`;
    };
    updateTime();
    setInterval(updateTime, 1000);
  }

  static promptLocationAccess() {
    const modal = document.getElementById('locationPromptModal');
    if (modal) modal.classList.add('active');

    document.getElementById('btnAllowLocation').onclick = () => {
      modal.classList.remove('active');
      this.requestUserLocation(true);
    };

    document.getElementById('btnSimulateLocation').onclick = () => {
      modal.classList.remove('active');
      const hab = state.currentScenario.habitations[0];
      TacticalMapController.handleMapPinDrop(hab.coords[0], hab.coords[1], hab.name, hab);
      setTimeout(() => this.openRedAlertModal(), 400);
    };
  }

  static requestUserLocation(autoTriggerAlert = false) {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (pos) => {
          const lat = pos.coords.latitude;
          const lng = pos.coords.longitude;
          TacticalMapController.handleMapPinDrop(lat, lng, "User GPS Live Position");
          SoundEngine.playSuccessTone();

          if (autoTriggerAlert && state.selectedLocation && state.selectedLocation.assessment.zone === "RED") {
            this.openRedAlertModal();
          }
        },
        (err) => {
          const hab = state.currentScenario.habitations[0];
          TacticalMapController.handleMapPinDrop(hab.coords[0], hab.coords[1], hab.name, hab);
          if (autoTriggerAlert) {
            setTimeout(() => this.openRedAlertModal(), 400);
          }
        }
      );
    } else {
      const hab = state.currentScenario.habitations[0];
      TacticalMapController.handleMapPinDrop(hab.coords[0], hab.coords[1], hab.name, hab);
      if (autoTriggerAlert) {
        setTimeout(() => this.openRedAlertModal(), 400);
      }
    }
  }

  static setupScenarioSelector() {
    const select = document.getElementById('scenarioSelect');
    const badge = document.getElementById('activeScenarioBadge');
    const topHazardName = document.getElementById('topHazardName');
    const topHazardRegion = document.getElementById('topHazardRegion');
    const tickerText = document.getElementById('tickerText');

    select.addEventListener('change', (e) => {
      const key = e.target.value;
      state.activeScenarioKey = key;
      state.currentScenario = HAZARD_SCENARIOS[key];

      badge.textContent = `Active: ${state.currentScenario.name.split(' ')[0]}`;
      topHazardName.textContent = state.currentScenario.name;
      topHazardRegion.textContent = `Sector: ${state.currentScenario.sector}`;
      tickerText.textContent = `HAZARD ALERT [${state.currentScenario.name.toUpperCase()}]: Active surveillance in ${state.currentScenario.sector}. Safe Relocation Sanctuaries online.`;

      this.populateHabitationDropdown();
      TacticalMapController.renderScenarioLayers();
      this.renderCarryingCapacityDashboard();
      this.renderRelocationDashboard();

      SoundEngine.playSuccessTone();
    });

    this.populateHabitationDropdown();
  }

  static populateHabitationDropdown() {
    const habSelect = document.getElementById('habitationSelect');
    habSelect.innerHTML = '<option value="">-- Choose Habitation to Test --</option>';

    state.currentScenario.habitations.forEach(hab => {
      const opt = document.createElement('option');
      opt.value = hab.id;
      opt.textContent = `${hab.zone === 'RED' ? '🔴' : (hab.zone === 'ORANGE' ? '🟠' : '🟢')} ${hab.name} (${hab.population} residents)`;
      habSelect.appendChild(opt);
    });

    habSelect.onchange = (e) => {
      const habId = e.target.value;
      if (habId) {
        window.app.inspectHabitation(habId);
      }
    };
  }

  static setupHabitationSelector() {
    document.getElementById('btnAssessPin').onclick = () => {
      if (state.selectedLocation) {
        if (state.selectedLocation.assessment.zone === "RED") {
          this.openRedAlertModal();
        } else {
          TacticalMapController.drawEvacuationRoute(
            state.selectedLocation.lat,
            state.selectedLocation.lng,
            state.selectedLocation.label,
            state.selectedLocation.havenResult.primaryShelter
          );
          this.expandRouteDrawer();
        }
      } else {
        alert("Please click anywhere on the tactical map or select a habitation first.");
      }
    };

    document.getElementById('btnLiveGps').onclick = () => {
      this.requestUserLocation(true);
    };

    document.getElementById('btnQuickPromptGps').onclick = () => {
      this.requestUserLocation(true);
    };

    document.getElementById('btnOpenHumanoidTop').onclick = () => {
      window.app.openHumanoidModal();
    };
  }

  static setupEventListeners() {
    document.querySelectorAll('.view-tab').forEach(tab => {
      tab.addEventListener('click', () => {
        document.querySelectorAll('.view-tab').forEach(t => t.classList.remove('active'));
        document.querySelectorAll('.tab-pane').forEach(p => p.classList.remove('active'));

        tab.classList.add('active');
        const targetId = tab.getAttribute('data-tab');
        const pane = document.getElementById(targetId);
        if (pane) pane.classList.add('active');

        if (targetId === 'map-tab' && state.map) {
          setTimeout(() => state.map.invalidateSize(), 150);
        }
      });
    });

    const sidebarToggleBtn = document.getElementById('sidebarToggleBtn');
    const sidebar = document.getElementById('sidebar');
    if (sidebarToggleBtn && sidebar) {
      sidebarToggleBtn.onclick = () => sidebar.classList.toggle('open');
    }

    const btnAudio = document.getElementById('btnAudioToggle');
    const btnVoice = document.getElementById('btnVoiceToggle');
    const audioIcon = document.getElementById('audioIcon');
    const voiceIcon = document.getElementById('voiceIcon');
    const audioStatusText = document.getElementById('audioStatusText');

    btnAudio.onclick = () => {
      state.audioEnabled = !state.audioEnabled;
      audioIcon.className = state.audioEnabled ? "fa-solid fa-volume-high" : "fa-solid fa-volume-xmark";
      audioStatusText.textContent = `Siren: ${state.audioEnabled ? 'ON' : 'OFF'} | Voice: ${state.voiceEnabled ? 'ON' : 'OFF'}`;
      if (state.audioEnabled) SoundEngine.playSuccessTone();
    };

    btnVoice.onclick = () => {
      state.voiceEnabled = !state.voiceEnabled;
      voiceIcon.className = state.voiceEnabled ? "fa-solid fa-comment-dots" : "fa-solid fa-comment-slash";
      audioStatusText.textContent = `Siren: ${state.audioEnabled ? 'ON' : 'OFF'} | Voice: ${state.voiceEnabled ? 'ON' : 'OFF'}`;
    };

    document.getElementById('btnMassAlert').onclick = () => this.openRedAlertModal();
    document.getElementById('btnSosDirect').onclick = () => this.openRedAlertModal();

    document.getElementById('btnResetView').onclick = () => TacticalMapController.renderScenarioLayers();
    document.getElementById('btnSimulateStep').onclick = () => this.simulateDisasterStep();

    this.setupLayerToggles();

    const drawerHandle = document.getElementById('drawerHandle');
    const routeDrawer = document.getElementById('routeDrawer');
    const btnCloseRouteDrawer = document.getElementById('btnCloseRouteDrawer');

    drawerHandle.onclick = (e) => {
      if (e.target.closest('#btnCloseRouteDrawer')) return;
      routeDrawer.classList.toggle('expanded');
    };

    btnCloseRouteDrawer.onclick = () => routeDrawer.classList.remove('expanded');

    document.getElementById('btnCloseRedAlert').onclick = () => this.closeRedAlertModal();
    document.getElementById('btnModalViewMaps').onclick = () => {
      this.closeRedAlertModal();
      document.getElementById('tabMapBtn').click();
      this.expandRouteDrawer();
    };

    const btnGoogleMapsNav = document.getElementById('btnModalOpenGoogleMaps');
    if (btnGoogleMapsNav) {
      btnGoogleMapsNav.onclick = () => {
        const sc = state.currentScenario;
        const target = state.selectedLocation || {
          lat: sc.center[0],
          lng: sc.center[1],
          havenResult: HazardEngine.findBestSafeHaven(sc.center[0], sc.center[1])
        };
        const haven = target.havenResult.primaryShelter;
        GoogleMapsController.openGoogleMapsNavigation(target.lat, target.lng, haven.coords[0], haven.coords[1]);
      };
    }

    document.getElementById('btnModalDownloadPass').onclick = () => this.openEvacPassModal();
    document.getElementById('btnModalReplayVoice').onclick = () => {
      const sc = state.currentScenario;
      const targetLoc = state.selectedLocation || {};
      const haven = (targetLoc.havenResult && targetLoc.havenResult.primaryShelter) || sc.shelters[0];
      SoundEngine.speakEmergencyAlert(sc.disasterType, sc.isolationDays, haven.name);
    };

    document.getElementById('btnClosePassModal').onclick = () => {
      document.getElementById('evacPassModal').classList.remove('active');
    };

    document.getElementById('btnCloseCityHistory').onclick = () => {
      document.getElementById('cityHistoryModal').classList.remove('active');
    };

    document.getElementById('btnInspectCode').onclick = () => {
      document.getElementById('codeInspectorModal').classList.add('active');
    };
    document.getElementById('btnCloseCodeInspector').onclick = () => {
      document.getElementById('codeInspectorModal').classList.remove('active');
    };

    document.getElementById('btnCloseHumanoidModal').onclick = () => {
      document.getElementById('humanoidModal').classList.remove('active');
    };

    document.getElementById('btnExportProject').onclick = () => {
      this.exportProjectBundle();
    };

    const citySearch = document.getElementById('citySearchInput');
    if (citySearch) {
      citySearch.addEventListener('input', (e) => {
        this.filterCityHistoryCards(e.target.value.toLowerCase());
      });
    }

    document.getElementById('btnDispatchAll').onclick = () => this.dispatchAllEvacuations();
  }

  static setupLayerToggles() {
    const toggleBtn = (btnId, layerKey) => {
      const btn = document.getElementById(btnId);
      if (!btn) return;
      btn.onclick = () => {
        state.layerVisibility[layerKey] = !state.layerVisibility[layerKey];
        btn.classList.toggle('active', state.layerVisibility[layerKey]);
        if (state.layers[layerKey]) {
          if (state.layerVisibility[layerKey]) {
            state.map.addLayer(state.layers[layerKey]);
          } else {
            state.map.removeLayer(state.layers[layerKey]);
          }
        }
      };
    };

    toggleBtn('btnToggleZones', 'zones');
    toggleBtn('btnToggleShelters', 'shelters');
    toggleBtn('btnToggleVillages', 'habitations');
    toggleBtn('btnToggleRoute', 'activeRoute');
  }

  static expandRouteDrawer() {
    const routeDrawer = document.getElementById('routeDrawer');
    if (routeDrawer) {
      routeDrawer.classList.add('expanded');
    }
  }

  // ==========================================================================
  // RED ALERT EMERGENCY POP-UP NOTIFICATION MODAL
  // ==========================================================================
  static openRedAlertModal() {
    const modal = document.getElementById('redAlertModal');
    const sc = state.currentScenario;
    const target = state.selectedLocation || {
      lat: sc.center[0],
      lng: sc.center[1],
      label: sc.habitations[0].name,
      assessment: { zone: "RED", probability: 100 },
      havenResult: HazardEngine.findBestSafeHaven(sc.center[0], sc.center[1])
    };

    const haven = target.havenResult.primaryShelter;

    const now = new Date();
    const days = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
    const months = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];

    const dayName = days[now.getDay()];
    const dateNum = now.getDate();
    const monthName = months[now.getMonth()];
    const yearNum = now.getFullYear();
    const fullDateString = `${dayName}, ${dateNum} ${monthName} ${yearNum}`;
    const fullTimeString = now.toLocaleTimeString('en-IN', { hour12: true, hour: '2-digit', minute: '2-digit', second: '2-digit' }) + ' IST';

    const endDate = new Date(now.getTime() + (sc.isolationDays * 24 * 60 * 60 * 1000));
    const endStr = `${endDate.getDate()} ${months[endDate.getMonth()]} ${endDate.getFullYear()}`;

    document.getElementById('modalHazardProb').textContent = `${target.assessment.probability}%`;
    document.getElementById('modalDisasterType').textContent = sc.disasterType;
    document.getElementById('modalFullDate').textContent = fullDateString;
    document.getElementById('modalFullTime').textContent = fullTimeString;
    document.getElementById('modalCoordinates').textContent = `${target.lat.toFixed(4)}° N, ${target.lng.toFixed(4)}° E`;
    document.getElementById('modalLocationSector').textContent = `${target.label} (${sc.sector})`;
    
    document.getElementById('modalIsolationDuration').innerHTML = `
      <strong>${sc.isolationDays} Days Mandatory Sanctuary</strong> (From ${dateNum} ${monthName} to ${endStr} until Green Zone Clearance)
    `;

    document.getElementById('modalHavenName').textContent = haven.name;
    document.getElementById('modalHavenAddress').textContent = `${haven.elevation} • Water, Food & Medical First-Aid Equipped`;
    document.getElementById('modalHavenCapacityStatus').textContent = `Beds Available: ${(haven.totalCapacity - haven.occupiedCapacity).toLocaleString()} / ${haven.totalCapacity.toLocaleString()}`;
    document.getElementById('modalHavenDistance').textContent = `${haven.distKm} km`;
    document.getElementById('modalHavenEta').textContent = `${Math.round((haven.distKm / 4.2) * 60)} min`;

    modal.classList.add('active');

    SoundEngine.playEmergencySiren();
    setTimeout(() => {
      SoundEngine.speakEmergencyAlert(sc.disasterType, sc.isolationDays, haven.name);
    }, 500);
  }

  static closeRedAlertModal() {
    const modal = document.getElementById('redAlertModal');
    modal.classList.remove('active');
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
  }

  static openEvacPassModal() {
    const passModal = document.getElementById('evacPassModal');
    const sc = state.currentScenario;
    const target = state.selectedLocation || {
      label: sc.habitations[0].name,
      havenResult: HazardEngine.findBestSafeHaven(sc.center[0], sc.center[1])
    };

    document.getElementById('passLocVal').textContent = target.label;
    document.getElementById('passHavenVal').textContent = target.havenResult.primaryShelter.name;
    document.getElementById('passPeriodVal').textContent = `${sc.isolationDays} Days (Active Emergency Period)`;

    passModal.classList.add('active');
  }

  static renderIndiaHistoryCards() {
    const grid = document.getElementById('historyCardsGrid');
    if (!grid) return;

    grid.innerHTML = '';

    Object.keys(INDIA_HAZARD_HISTORY).forEach(key => {
      const data = INDIA_HAZARD_HISTORY[key];
      const card = document.createElement('div');
      card.className = 'history-city-card';
      card.setAttribute('data-city-key', key);

      const eventsHtml = data.events.map(ev => `
        <div class="timeline-mini-box">
          <div class="timeline-year"><i class="fa-solid fa-calendar-day"></i> ${ev.year}</div>
          <div class="timeline-event-title">${ev.title}</div>
          <div class="timeline-event-desc">${ev.desc}</div>
        </div>
      `).join('');

      card.innerHTML = `
        <div class="history-card-header">
          <div>
            <h3 class="history-city-name">${data.city}</h3>
            <span class="history-city-tag"><i class="fa-solid fa-shield-virus"></i> ${data.vulnerability}</span>
          </div>
          <button class="btn btn-secondary btn-sm" onclick="window.app.showCityHistory('${key}')">
            <i class="fa-solid fa-clock-rotate-left"></i> Full Timeline
          </button>
        </div>
        <div style="display: flex; flex-direction: column; gap: 8px;">
          ${eventsHtml}
        </div>
        <button class="btn btn-primary btn-sm btn-block" onclick="window.app.loadScenarioFromHistory('${data.scenarioKey || 'flash_flood'}')">
          <i class="fa-solid fa-map-location-dot"></i> Inspect on Tactical Map
        </button>
      `;

      grid.appendChild(card);
    });
  }

  static filterCityHistoryCards(query) {
    document.querySelectorAll('.history-city-card').forEach(card => {
      const text = card.textContent.toLowerCase();
      card.style.display = text.includes(query) ? 'flex' : 'none';
    });
  }

  static showCityHistoryModal(cityKey) {
    const data = INDIA_HAZARD_HISTORY[cityKey];
    if (!data) return;

    const modal = document.getElementById('cityHistoryModal');
    const title = document.getElementById('histCityTitle');
    const vuln = document.getElementById('histCityVulnerability');
    const body = document.getElementById('cityHistoryBody');
    const btnLoad = document.getElementById('btnLoadCityOnMap');

    title.textContent = `📍 ${data.city} - Hazard Chronicle`;
    vuln.textContent = data.vulnerability;

    body.innerHTML = data.events.map(ev => `
      <div class="history-timeline-event ${ev.severity === 'CRITICAL' ? 'event-critical' : 'event-major'}">
        <div class="event-header">
          <span class="event-badge">${ev.severity} HAZARD EVENT</span>
          <span class="event-date">${ev.year}</span>
        </div>
        <h3 class="event-title">${ev.title}</h3>
        <p class="event-description">${ev.desc}</p>
        <div class="event-impact"><strong>Key Impact:</strong> ${ev.impact}</div>
      </div>
    `).join('');

    btnLoad.onclick = () => {
      modal.classList.remove('active');
      this.loadScenarioFromHistory(data.scenarioKey || 'flash_flood');
    };

    modal.classList.add('active');
    SoundEngine.playSuccessTone();
  }

  static loadScenarioFromHistory(scenarioKey) {
    const select = document.getElementById('scenarioSelect');
    if (select) {
      select.value = scenarioKey;
      select.dispatchEvent(new Event('change'));
    }
    document.getElementById('tabMapBtn').click();
  }

  static setupCodeInspector() {
    const codeSnippetElem = document.getElementById('codeSnippetContent');
    const tabs = document.querySelectorAll('.code-tab');

    const loadSnippet = (key) => {
      if (SIH_CODE_ARCHIVES[key]) {
        codeSnippetElem.textContent = SIH_CODE_ARCHIVES[key];
      }
    };

    tabs.forEach(tab => {
      tab.onclick = () => {
        tabs.forEach(t => t.classList.remove('active'));
        tab.classList.add('active');
        loadSnippet(tab.getAttribute('data-snippet'));
      };
    });

    loadSnippet('pip');

    document.getElementById('btnCopyCode').onclick = () => {
      navigator.clipboard.writeText(codeSnippetElem.textContent).then(() => {
        alert("Algorithm code copied to clipboard!");
      });
    };
  }

  static exportProjectBundle() {
    const exportData = {
      project: "Suraksha Sathan (सुरक्षा स्थान)",
      edition: "Smart India Hackathon (SIH) Innovation Prototype",
      assistant: "VAJRA AI Humanoid",
      version: "3.0.0",
      timestamp: new Date().toISOString(),
      activeScenario: state.currentScenario,
      allScenarios: HAZARD_SCENARIOS,
      indiaHazardHistory: INDIA_HAZARD_HISTORY,
      algorithms: SIH_CODE_ARCHIVES
    };

    const blob = new Blob([JSON.stringify(exportData, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `Suraksha_Sathan_SIH_Project_Data_${Date.now()}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    SoundEngine.playSuccessTone();
    alert("Suraksha Sathan SIH Project Data Package exported successfully!");
  }

  static renderCarryingCapacityDashboard() {
    const shelters = state.currentScenario.shelters;
    const grid = document.getElementById('sheltersGrid');
    if (!grid) return;

    let totalCap = 0;
    let totalOcc = 0;

    grid.innerHTML = '';

    shelters.forEach(s => {
      totalCap += s.totalCapacity;
      totalOcc += s.occupiedCapacity;

      const avail = s.totalCapacity - s.occupiedCapacity;
      const loadPercent = Math.round((s.occupiedCapacity / s.totalCapacity) * 100);

      let statusPillClass = "badge-green";
      let statusText = "Optimal Capacity";
      let cardClass = "";
      let fillClass = "fill-green";

      if (loadPercent >= 90) {
        statusPillClass = "badge-red";
        statusText = "CRITICAL / OVERFLOW";
        cardClass = "overflow";
        fillClass = "fill-red";
      } else if (loadPercent >= 70) {
        statusPillClass = "badge-orange";
        statusText = "NEAR CAPACITY";
        cardClass = "near-full";
        fillClass = "fill-orange";
      }

      const card = document.createElement('div');
      card.className = `shelter-card ${cardClass}`;
      card.innerHTML = `
        <div class="shelter-card-header">
          <div>
            <h3 class="shelter-name">${s.name}</h3>
            <span class="shelter-location"><i class="fa-solid fa-mountain"></i> ${s.elevation}</span>
          </div>
          <span class="shelter-status-pill ${statusPillClass}">${statusText}</span>
        </div>

        <div class="occupancy-section">
          <div class="occupancy-labels">
            <span>Occupancy Load: <strong>${loadPercent}%</strong></span>
            <span><strong>${s.occupiedCapacity.toLocaleString()}</strong> / ${s.totalCapacity.toLocaleString()} Beds</span>
          </div>
          <div class="progress-track">
            <div class="progress-fill ${fillClass}" style="width: ${loadPercent}%;"></div>
          </div>
          <div style="font-size: 11px; color: #6ee7b7; text-align: right; margin-top: 2px;">
            Available Vacancy: <strong>${avail.toLocaleString()} Beds</strong>
          </div>
        </div>

        <div class="resources-mini-grid">
          <div class="resource-item">
            <span class="resource-label"><i class="fa-solid fa-faucet-drip text-cyan"></i> Potable Water</span>
            <span class="resource-val">${s.waterStockLiters.toLocaleString()} L</span>
          </div>
          <div class="resource-item">
            <span class="resource-label"><i class="fa-solid fa-bowl-food text-amber"></i> Food Rations</span>
            <span class="resource-val">${s.foodRationDays} Days</span>
          </div>
          <div class="resource-item">
            <span class="resource-label"><i class="fa-solid fa-bed-pulse text-green"></i> Medical Triage</span>
            <span class="resource-val">${s.medicalBeds} Beds</span>
          </div>
        </div>

        <div style="font-size: 11px; color: #94a3b8;">
          <i class="fa-solid fa-bolt text-yellow"></i> <strong>Power:</strong> ${s.powerBackup}
        </div>

        <div class="shelter-footer-actions">
          <button class="btn btn-primary btn-sm btn-block" onclick="window.app.triggerRouteToShelter('${s.id}')">
            <i class="fa-solid fa-route"></i> Map Safe Route
          </button>
        </div>
      `;
      grid.appendChild(card);
    });

    const totalCapElem = document.getElementById('totalCapacityKPI');
    const occCapElem = document.getElementById('occupiedCapacityKPI');
    const availCapElem = document.getElementById('availableCapacityKPI');
    const utilElem = document.getElementById('utilizationRateKPI');
    const shelterBadge = document.getElementById('shelterCountBadge');

    if (totalCapElem) totalCapElem.textContent = totalCap.toLocaleString();
    if (occCapElem) occCapElem.textContent = totalOcc.toLocaleString();
    if (availCapElem) availCapElem.textContent = (totalCap - totalOcc).toLocaleString();
    if (utilElem) utilElem.textContent = `${((totalOcc / totalCap) * 100).toFixed(1)}%`;
    if (shelterBadge) shelterBadge.textContent = shelters.length;
  }

  static renderRelocationDashboard() {
    const habitations = state.currentScenario.habitations;
    const tbody = document.getElementById('habitationsTableBody');
    if (!tbody) return;

    tbody.innerHTML = '';
    let totalEvacuees = 0;

    habitations.forEach(h => {
      totalEvacuees += h.population;
      const havenResult = HazardEngine.findBestSafeHaven(h.coords[0], h.coords[1], h.population);
      const haven = havenResult.primaryShelter;
      const dist = haven.distKm;
      const etaWalk = Math.round((dist / 4.2) * 60);

      const isRed = h.zone === "RED";
      const isOrange = h.zone === "ORANGE";
      const badgeClass = isRed ? "badge-red" : (isOrange ? "badge-orange" : "badge-green");

      const tr = document.createElement('tr');
      tr.innerHTML = `
        <td>
          <strong style="color: #fff;">${h.name}</strong>
          <div style="font-size: 11px; color: #94a3b8;">Coords: ${h.coords[0].toFixed(4)}°N, ${h.coords[1].toFixed(4)}°E</div>
        </td>
        <td><span class="badge ${badgeClass}">${h.zone} ZONE</span></td>
        <td><strong>${isRed ? '100%' : (isOrange ? '85%' : '10%')}</strong></td>
        <td>
          <strong>${h.population.toLocaleString()}</strong>
          <div style="font-size: 10px; color: #94a3b8;">${h.elderlyCount} elderly • ${h.childrenCount} kids</div>
        </td>
        <td><span style="font-weight: 700; color: ${isRed ? '#f87171' : '#cbd5e1'};">${h.vulnerability}</span></td>
        <td>
          <strong class="text-green">${haven.name}</strong>
          ${havenResult.isOverflowRedirected ? '<div style="font-size: 10px; color: #f59e0b;">(Rerouted: Capacity Overflow)</div>' : ''}
        </td>
        <td>${dist} km (${etaWalk} min walk)</td>
        <td>
          <span class="badge ${h.status === 'Relocated / Secure' ? 'badge-green' : (h.status === 'Evacuation in Progress' ? 'badge-orange' : 'badge-red')}">
            ${h.status}
          </span>
        </td>
        <td>
          <button class="btn btn-primary btn-sm" onclick="window.app.inspectHabitation('${h.id}')">
            <i class="fa-solid fa-crosshairs"></i> View &amp; Alert
          </button>
        </td>
      `;
      tbody.appendChild(tr);
    });

    const evacCountBadge = document.getElementById('evacueeCountBadge');
    if (evacCountBadge) evacCountBadge.textContent = totalEvacuees.toLocaleString();
  }

  static simulateDisasterStep() {
    const pending = state.currentScenario.habitations.find(h => h.status === "Pending Evacuation");
    if (pending) {
      pending.status = "Evacuation in Progress";
      const havenResult = HazardEngine.findBestSafeHaven(pending.coords[0], pending.coords[1], pending.population);
      havenResult.primaryShelter.occupiedCapacity += pending.population;
      
      this.renderCarryingCapacityDashboard();
      this.renderRelocationDashboard();
      SoundEngine.playSuccessTone();

      const ticker = document.getElementById('tickerText');
      if (ticker) {
        ticker.textContent = `SIMULATION DISPATCH: Convoy active for ${pending.name} (${pending.population} evacuees) -> Transferred to ${havenResult.primaryShelter.name}.`;
      }
    } else {
      alert("All vulnerable habitations are already mobilized or secured!");
    }
  }

  static dispatchAllEvacuations() {
    state.currentScenario.habitations.forEach(h => {
      if (h.zone === "RED" || h.zone === "ORANGE") {
        h.status = "Relocated / Secure";
        const havenResult = HazardEngine.findBestSafeHaven(h.coords[0], h.coords[1], h.population);
        havenResult.primaryShelter.occupiedCapacity += Math.round(h.population * 0.85);
      }
    });

    this.renderCarryingCapacityDashboard();
    this.renderRelocationDashboard();
    SoundEngine.playSuccessTone();
    alert("Emergency Evacuation Fleet fully deployed! Habitations marked Relocated / Secure. Shelter capacities updated.");
  }
}
