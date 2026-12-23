// ============================================================================
// 5. VAJRA AI HUMANOID 60 FPS CANVAS RENDERER
// ============================================================================

class HumanoidCanvasRenderer {
  static initAll() {
    this.canvases = [
      { id: 'mainHumanoidFaceCanvas', scale: 1.0 },
      { id: 'hudHumanoidCanvas', scale: 0.28 },
      { id: 'sidebarHumanoidCanvas', scale: 0.2 },
      { id: 'alertHumanoidCanvas', scale: 0.24 }
    ];

    this.tick = 0;
    this.eyeBlink = 0;

    const renderLoop = () => {
      this.tick += 0.03;
      // Periodic eye blink
      if (Math.sin(this.tick * 0.5) > 0.98) {
        this.eyeBlink = Math.min(1, this.eyeBlink + 0.2);
      } else {
        this.eyeBlink = Math.max(0, this.eyeBlink - 0.15);
      }

      this.canvases.forEach(c => {
        const el = document.getElementById(c.id);
        if (el) {
          this.drawCyberFace(el, c.scale);
        }
      });

      requestAnimationFrame(renderLoop);
    };
    renderLoop();
  }

  static drawCyberFace(canvas, scale = 1.0) {
    const ctx = canvas.getContext('2d');
    const w = canvas.width;
    const h = canvas.height;
    const cx = w / 2;
    const cy = h / 2;

    ctx.clearRect(0, 0, w, h);

    // Save state
    ctx.save();

    // 1. Rotating Hologram Outer Rings
    const ringRadius = (w * 0.44);
    ctx.strokeStyle = 'rgba(56, 189, 248, 0.4)';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.arc(cx, cy, ringRadius, this.tick * 0.4, this.tick * 0.4 + Math.PI * 1.5);
    ctx.stroke();

    ctx.strokeStyle = 'rgba(168, 85, 247, 0.45)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.arc(cx, cy, ringRadius - 6 * scale, -this.tick * 0.6, -this.tick * 0.6 + Math.PI * 1.2);
    ctx.stroke();

    // 2. Robotic Cranial Helmet / Headplate
    ctx.fillStyle = '#0f172a';
    ctx.strokeStyle = '#06b6d4';
    ctx.lineWidth = 2 * scale;

    ctx.beginPath();
    // Humanoid / Android head contour
    ctx.moveTo(cx - 50 * scale, cy - 60 * scale);
    ctx.lineTo(cx + 50 * scale, cy - 60 * scale); // Top headplate
    ctx.lineTo(cx + 65 * scale, cy - 10 * scale); // Temple
    ctx.lineTo(cx + 45 * scale, cy + 55 * scale); // Jawline right
    ctx.lineTo(cx, cy + 75 * scale);             // Chin point
    ctx.lineTo(cx - 45 * scale, cy + 55 * scale); // Jawline left
    ctx.lineTo(cx - 65 * scale, cy - 10 * scale); // Temple left
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // 3. Cyber Forehead Circuit Node
    ctx.fillStyle = '#38bdf8';
    ctx.beginPath();
    ctx.arc(cx, cy - 40 * scale, 4 * scale, 0, Math.PI * 2);
    ctx.fill();

    // 4. Glowing Expressive Cyber Ocular Lenses (Eyes)
    const eyeY = cy - 8 * scale;
    const eyeWidth = 22 * scale;
    const eyeHeight = Math.max(2, (10 * scale) * (1 - this.eyeBlink));

    // Left Eye
    ctx.fillStyle = state.isHumanoidSpeaking ? '#ef4444' : '#38bdf8';
    ctx.shadowColor = state.isHumanoidSpeaking ? '#ef4444' : '#06b6d4';
    ctx.shadowBlur = 12 * scale;

    ctx.beginPath();
    ctx.ellipse(cx - 25 * scale, eyeY, eyeWidth / 2, eyeHeight / 2, 0, 0, Math.PI * 2);
    ctx.fill();

    // Right Eye
    ctx.beginPath();
    ctx.ellipse(cx + 25 * scale, eyeY, eyeWidth / 2, eyeHeight / 2, 0, 0, Math.PI * 2);
    ctx.fill();

    ctx.shadowBlur = 0; // Reset shadow

    // 5. Mouth / Audio Waveform Visualizer
    const mouthY = cy + 42 * scale;
    const numBars = 7;
    const barWidth = 3 * scale;
    const barSpacing = 4 * scale;
    const startX = cx - ((numBars * (barWidth + barSpacing)) / 2);

    for (let i = 0; i < numBars; i++) {
      const barX = startX + i * (barWidth + barSpacing);
      let barH = 3 * scale;

      if (state.isHumanoidSpeaking) {
        barH = (Math.sin(this.tick * 6 + i) * 8 + 10) * scale;
      } else {
        barH = (Math.sin(this.tick * 2 + i) * 2 + 3) * scale;
      }

      ctx.fillStyle = state.isHumanoidSpeaking ? '#ef4444' : '#c084fc';
      ctx.fillRect(barX, mouthY - barH / 2, barWidth, barH);
    }

    ctx.restore();
  }
}
