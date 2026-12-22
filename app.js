/**
 * Presentation Controller with DYNAMIC DOM-AWARE SAFE ZONES:
 * Measures the exact live bottom pixel of `.content-deck` on every frame so Canvas elements
 * (HACKER, packet lanes, multi-lanes, MTU gate, Earth horizon) NEVER overlap text or images
 * on ANY resolution or slide!
 */

(() => {
  const canvas = document.getElementById("stage-canvas");
  const ctx = canvas.getContext("2d");

  const elPhase = document.getElementById("phase-badge");
  const elProto = document.getElementById("proto-label");
  const elCounter = document.getElementById("scene-counter");
  const elTitleWrap = document.getElementById("hero-title-wrap");
  const elTitle = document.getElementById("scene-title");
  const elSub = document.getElementById("scene-subtitle");
  const elSubmodeBar = document.getElementById("submode-bar");
  const elDeck = document.getElementById("content-deck");
  const elTimeline = document.getElementById("timeline");
  const elAutoplayBar = document.getElementById("autoplay-bar");
  const btnPrev = document.getElementById("btn-prev");
  const btnNext = document.getElementById("btn-next");
  const btnPlay = document.getElementById("btn-play");
  const btnFs = document.getElementById("btn-fs");
  const elLightbox = document.getElementById("lightbox");
  const elLightboxImg = document.getElementById("lightbox-img");
  const elLightboxCap = document.getElementById("lightbox-cap");

  elLightbox.addEventListener("click", () => elLightbox.classList.add("hidden"));

  const scenes = window.VPN_SCENES;
  const G = window.VPNGraphics;

  let currentIndex = 0;
  let submode = null;
  let sceneStartTime = performance.now();
  let autoPlay = false;

  const cam = {
    earthYFrac: 0.78,
    earthRFrac: 0.34,
    tiltLat: 24,
    targetYFrac: 0.78,
    targetRFrac: 0.34,
    targetTiltLat: 24,
    rotLon: -32
  };

  const lineAnim = {
    prevColor: "#FF4D6D",
    currColor: "#FF4D6D",
    wave: 1.0
  };

  function resize() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.floor(window.innerWidth * dpr);
    canvas.height = Math.floor(window.innerHeight * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }
  window.addEventListener("resize", resize);
  resize();

  function buildTimeline() {
    elTimeline.innerHTML = "";
    scenes.forEach((sc, idx) => {
      const btn = document.createElement("button");
      btn.className = "tl-dot";
      btn.title = `${String(idx + 1).padStart(2, "0")}. ${sc.title}`;
      btn.addEventListener("click", () => goToScene(idx));
      elTimeline.appendChild(btn);
    });
  }

  function applyTheme(accent, rgb) {
    document.documentElement.style.setProperty("--accent", accent);
    document.documentElement.style.setProperty("--accent-rgb", rgb);
  }

  function triggerLineColor(newColor) {
    if (!newColor || newColor === lineAnim.currColor) return;
    lineAnim.prevColor = lineAnim.currColor;
    lineAnim.currColor = newColor;
    lineAnim.wave = 0.0;
  }

  function renderSubmodes(sc) {
    if (!sc.submodes || !sc.submodes.length) {
      elSubmodeBar.classList.add("hidden");
      elSubmodeBar.innerHTML = "";
      return;
    }
    elSubmodeBar.classList.remove("hidden");
    elSubmodeBar.innerHTML = "";
    sc.submodes.forEach((sm) => {
      const b = document.createElement("button");
      b.className = "submode-btn" + (sm.id === submode ? " active" : "");
      b.textContent = sm.label;
      b.addEventListener("click", () => {
        submode = sm.id;
        applyTheme(sm.accent, sm.rgb);
        triggerLineColor(sm.accent);
        renderSubmodes(sc);
        renderDeck(sc);
      });
      elSubmodeBar.appendChild(b);
    });
  }

  function renderDeck(sc) {
    elDeck.className = "content-deck" + (sc.titleMode === "center" ? " center-deck" : "");
    elDeck.innerHTML = sc.renderCard(submode);

    requestAnimationFrame(() => {
      elDeck.querySelectorAll(".bar-fill[data-w]").forEach((bar) => {
        bar.style.width = bar.getAttribute("data-w") + "%";
      });
    });

    elDeck.querySelectorAll(".media-img").forEach((img) => {
      img.addEventListener("click", () => {
        elLightboxImg.src = img.src;
        elLightboxCap.textContent = img.getAttribute("data-cap") || img.alt || "";
        elLightbox.classList.remove("hidden");
      });
    });
  }

  function goToScene(idx) {
    currentIndex = (idx + scenes.length) % scenes.length;
    const sc = scenes[currentIndex];
    sceneStartTime = performance.now();
    submode = sc.submodes ? sc.submodes[0].id : null;

    applyTheme(sc.accent, sc.accentRgb);
    if (sc.lineColor) triggerLineColor(sc.lineColor);

    elPhase.textContent = sc.phase;
    elProto.textContent = sc.protoLabel;
    elCounter.textContent = `${String(currentIndex + 1).padStart(2, "0")} / ${scenes.length}`;
    elTitle.textContent = sc.title;
    elSub.textContent = sc.subtitle;

    const hasSub = Boolean(sc.submodes && sc.submodes.length);
    elTitleWrap.className =
      "hero-title-wrap " +
      (sc.titleMode === "center" ? "mode-center" : "mode-top") +
      (hasSub ? " has-submodes" : "");

    Array.from(elTimeline.children).forEach((dot, i) => {
      dot.classList.toggle("active", i === currentIndex);
      dot.classList.toggle("done", i < currentIndex);
    });

    renderSubmodes(sc);
    renderDeck(sc);
  }

  function toggleAutoPlay() {
    autoPlay = !autoPlay;
    btnPlay.classList.toggle("playing", autoPlay);
    btnPlay.textContent = autoPlay ? "⏸ Pause" : "▶ Auto";
    sceneStartTime = performance.now();
    if (!autoPlay) elAutoplayBar.style.width = "0%";
  }

  btnPrev.addEventListener("click", () => goToScene(currentIndex - 1));
  btnNext.addEventListener("click", () => goToScene(currentIndex + 1));
  btnPlay.addEventListener("click", toggleAutoPlay);
  btnFs.addEventListener("click", () => {
    if (!document.fullscreenElement) document.documentElement.requestFullscreen?.();
    else document.exitFullscreen?.();
  });

  window.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !elLightbox.classList.contains("hidden")) {
      elLightbox.classList.add("hidden");
      return;
    }
    if (e.key === "ArrowRight" || e.key === " " || e.key === "Enter") {
      e.preventDefault();
      goToScene(currentIndex + 1);
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      goToScene(currentIndex - 1);
    } else if (e.key.toLowerCase() === "p") {
      toggleAutoPlay();
    } else if (e.key.toLowerCase() === "f") {
      btnFs.click();
    }
  });

  /**
   * Compute guaranteed non-overlapping vertical region [sTop, sBot] strictly below the
   * real rendered `.content-deck` DOM bounding box and strictly above the 46px bottom dock.
   */
  function getStageBounds(h) {
    const titleRect = elTitleWrap.getBoundingClientRect();
    const deckRect = elDeck.getBoundingClientRect();
    const contentBottom = Math.max(titleRect.bottom, deckRect.bottom);
    const sTop = Math.min(h - 170, Math.max(contentBottom + 20, h * 0.44));
    const sBot = h - 54;
    const sH = Math.max(115, sBot - sTop);
    return { sTop, sBot, sH };
  }

  // Helper: place HACKER safely inside [sTop, laneY - 34] without ever touching text above!
  function placeHackerSafe(x, sTop, laneY, hasBubble) {
    const avail = Math.max(80, laneY - 36 - sTop);
    // Speech bubble reaches ~82*scale above center; feet + label reach ~88*scale below center
    const topReach = hasBubble ? 84 : 52;
    const botReach = 88;
    const maxScale = avail / (topReach + botReach);
    const scale = Math.max(0.56, Math.min(0.84, maxScale));
    const doomY = sTop + topReach * scale + Math.max(0, (avail - (topReach + botReach) * scale) * 0.5);
    return { doomY, scale };
  }

  // ------------------------------------------------------------------
  // Bespoke Per-Slide Animations (dynamically fitted inside [sTop, sBot])
  // ------------------------------------------------------------------
  function drawStageOverlay(sc, w, h, t, bounds) {
    const { sTop, sBot, sH } = bounds;
    const mode = sc.stageMode;

    // Align horizontal endpoints to the same 1280px centered frame!
    const frameW = Math.min(1280, w - 72);
    const leftEdge = (w - frameW) * 0.5;
    const xHostA = leftEdge + frameW * 0.06;
    const xGwA = leftEdge + frameW * 0.22;
    const xInet = leftEdge + frameW * 0.50;
    const xGwB = leftEdge + frameW * 0.78;
    const xHostB = leftEdge + frameW * 0.94;

    if (mode === "globe_intro") return;

    if (mode === "globe_outro") {
      const { doomY, scale } = placeHackerSafe(xHostB - 40, sTop, sBot - 10, true);
      G.drawDrDoom(ctx, xHostB - 35, doomY, scale, "confused", "Zero plaintext leaks!", t);
      return;
    }

    // A) Plaintext Attack (Slide 3), Tunnel Shield (Slide 4), IPsec XFRM (Slide 5)
    if (mode === "plaintext_attack" || mode === "tunnel_shield" || mode === "ipsec_xfrm") {
      const isEnc = mode !== "plaintext_attack";
      const lineCol = lineAnim.currColor;
      const laneY = sBot - Math.min(44, sH * 0.19);
      const { doomY, scale } = placeHackerSafe(xInet, sTop, laneY, Boolean(sc.doomBubble));

      G.drawLineWithWave(ctx, xHostA, laneY, xGwA, laneY, "#94A3B8", "#94A3B8", 1, false, false);
      G.drawLineWithWave(ctx, xGwB, laneY, xHostB, laneY, "#94A3B8", "#94A3B8", 1, false, false);
      G.drawLineWithWave(ctx, xGwA, laneY, xGwB, laneY, lineAnim.prevColor, lineCol, lineAnim.wave, !isEnc, isEnc);

      G.drawNode(ctx, xHostA, laneY, "hostA", "10.1.0.2", "#94A3B8");
      G.drawNode(ctx, xGwA, laneY, "gwA", mode === "ipsec_xfrm" ? "SPD / SAD" : "203.0.113.1", lineCol, "gate");
      G.drawNode(ctx, xGwB, laneY, "gwB", mode === "ipsec_xfrm" ? "XFRM SAD" : "198.51.100.1", lineCol, "gate");
      G.drawNode(ctx, xHostB, laneY, "hostB", "10.2.0.2", "#94A3B8");

      const p = (t * 0.09) % 1;
      const px = xHostA + (xHostB - xHostA) * p;
      const inTun = px > xGwA + 24 && px < xGwB - 24;
      const style = inTun && isEnc ? sc.packetStyle : "plaintext";
      const badge = !inTun || !isEnc ? null : mode === "ipsec_xfrm" ? "ESP · SPI 0xc915" : "AEAD · SEALED";
      G.drawPacket(ctx, px, laneY, style, inTun && isEnc ? "203.0.113.1 -> 198.51.100.1" : "10.1.0.2 -> 10.2.0.2", badge, 0.88);

      if (Math.abs(px - xInet) < frameW * 0.19) {
        ctx.save();
        ctx.strokeStyle = isEnc ? "#00D4AA" : "#FF4D6D";
        ctx.lineWidth = isEnc ? 2.2 : 3.2;
        ctx.setLineDash(isEnc ? [6, 5] : []);
        ctx.beginPath();
        ctx.moveTo(xInet + 26 * scale, doomY + 34 * scale);
        ctx.lineTo(px, isEnc ? laneY - 24 : laneY - 4);
        ctx.stroke();
        if (isEnc) {
          ctx.strokeStyle = lineCol;
          ctx.lineWidth = 3;
          ctx.setLineDash([]);
          ctx.beginPath();
          ctx.arc(px, laneY, 40, -Math.PI * 0.85, -Math.PI * 0.15);
          ctx.stroke();
        }
        ctx.restore();
      }
      G.drawDrDoom(ctx, xInet, doomY, scale, sc.doomState, sc.doomBubble || "", t);
      return;
    }

    // B) Transport Mode vs Tunnel Mode side-by-side lanes (Slide 6)
    if (mode === "ipsec_modes") {
      const yT = sTop + sH * 0.30;
      const yTun = sTop + sH * 0.74;
      G.drawLineWithWave(ctx, xGwA, yT, xGwB, yT, "#94A3B8", "#94A3B8", 1, true, false);
      G.drawLineWithWave(ctx, xGwA, yTun, xGwB, yTun, "#FFB703", "#FFB703", 1, false, true);
      G.drawNode(ctx, xGwA, yT, "Transport", "Host-to-Host", "#94A3B8", "gate");
      G.drawNode(ctx, xGwB, yT, "Host B", "10.2.0.2", "#94A3B8", "gate");
      G.drawNode(ctx, xGwA, yTun, "Tunnel", "203.0.113.1", "#FFB703", "gate");
      G.drawNode(ctx, xGwB, yTun, "gwB", "198.51.100.1", "#FFB703", "gate");

      const p = (t * 0.10) % 1;
      const px = xGwA + 55 + (xGwB - xGwA - 110) * p;
      G.drawPacket(ctx, px, yT, "plaintext", "Orig IP 10.1 -> 10.2 visible", "TRANSPORT", 0.78);
      G.drawPacket(ctx, px, yTun, "ipsec", "Outer 203.0.113.1 -> 198.51.100.1", "TUNNEL · HIDDEN 10.x", 0.82);
      return;
    }

    // C) IKEv2 4-message Handshake (Slide 7) & WireGuard 2-message Handshake (Slide 8)
    if (mode === "ikev2_handshake" || mode === "wg_handshake") {
      const isWG = mode === "wg_handshake";
      const col = isWG ? "#00C2FF" : "#FFB703";
      const laneY = sBot - Math.min(44, sH * 0.19);
      const { doomY, scale } = placeHackerSafe(xInet, sTop, laneY, Boolean(sc.doomBubble));

      G.drawLineWithWave(ctx, xGwA, laneY, xGwB, laneY, lineAnim.prevColor, col, lineAnim.wave, false, true);
      G.drawNode(ctx, xGwA, laneY, "gwA", "Initiator", col, "gate");
      G.drawNode(ctx, xGwB, laneY, "gwB", "Responder", col, "gate");

      const msgs = isWG ? 2 : 4;
      const cycle = (t * (isWG ? 0.36 : 0.30)) % (msgs + 1.5);
      if (cycle < msgs) {
        const step = Math.floor(cycle);
        const frac = cycle - step;
        const right = step % 2 === 0;
        const hx = right ? xGwA + (xGwB - xGwA) * frac : xGwB - (xGwB - xGwA) * frac;
        const lbl = isWG
          ? step === 0 ? "Msg 1/2 · Type 1 Init · 148 B" : "Msg 2/2 · Type 2 Resp · 92 B"
          : step === 0 ? "Msg 1/4 · IKE_SA_INIT · RTT 1" : step === 1 ? "Msg 2/4 · IKE_SA_INIT · RTT 1" : step === 2 ? "Msg 3/4 · IKE_AUTH · RTT 2" : "Msg 4/4 · IKE_AUTH · RTT 2";
        G.drawPacket(ctx, hx, laneY, isWG ? "wg" : "ipsec", lbl, isWG ? "1-RTT" : step < 2 ? "RTT 1" : "RTT 2", 0.84);
      } else {
        const dp = (cycle - msgs) / 1.5;
        G.drawPacket(ctx, xGwA + (xGwB - xGwA) * dp, laneY, isWG ? "wg" : "ipsec", isWG ? "Noise Data · AllowedIPs OK" : "CHILD_SA · ESP Data", "ESTABLISHED", 0.86);
      }
      G.drawDrDoom(ctx, xInet, doomY, scale, sc.doomState, sc.doomBubble || "", t);
      return;
    }

    // D) Core 5-ns Isolation (Slide 10)
    if (mode === "core_isolation") {
      const laneY = sTop + sH * 0.62;
      G.drawLineWithWave(ctx, xHostA, laneY, xInet, laneY, "#FF4D6D", "#FF4D6D", 1, true, false);
      G.drawLineWithWave(ctx, xInet, laneY, xHostB, laneY, "#475569", "#475569", 1, true, false);
      G.drawNode(ctx, xHostA, laneY, "hostA", "10.1.0.2", "#94A3B8");
      G.drawNode(ctx, xGwA, laneY, "gwA", "203.0.113.1", "#00C2FF", "gate");
      G.drawNode(ctx, xInet, laneY, "inet", "Public only", "#FF4D6D", "gate");
      G.drawNode(ctx, xGwB, laneY, "gwB", "198.51.100.1", "#FFB703", "gate");
      G.drawNode(ctx, xHostB, laneY, "hostB", "10.2.0.2", "#94A3B8");

      const p = (t * 0.22) % 1;
      if (p < 0.72) {
        G.drawPacket(ctx, xHostA + (xInet - xHostA - 48) * (p / 0.72), laneY - 46, "plaintext", "10.1.0.2 -> 10.2.0.2", "NO ROUTE", 0.82);
      } else {
        ctx.fillStyle = "#FF4D6D";
        ctx.font = "900 15px Segoe UI, sans-serif";
        ctx.textAlign = "center";
        ctx.fillText("✖ DROPPED ON INET · NO PRIVATE ROUTE", xInet, laneY - 50);
      }
      return;
    }

    // E) WireGuard Trigger (Slide 11) & IPsec 3-Step Bring-up (Slide 12)
    if (mode === "wg_trigger" || mode === "ipsec_steps") {
      const isWG = mode === "wg_trigger";
      const col = isWG ? "#00C2FF" : "#FFB703";
      const laneY = sTop + sH * 0.56;
      G.drawLineWithWave(ctx, xGwA, laneY, xGwB, laneY, col, col, 1, false, true);
      G.drawNode(ctx, xGwA, laneY, "gwA", isWG ? "wg0 · 8 lines" : "charon · 33 lines", col, "gate");
      G.drawNode(ctx, xGwB, laneY, "gwB", isWG ? "wg0" : "charon", col, "gate");
      const p = (t * 0.14) % 1;
      if (isWG) {
        G.drawPacket(ctx, xGwA + (xGwB - xGwA) * p, laneY, "wg", "First packet triggers handshake", "wg-quick up", 0.84);
      } else {
        const step = Math.floor((t * 0.45) % 3);
        const labels = ["1 · start charon", "2 · swanctl --load-all", "3 · swanctl --initiate"];
        G.drawPacket(ctx, xGwA + (xGwB - xGwA) * p, laneY, "ipsec", labels[step], "IKEv2 + XFRM", 0.84);
      }
      return;
    }

    // F) Demo Capture Points (Slide 13)
    if (mode === "demo_probes") {
      const laneY = sTop + sH * 0.62;
      const xCap1 = (xHostA + xGwA) * 0.5;
      G.drawLineWithWave(ctx, xHostA, laneY, xGwA, laneY, "#94A3B8", "#94A3B8", 1, false, false);
      G.drawLineWithWave(ctx, xGwA, laneY, xGwB, laneY, "#00D4AA", "#00D4AA", 1, false, true);
      G.drawLineWithWave(ctx, xGwB, laneY, xHostB, laneY, "#94A3B8", "#94A3B8", 1, false, false);
      G.drawNode(ctx, xHostA, laneY, "hostA", "10.1.0.2", "#94A3B8");
      G.drawNode(ctx, xGwA, laneY, "gwA", "203.0.113.1", "#00D4AA", "gate");
      G.drawNode(ctx, xInet, laneY, "inet", "Capture #2", "#FFB703", "gate");
      G.drawNode(ctx, xGwB, laneY, "gwB", "198.51.100.1", "#00D4AA", "gate");
      G.drawNode(ctx, xHostB, laneY, "hostB", "10.2.0.2", "#94A3B8");

      ctx.fillStyle = "#7DD3FC";
      ctx.font = "800 12px Consolas, monospace";
      ctx.textAlign = "center";
      ctx.fillText("▼ CAPTURE #1 · BEFORE TUNNEL", xCap1, laneY - 46);
      ctx.fillStyle = "#FDE68A";
      ctx.fillText("▼ CAPTURE #2 · AFTER TUNNEL", xInet, laneY - 46);

      const p = (t * 0.10) % 1;
      const px = xHostA + (xHostB - xHostA) * p;
      const inTun = px > xGwA + 20 && px < xGwB - 20;
      G.drawPacket(ctx, px, laneY, inTun ? "wg" : "plaintext", inTun ? "Encrypted on inet" : "Plaintext in LAN", null, 0.84);
      return;
    }

    // G) Before Tunnel LAN A (Slide 14)
    if (mode === "before_tunnel_lan") {
      const ys = [sTop + sH * 0.22, sTop + sH * 0.54, sTop + sH * 0.84];
      const lbls = ["No VPN", "WireGuard", "IPsec"];
      const p = (t * 0.12) % 1;
      ys.forEach((yy, i) => {
        G.drawLineWithWave(ctx, xGwA, yy, xGwB, yy, "#94A3B8", "#94A3B8", 1, false, false);
        G.drawNode(ctx, xGwA, yy, lbls[i], "hostA", "#94A3B8");
        G.drawNode(ctx, xGwB, yy, "gA-lan", "10.1.0.1", "#94A3B8");
        G.drawPacket(ctx, xGwA + 60 + (xGwB - xGwA - 120) * ((p + i * 0.18) % 1), yy, "plaintext", "ICMP 10.1.0.2 -> 10.2.0.2", null, 0.68);
      });
      return;
    }

    // H) After Tunnel on inet — 3 parallel lanes before HACKER (Slide 15)
    if (mode === "after_tunnel_3lanes") {
      const ys = [sTop + sH * 0.22, sTop + sH * 0.54, sTop + sH * 0.84];
      const cfgs = [
        ["No VPN", "#FF4D6D", "plaintext", "10.1.0.2 -> 10.2.0.2 EXPOSED"],
        ["WireGuard", "#00C2FF", "wg", "UDP 51820 · 0 leaks"],
        ["IPsec ESP", "#FFB703", "ipsec", "ESP SPI · 0 leaks"]
      ];
      const p = (t * 0.11) % 1;
      const xRight = leftEdge + frameW * 0.72;
      cfgs.forEach(([name, col, st, lbl], i) => {
        const yy = ys[i];
        G.drawLineWithWave(ctx, xHostA + 20, yy, xRight, yy, col, col, 1, i === 0, i > 0);
        G.drawNode(ctx, xHostA + 20, yy, name, "gwA", col);
        G.drawNode(ctx, xRight, yy, "gwB", "198.51.100.1", col);
        G.drawPacket(ctx, xHostA + 85 + (xRight - xHostA - 150) * ((p + i * 0.22) % 1), yy, st, lbl, null, 0.68);
      });
      const { doomY, scale } = placeHackerSafe(xHostB - 30, sTop, sBot - 8, true);
      G.drawDrDoom(ctx, xHostB - 30, doomY, Math.min(scale, 0.74), "blocked", "Only No VPN readable!", t);
      return;
    }

    // I) Overhead Compare (Slide 16), Dual Compare (Slides 9, 18), Lab Topology (Slide 19)
    if (mode === "overhead_compare" || mode === "dual_compare" || mode === "lab_topology") {
      const yLine = sTop + sH * 0.54;
      const xs = [0.06, 0.23, 0.41, 0.59, 0.77, 0.94].map((f) => leftEdge + frameW * f);
      const names = [
        ["hostA", "10.1.0.2", "#94A3B8", "host"],
        ["gwA", "10.1.0.1", "#00C2FF", "gate"],
        ["natA", "MASQUERADE", "#FFB703", "gate"],
        ["inet", "tc netem", "#A855F7", "gate"],
        ["gwB", "198.51.100.1", "#00C2FF", "gate"],
        ["hostB", "10.2.0.2", "#94A3B8", "host"]
      ];
      G.drawLineWithWave(ctx, xs[0], yLine, xs[5], yLine, "#00C2FF", "#00C2FF", 1, false, false);
      const p1 = (t * 0.11) % 1;
      const p2 = (t * 0.095 + 0.48) % 1;
      const dy = Math.min(46, sH * 0.26);
      G.drawPacket(ctx, xs[1] + (xs[4] - xs[1]) * p1, yLine - dy, "wg", "WG 1084 B · +60 B", "UDP 51820", 0.76);
      G.drawPacket(ctx, xs[1] + (xs[4] - xs[1]) * p2, yLine + dy, "ipsec", "IPsec 1080 B · +56 B", "ESP AES-GCM", 0.76);
      names.forEach(([n, s, c, k], i) => G.drawNode(ctx, xs[i], yLine, n, s, c, k));
      return;
    }

    // J) Core Throughput 3 Speed Lanes (Slide 17)
    if (mode === "speed_3lanes") {
      const ys = [sTop + sH * 0.22, sTop + sH * 0.54, sTop + sH * 0.84];
      const lanes = [
        ["No VPN", "#CBD5E1", "plaintext", 0.28, "11 354 Mbit/s"],
        ["WireGuard", "#00C2FF", "wg", 0.15, "773.4 Mbit/s"],
        ["IPsec", "#FFB703", "ipsec", 0.10, "509.4 Mbit/s"]
      ];
      lanes.forEach(([name, col, st, spd, lbl], i) => {
        const yy = ys[i];
        G.drawLineWithWave(ctx, xGwA, yy, xGwB, yy, col, col, 1, i === 0, i > 0);
        G.drawNode(ctx, xGwA, yy, name, "gwA", col);
        G.drawNode(ctx, xGwB, yy, "gwB", lbl, col);
        G.drawPacket(ctx, xGwA + 65 + (xGwB - xGwA - 130) * ((t * spd) % 1), yy, st, lbl, null, 0.70);
      });
      return;
    }

    // K) Multi-Stream 4 Parallel Streams (Slide 22)
    if (mode === "multistream_4lanes") {
      const ys = [0.18, 0.40, 0.62, 0.84].map((f) => sTop + sH * f);
      ys.forEach((yy, i) => {
        const col = i < 2 ? "#FFB703" : "#00C2FF";
        const spd = i < 2 ? 0.18 : 0.13;
        G.drawLineWithWave(ctx, xGwA, yy, xGwB, yy, col, col, 1, false, false);
        G.drawPacket(ctx, xGwA + 55 + (xGwB - xGwA - 110) * ((t * spd + i * 0.23) % 1), yy, i < 2 ? "ipsec" : "wg", i < 2 ? `AES-NI Stream ${i + 1}` : `WG Stream ${i - 1}`, null, 0.62);
      });
      G.drawNode(ctx, xGwA, sTop + sH * 0.51, "gwA", "4 vCPU", "#FFB703", "gate");
      G.drawNode(ctx, xGwB, sTop + sH * 0.51, "gwB", "P = 4", "#00C2FF", "gate");
      return;
    }

    // L) WAN Shaper & Random 0.5% Packet Drop (Slide 24)
    if (mode === "wan_shaper_loss") {
      const laneY = sTop + sH * 0.52;
      const dy = Math.min(44, sH * 0.25);
      G.drawLineWithWave(ctx, xGwA, laneY, xGwB, laneY, "#FFB703", "#FFB703", 1, false, true);
      G.drawNode(ctx, xGwA, laneY, "gwA", "100 Mbit/s", "#00C2FF", "gate");
      G.drawNode(ctx, xInet, laneY, "inet", "40ms · 0.5%", "#FF4D6D", "gate");
      G.drawNode(ctx, xGwB, laneY, "gwB", "TCP Cubic", "#FFB703", "gate");
      const p1 = (t * 0.11) % 1;
      const p2 = (t * 0.11 + 0.5) % 1;
      G.drawPacket(ctx, xGwA + (xGwB - xGwA) * p1, laneY - dy, "wg", "WG · 88.3 Mbit/s", "0% LOSS", 0.76);
      if (p2 < 0.52) {
        G.drawPacket(ctx, xGwA + (xGwB - xGwA) * p2, laneY + dy, "ah_fail", "0.5% random drop", "TCP BACKOFF", 0.76);
      } else {
        ctx.fillStyle = "#FF4D6D";
        ctx.font = "800 13px Segoe UI, sans-serif";
        ctx.textAlign = "center";
        ctx.fillText("✖ PACKET DROPPED · TCP CWND HALVED", xInet + 95, laneY + dy + 6);
      }
      return;
    }

    // M) EXP-3 NAT/PAT Interactive (Slide 20)
    if (mode === "exp_nat") {
      const m = submode || "wg";
      const laneY = sTop + sH * 0.64;
      const xNat = leftEdge + frameW * 0.42;
      const col = m === "wg" ? "#00C2FF" : m === "esp" ? "#FFB703" : "#FF4D6D";
      G.drawLineWithWave(ctx, xHostA, laneY, xGwA, laneY, "#94A3B8", "#94A3B8", 1, false, false);
      G.drawLineWithWave(ctx, xGwA, laneY, xNat, laneY, col, col, 1, false, m !== "ah");
      G.drawLineWithWave(ctx, xNat, laneY, xGwB, laneY, lineAnim.prevColor, col, lineAnim.wave, m === "ah", m !== "ah");
      G.drawLineWithWave(ctx, xGwB, laneY, xHostB, laneY, "#94A3B8", "#94A3B8", 1, false, false);

      G.drawNode(ctx, xHostA, laneY, "hostA", "10.1.0.2", "#94A3B8");
      G.drawNode(ctx, xGwA, laneY, "gwA", "192.168.100.2", col, "gate");
      G.drawNode(ctx, xNat, laneY, "natA", "203.0.113.1", "#A855F7", "gate");
      G.drawNode(ctx, xGwB, laneY, "gwB", "198.51.100.1", col, "gate");
      G.drawNode(ctx, xHostB, laneY, "hostB", "10.2.0.2", "#94A3B8");

      const p = (t * 0.11) % 1;
      const px = xGwA + (xGwB - xGwA) * p;
      const afterNat = px > xNat;
      const py = laneY - Math.min(48, sH * 0.28);
      if (m === "wg") {
        G.drawPacket(ctx, px, py, "wg", afterNat ? "203.0.113.1:51820" : "192.168.100.2:51820", "1084 B · +60 B", 0.84);
      } else if (m === "esp") {
        G.drawPacket(ctx, px, py, "ipsec", afterNat ? "NAT-T UDP 4500" : "espinudp 4500", afterNat ? "1088 B · +64 B" : "+8 B UDP", 0.84);
      } else if (px < xGwB - 28) {
        G.drawPacket(ctx, px, py, afterNat ? "ah_fail" : "ipsec", afterNat ? "Outer IP rewritten!" : "AH Proto 51", afterNat ? "ICV INVALID" : "AH ICV", 0.84);
      } else {
        ctx.fillStyle = "#FF4D6D";
        ctx.font = "900 15px Segoe UI, sans-serif";
        ctx.textAlign = "center";
        ctx.fillText("✖ DROPPED · ICV MISMATCH", xGwB, py);
      }
      return;
    }

    // N) EXP-4 MTU Black Hole vs MSS Clamping (Slide 21)
    if (mode === "exp_mtu") {
      const clamped = submode === "clamped";
      const col = clamped ? "#00D4AA" : "#FF4D6D";
      const laneY = sTop + sH * 0.60;
      const xGate = leftEdge + frameW * 0.49;

      G.drawLineWithWave(ctx, xHostA, laneY, xGwB, laneY, lineAnim.prevColor, col, lineAnim.wave, !clamped, clamped);
      G.drawNode(ctx, xHostA, laneY, "hostA", "10.1.0.2", "#94A3B8");
      G.drawNode(ctx, xGwA, laneY, "gwA", clamped ? "MSS 1380" : "ICMP Drop", col, "gate");
      G.drawNode(ctx, xGwB, laneY, "gwB", "198.51.100.1", col, "gate");
      G.drawNode(ctx, xHostB, laneY, "hostB", "10.2.0.2", "#94A3B8");

      const barH = Math.min(36, sH * 0.22);
      ctx.save();
      ctx.fillStyle = "rgba(255, 183, 3, 0.22)";
      ctx.strokeStyle = "#FFB703";
      ctx.lineWidth = 2.6;
      G.roundRect(ctx, xGate - 14, laneY - 36 - barH, 28, barH, 6);
      ctx.fill(); ctx.stroke();
      G.roundRect(ctx, xGate - 14, laneY + 36, 28, barH, 6);
      ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#FDE68A";
      ctx.font = "800 12px Consolas, monospace";
      ctx.textAlign = "center";
      ctx.fillText("MTU 1420", xGate, laneY - 44 - barH);
      ctx.restore();

      if (!clamped) {
        const cyc = (t * 0.28) % 1;
        const bounce = cyc < 0.55 ? cyc / 0.55 : 1 - ((cyc - 0.55) / 0.45) * 0.35;
        const px = xGwA + 44 + (xGate - xGwA - 96) * bounce;
        G.drawPacket(ctx, px, laneY, "ah_fail", "1500 B · MSS 1460", "OVERSIZED", 1.05);
        if (cyc > 0.50 && cyc < 0.78) {
          ctx.fillStyle = "#FF4D6D";
          ctx.font = "900 14px Segoe UI, sans-serif";
          ctx.textAlign = "center";
          ctx.fillText("✖ BLACK HOLE · 0.00 Mbit/s", xGate + 118, laneY - 34);
        }
      } else {
        const p = (t * 0.14) % 1;
        G.drawPacket(ctx, xHostA + (xHostB - xHostA) * p, laneY, "wg", "1420 B · MSS 1380", "655.28 Mbit/s", 0.82);
      }
      return;
    }

    // O) EXP-5B Live Handshake Race (Slide 23)
    if (mode === "exp_wan_race") {
      const yWG = sTop + sH * 0.30;
      const yIP = sTop + sH * 0.76;
      const xL = leftEdge + frameW * 0.14;
      const xR = leftEdge + frameW * 0.86;

      G.drawLineWithWave(ctx, xL, yWG, xR, yWG, "#00C2FF", "#00C2FF", 1, false, true);
      G.drawLineWithWave(ctx, xL, yIP, xR, yIP, "#FFB703", "#FFB703", 1, false, true);
      G.drawNode(ctx, xL, yWG, "gwA", "WG", "#00C2FF", "gate");
      G.drawNode(ctx, xR, yWG, "gwB", "42.5 ms", "#00C2FF", "gate");
      G.drawNode(ctx, xL, yIP, "gwA", "IPsec", "#FFB703", "gate");
      G.drawNode(ctx, xR, yIP, "gwB", "94.7 ms", "#FFB703", "gate");

      const race = (t % 7.5) / 7.5;
      const wgProg = Math.min(1, race / 0.42);
      const wgX = wgProg < 0.5 ? xL + (xR - xL) * (wgProg * 2) : xR - (xR - xL) * ((wgProg - 0.5) * 2);
      if (race < 0.42) {
        G.drawPacket(ctx, wgX, yWG, "wg", wgProg < 0.5 ? "Init 1/2" : "Resp 2/2", "1-RTT", 0.76);
      } else {
        ctx.fillStyle = "#6EE7B7";
        ctx.font = "800 13px Segoe UI, sans-serif";
        ctx.textAlign = "center";
        ctx.fillText("✓ WIREGUARD READY IN 42.5 ms · DATA FLOWING", (xL + xR) / 2, yWG - 24);
      }

      const ipProg = Math.min(1, race / 0.92);
      const leg = Math.min(3, Math.floor(ipProg * 4));
      const lf = ipProg * 4 - leg;
      const ipX = leg % 2 === 0 ? xL + (xR - xL) * lf : xR - (xR - xL) * lf;
      if (race < 0.92) {
        G.drawPacket(ctx, ipX, yIP, "ipsec", `IKEv2 ${leg + 1}/4`, "2-RTT", 0.76);
      } else {
        ctx.fillStyle = "#FDE68A";
        ctx.font = "800 13px Segoe UI, sans-serif";
        ctx.textAlign = "center";
        ctx.fillText("✓ IPSEC READY IN 94.7 ms", (xL + xR) / 2, yIP - 24);
      }
      return;
    }

    // P) EXP-6 Roaming (Slide 25)
    if (mode === "exp_roaming_only") {
      const cyc = (t * 0.12) % 1;
      const shifted = cyc > 0.35;
      const yTop = sTop + sH * 0.34;
      const yBot = sTop + sH * 0.76;
      const yGwA = shifted ? yBot : yTop;

      G.drawLineWithWave(ctx, xGwA, yGwA, xGwB, yTop, "#00C2FF", "#00C2FF", 1, false, true);
      if (shifted) G.drawLineWithWave(ctx, xGwA, yTop, xGwB, yTop, "#FF4D6D", "#FF4D6D", 1, true, false);
      G.drawNode(ctx, xGwA, yGwA, "gwA", shifted ? "203.0.113.2" : "203.0.113.1", "#00C2FF", "gate");
      G.drawNode(ctx, xGwB, yTop, "gwB", shifted ? "Endpoint updated" : "198.51.100.1", "#00C2FF", "gate");

      const p = (t * 0.16) % 1;
      G.drawPacket(ctx, xGwA + (xGwB - xGwA) * p, yGwA + (yTop - yGwA) * p, "wg", "39/40 · 2.5% loss", "ROAMING OK", 0.84);
      return;
    }

    // Q) EXP-7 Security & DNS Leak Toggle (Slide 26)
    if (mode === "exp_sec_toggle") {
      const m = submode || "stealth";
      const laneY = sBot - Math.min(44, sH * 0.20);
      const { doomY, scale } = placeHackerSafe(xInet, sTop, laneY, true);

      if (m === "stealth") {
        const xWG = leftEdge + frameW * 0.24;
        const xIP = leftEdge + frameW * 0.76;
        G.drawNode(ctx, xWG, laneY, "WireGuard", "UDP 51820", "#00C2FF", "gate");
        G.drawNode(ctx, xIP, laneY, "IPsec", "UDP 500", "#FFB703", "gate");

        const probe = (t * 0.30) % 1;
        const wx = xInet + (xWG - xInet) * probe;
        const wy = doomY + 30 * scale + (laneY - (doomY + 30 * scale)) * probe;
        ctx.fillStyle = "#FF4D6D";
        ctx.beginPath(); ctx.arc(wx, wy, 5, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = "#7DD3FC";
        ctx.font = "800 13px Segoe UI, sans-serif";
        ctx.textAlign = "center";
        ctx.fillText("0 replies · Silent", xWG, laneY + 36);

        const ipDir = probe < 0.5 ? probe * 2 : (1 - probe) * 2;
        const ix = xInet + (xIP - xInet) * ipDir;
        const iy = doomY + 30 * scale + (laneY - (doomY + 30 * scale)) * ipDir;
        ctx.fillStyle = probe < 0.5 ? "#FF4D6D" : "#FFB703";
        ctx.beginPath(); ctx.arc(ix, iy, 6, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = "#FDE68A";
        ctx.fillText("2 IKEv2 replies", xIP, laneY + 36);

        G.drawDrDoom(ctx, xInet, doomY, scale, "confused", "UDP 500 answered; 51820 is silent!", t);
      } else {
        G.drawLineWithWave(ctx, xGwA, laneY, xGwB, laneY, "#00C2FF", "#00C2FF", 1, false, true);
        ctx.save();
        ctx.strokeStyle = "#FF4D6D";
        ctx.lineWidth = 2.6;
        ctx.setLineDash([8, 6]);
        ctx.beginPath();
        ctx.moveTo(xGwA, laneY - 14);
        ctx.quadraticCurveTo(xInet - 50, (laneY + doomY) * 0.5 - 24, xInet, doomY + 24 * scale);
        ctx.stroke();
        ctx.restore();

        G.drawNode(ctx, xGwA, laneY, "gwA", "Split DNS", "#00C2FF", "gate");
        G.drawNode(ctx, xGwB, laneY, "gwB", "Tunnel DNS", "#00C2FF", "gate");

        const p = (t * 0.13) % 1;
        G.drawPacket(ctx, xGwA + (xInet - xGwA) * p, laneY - 14 - Math.sin(p * Math.PI * 0.65) * Math.min(54, sH * 0.28), "plaintext", "UDP 53", "vpnlab.hust.test", 0.72);
        G.drawPacket(ctx, xGwA + (xGwB - xGwA) * p, laneY, "wg", "0 DNS leaks", "ENCRYPTED", 0.76);

        G.drawDrDoom(ctx, xInet + 42, doomY, scale, "smug", "Captured: vpnlab.hust.test!", t);
      }
    }
  }

  // ---------- Main 60 FPS Loop ----------
  let lastTs = performance.now();
  function frame(now) {
    const dt = Math.min(0.05, (now - lastTs) / 1000);
    lastTs = now;
    const t = now / 1000;
    const st = (now - sceneStartTime) / 1000;
    const w = window.innerWidth;
    const h = window.innerHeight;
    const sc = scenes[currentIndex];
    const bounds = getStageBounds(h);

    // Dynamically adjust Earth camera target so globe NEVER crowds upper text!
    if (sc.camera === "globe" || sc.camera === "outro") {
      const rFrac = sc.camera === "outro" ? 0.31 : 0.34;
      const minTopFrac = (bounds.sTop + 8) / h;
      cam.targetRFrac = rFrac;
      cam.targetYFrac = Math.max(0.76, minTopFrac + rFrac);
      cam.targetTiltLat = 26;
    } else {
      cam.targetRFrac = 0.90;
      // Put Earth horizon neatly below upper text while keeping lower half filled with continents & hubs
      cam.targetYFrac = Math.max(1.48, bounds.sTop / h + 0.96);
      cam.targetTiltLat = 34;
    }

    const damp = 1 - Math.exp(-dt * 4.5);
    cam.earthYFrac += (cam.targetYFrac - cam.earthYFrac) * damp;
    cam.earthRFrac += (cam.targetRFrac - cam.earthRFrac) * damp;
    cam.tiltLat += (cam.targetTiltLat - cam.tiltLat) * damp;
    cam.rotLon = (cam.rotLon + dt * 3.0) % 360;

    if (lineAnim.wave < 1) {
      lineAnim.wave = Math.min(1, lineAnim.wave + dt * 1.15);
    }

    if (autoPlay) {
      const frac = Math.min(1, (now - sceneStartTime) / (sc.durationMs || 11000));
      elAutoplayBar.style.width = `${frac * 100}%`;
      if (frac >= 1) {
        if (currentIndex < scenes.length - 1) goToScene(currentIndex + 1);
        else toggleAutoPlay();
      }
    }

    G.drawSpace(ctx, w, h, t);

    const arcGrow = sc.stageMode === "globe_intro" && currentIndex === 0 ? Math.min(1, st / 2.6) : 1.0;
    G.drawCyberEarth(ctx, w * 0.5, h * cam.earthYFrac, h * cam.earthRFrac, cam.rotLon, cam.tiltLat, t, arcGrow);

    drawStageOverlay(sc, w, h, t, bounds);

    requestAnimationFrame(frame);
  }

  buildTimeline();
  goToScene(0);
  requestAnimationFrame(frame);
})();
