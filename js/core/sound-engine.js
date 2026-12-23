// ============================================================================
// 7. SOUND SYNTHESIZER & SPEECH BROADCAST ENGINE
// ============================================================================

class SoundEngine {
  static getContext() {
    if (!state.audioContext) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (AudioCtx) {
        state.audioContext = new AudioCtx();
      }
    }
    if (state.audioContext && state.audioContext.state === 'suspended') {
      state.audioContext.resume();
    }
    return state.audioContext;
  }

  static playEmergencySiren() {
    if (!state.audioEnabled) return;
    try {
      const ctx = this.getContext();
      if (!ctx) return;

      const osc1 = ctx.createOscillator();
      const osc2 = ctx.createOscillator();
      const gain = ctx.createGain();

      osc1.type = 'sawtooth';
      osc2.type = 'sine';

      const now = ctx.currentTime;
      osc1.frequency.setValueAtTime(800, now);
      osc1.frequency.exponentialRampToValueAtTime(1200, now + 0.35);
      osc1.frequency.exponentialRampToValueAtTime(800, now + 0.7);
      osc1.frequency.exponentialRampToValueAtTime(1200, now + 1.05);
      osc1.frequency.exponentialRampToValueAtTime(800, now + 1.4);

      osc2.frequency.setValueAtTime(400, now);
      osc2.frequency.exponentialRampToValueAtTime(600, now + 0.35);
      osc2.frequency.exponentialRampToValueAtTime(400, now + 0.7);

      gain.gain.setValueAtTime(0.01, now);
      gain.gain.linearRampToValueAtTime(0.35, now + 0.1);
      gain.gain.setValueAtTime(0.35, now + 1.2);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 1.5);

      osc1.connect(gain);
      osc2.connect(gain);
      gain.connect(ctx.destination);

      osc1.start(now);
      osc2.start(now);
      osc1.stop(now + 1.5);
      osc2.stop(now + 1.5);
    } catch (e) {
      console.warn("Audio Context playback error:", e);
    }
  }

  static playSuccessTone() {
    if (!state.audioEnabled) return;
    try {
      const ctx = this.getContext();
      if (!ctx) return;
      const now = ctx.currentTime;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(523.25, now);
      osc.frequency.setValueAtTime(659.25, now + 0.1);
      osc.frequency.setValueAtTime(783.99, now + 0.2);
      gain.gain.setValueAtTime(0.2, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.5);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.5);
    } catch (e) {
      console.warn(e);
    }
  }

  static speakEmergencyAlert(disasterType, isolationDays, havenName) {
    const msg = `Attention! Suraksha Sathan Emergency Red Alert. Threat: ${disasterType}. You are located in a critical 100 percent danger zone. Mandatory isolation and relocation required for ${isolationDays} days. Please proceed immediately to your designated safest green sanctuary: ${havenName}. Repeat: Evacuate immediately.`;
    HumanoidAIController.speakHumanoid(msg);
  }
}
