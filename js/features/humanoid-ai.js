// ============================================================================
// 6. VAJRA AI HUMANOID CONVERSATIONAL & VOICE CONTROLLER
// ============================================================================

class HumanoidAIController {
  static init() {
    this.setupChatUI();
    this.setupSpeechRecognition();
  }

  static setupChatUI() {
    const input = document.getElementById('humanoidInputText');
    const btnSend = document.getElementById('btnSendHumanoidMsg');

    if (btnSend && input) {
      const handleSend = () => {
        const text = input.value.trim();
        if (text) {
          this.processUserQuery(text);
          input.value = '';
        }
      };

      btnSend.onclick = handleSend;
      input.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') handleSend();
      });
    }
  }

  static setupSpeechRecognition() {
    const btnMic = document.getElementById('btnVoiceListen');
    const micIcon = document.getElementById('micIcon');
    if (!btnMic) return;

    const SpeechRec = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (SpeechRec) {
      const recognition = new SpeechRec();
      recognition.continuous = false;
      recognition.interimResults = false;
      recognition.lang = 'en-IN';

      recognition.onstart = () => {
        micIcon.className = "fa-solid fa-microphone-lines text-red fa-fade";
      };

      recognition.onresult = (event) => {
        const transcript = event.results[0][0].transcript;
        this.processUserQuery(transcript);
      };

      recognition.onend = () => {
        micIcon.className = "fa-solid fa-microphone";
      };

      btnMic.onclick = () => {
        try {
          recognition.start();
        } catch (e) {
          console.warn("Speech recognition already running");
        }
      };
    } else {
      btnMic.onclick = () => {
        alert("Microphone recognition is not supported in this browser. Please type your query in the chat input!");
      };
    }
  }

  static processUserQuery(query) {
    this.addChatMessage(query, 'user');
    const lower = query.toLowerCase();
    const sc = state.currentScenario;

    let response = "";
    let actionTrigger = null;

    if (lower.includes("shelter") || lower.includes("haven") || lower.includes("nearest")) {
      const origin = state.selectedLocation || { lat: sc.center[0], lng: sc.center[1], label: "Target" };
      const havenResult = HazardEngine.findBestSafeHaven(origin.lat, origin.lng);
      const h = havenResult.primaryShelter;
      response = `Your closest designated safe sanctuary is **${h.name}** at a distance of **${h.distKm} km** (${Math.round((h.distKm / 4.2) * 60)} min walk). Available beds: **${(h.totalCapacity - h.occupiedCapacity).toLocaleString()}**. I have plotted the green evacuation corridor on your tactical map!`;
      actionTrigger = () => {
        TacticalMapController.drawEvacuationRoute(origin.lat, origin.lng, origin.label, h);
        UIController.expandRouteDrawer();
      };
    } else if (lower.includes("red zone") || lower.includes("danger") || lower.includes("risk")) {
      response = `Suraksha Sathan active scan indicates you are evaluating **${sc.name}** in the **${sc.sector}**. Red Zones carry a **100% disaster strike probability** requiring immediate relocation for **${sc.isolationDays} days**!`;
      actionTrigger = () => {
        UIController.openRedAlertModal();
      };
    } else if (lower.includes("capacity") || lower.includes("overflow") || lower.includes("load")) {
      response = `Our **Carrying Capacity Assessment Engine** continuously monitors all safe havens. If a sanctuary reaches **&ge; 90% capacity**, my algorithm automatically reroutes incoming convoys to the nearest secondary green haven to avoid stampedes and food shortages.`;
      actionTrigger = () => {
        document.getElementById('tabCapacityBtn').click();
      };
    } else if (lower.includes("delhi") || lower.includes("yamuna")) {
      response = `Loading **Delhi Yamuna Basin Flood Archives**: In July 2023, the Yamuna breached 208.66m (an all-time high), flooding Ring Road, Monastery Market, and Red Fort moats. 27,000+ residents were relocated.`;
      actionTrigger = () => {
        UIController.showCityHistoryModal('delhi');
      };
    } else if (lower.includes("wayanad") || lower.includes("landslide")) {
      response = `Loading **Wayanad Mountain Landslide History**: In July 2024, a 380mm cloudburst triggered massive debris avalanches in Chooralmala and Mundakkai, resulting in over 400 casualties.`;
      actionTrigger = () => {
        UIController.showCityHistoryModal('wayanad');
      };
    } else if (lower.includes("pass") || lower.includes("qr") || lower.includes("offline")) {
      response = `Generating your **Official Offline Evacuation & Relocation Pass** with encrypted QR identification. Present this at the sanctuary checkpoint for priority medical and bed triage.`;
      actionTrigger = () => {
        UIController.openEvacPassModal();
      };
    } else {
      response = `I have analyzed your query. Active scenario: **${sc.name}**. I am monitoring all **Red, Orange, Yellow, and Green Zones** across the sector. You can ask me to navigate to the nearest shelter, inspect city hazard chronicles, or trigger mass alerts.`;
    }

    setTimeout(() => {
      this.addChatMessage(response, 'ai');
      this.speakHumanoid(response);
      if (actionTrigger) actionTrigger();
    }, 400);
  }

  static addChatMessage(text, sender = 'ai') {
    const container = document.getElementById('humanoidChatMessages');
    if (!container) return;

    const bubble = document.createElement('div');
    bubble.className = `chat-bubble ${sender === 'ai' ? 'ai-bubble' : 'user-bubble'}`;

    if (sender === 'ai') {
      bubble.innerHTML = `
        <div class="bubble-sender"><i class="fa-solid fa-robot"></i> VAJRA AI</div>
        <div class="bubble-msg">${text}</div>
      `;
    } else {
      bubble.innerHTML = `
        <div class="bubble-sender" style="color: #38bdf8;"><i class="fa-solid fa-user"></i> You</div>
        <div class="bubble-msg">${text}</div>
      `;
    }

    container.appendChild(bubble);
    container.scrollTop = container.scrollHeight;
  }

  static speakHumanoid(text) {
    if (!state.voiceEnabled || !('speechSynthesis' in window)) return;
    window.speechSynthesis.cancel();

    // Strip markdown formatting for speech
    const cleanSpeech = text.replace(/[*_#`]/g, '');

    const utterance = new SpeechSynthesisUtterance(cleanSpeech);
    utterance.rate = 1.05;
    utterance.pitch = 1.0;

    const voices = window.speechSynthesis.getVoices();
    const alertVoice = voices.find(v => v.lang.includes('en') && (v.name.includes('Google') || v.name.includes('Natural') || v.name.includes('Samantha')));
    if (alertVoice) utterance.voice = alertVoice;

    const eq = document.getElementById('voiceEqualizer');

    utterance.onstart = () => {
      state.isHumanoidSpeaking = true;
      if (eq) eq.classList.add('speaking');
    };

    utterance.onend = () => {
      state.isHumanoidSpeaking = false;
      if (eq) eq.classList.remove('speaking');
    };

    utterance.onerror = () => {
      state.isHumanoidSpeaking = false;
      if (eq) eq.classList.remove('speaking');
    };

    window.speechSynthesis.speak(utterance);
  }
}
