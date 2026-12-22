/**
 * High-Detail 3D Cyber-Earth + Dense Global Mesh + Lean Angular Dr. Doom + Packet Engine:
 * - Dense 40+ city hubs and 75+ glowing warm-orange 3D elevated network arcs across real continents
 * - Lean, sharp, static-cape Dr. Doom illustration (no chubby round shapes, no wobbling cape)
 * - Clean technical packet visualization (no decorative orbital rings on outro)
 */

window.VPNGraphics = (() => {
  const DEG = Math.PI / 180;

  // Starfield in upper cosmic space
  const stars = Array.from({ length: 180 }, (_, i) => ({
    x: Math.abs((Math.sin(i * 127.1 + 311.7) * 43758.5453) % 1),
    y: Math.abs((Math.sin(i * 269.5 + 183.3) * 43758.5453) % 1),
    r: 0.7 + ((i * 19) % 10) * 0.20,
    phase: (i * 0.81) % (Math.PI * 2),
    speed: 0.5 + (i % 5) * 0.30,
    hue: i % 8 === 0 ? "#7dd3fc" : i % 11 === 0 ? "#fed7aa" : "#ffffff"
  }));

  // Realistic continent polygons in (lon, lat) degrees
  const CONTINENTS = [
    [[-165,64],[-142,69],[-120,69],[-95,68],[-78,62],[-62,52],[-66,44],[-76,35],[-81,25],[-90,21],[-98,19],[-105,21],[-114,31],[-124,41],[-126,50],[-140,60],[-155,58]],
    [[-80,10],[-70,12],[-60,8],[-50,0],[-35,-6],[-38,-18],[-48,-26],[-56,-36],[-66,-46],[-69,-55],[-74,-46],[-72,-32],[-72,-18],[-81,-5]],
    [[-10,36],[-9,43],[-2,48],[4,52],[10,56],[16,64],[26,70],[42,68],[50,58],[40,48],[30,45],[22,38],[14,41],[6,44],[0,40]],
    [[-16,15],[-12,28],[0,36],[12,35],[24,32],[34,30],[42,14],[50,11],[42,-4],[38,-18],[28,-33],[18,-34],[14,-20],[10,-4],[4,5],[-8,6]],
    [[42,68],[72,72],[108,73],[142,68],[162,60],[146,48],[135,38],[124,36],[121,24],[109,18],[105,10],[100,14],[96,20],[88,22],[78,8],[68,22],[58,25],[48,30],[36,38],[46,52]],
    [[96,5],[105,-5],[118,-8],[128,-5],[116,2],[104,1]],
    [[114,-22],[128,-14],[142,-12],[152,-26],[148,-38],[136,-35],[116,-34]],
    [[-52,62],[-42,60],[-24,70],[-22,81],[-44,82],[-58,74]],
    [[130,32],[136,35],[141,38],[144,44],[140,41],[133,34]],
    [[-6,50],[-5,55],[-2,58],[1,53],[1,51]]
  ];

  // Dense global Internet PoP / IXP hubs (40 cities spanning all continents)
  const HUBS = [
    { lon: -149, lat: 61 }, { lon: -123, lat: 49 }, { lon: -122, lat: 38 }, { lon: -118, lat: 34 },
    { lon: -105, lat: 40 }, { lon: -99, lat: 19 },  { lon: -95, lat: 30 },  { lon: -88, lat: 42 },
    { lon: -80, lat: 25 },  { lon: -74, lat: 41 },  { lon: -79, lat: 44 },  { lon: -63, lat: 45 },
    { lon: -74, lat: 5 },   { lon: -77, lat: -12 }, { lon: -71, lat: -33 }, { lon: -58, lat: -35 },
    { lon: -46, lat: -23 }, { lon: -38, lat: -4 },  { lon: -22, lat: 64 },  { lon: -9, lat: 39 },
    { lon: -4, lat: 40 },   { lon: 0, lat: 51 },    { lon: 2, lat: 49 },    { lon: 5, lat: 52 },
    { lon: 9, lat: 50 },    { lon: 12, lat: 42 },   { lon: 18, lat: 59 },   { lon: 21, lat: 52 },
    { lon: 29, lat: 41 },   { lon: 37, lat: 56 },   { lon: 31, lat: 30 },   { lon: 3, lat: 6 },
    { lon: 37, lat: -1 },   { lon: 28, lat: -26 },  { lon: 55, lat: 25 },   { lon: 73, lat: 19 },
    { lon: 77, lat: 28 },   { lon: 88, lat: 22 },   { lon: 106, lat: 21 },  { lon: 104, lat: 1 },
    { lon: 114, lat: 22 },  { lon: 116, lat: 40 },  { lon: 121, lat: 31 },  { lon: 127, lat: 37 },
    { lon: 140, lat: 36 },  { lon: 151, lat: -34 }, { lon: 116, lat: -32 }, { lon: 69, lat: 55 }
  ];

  // Dense global fiber/backbone arcs (76 links)
  const MESH_LINKS = [
    [0,1],[1,2],[2,3],[2,4],[3,5],[4,7],[5,6],[6,8],[7,10],[10,9],[9,11],[8,9],[6,7],[4,6],
    [8,12],[12,13],[13,14],[14,15],[15,16],[16,17],[17,12],[8,17],[5,12],
    [9,18],[11,21],[9,21],[9,20],[8,19],[17,19],[18,21],[18,26],
    [19,20],[20,22],[21,22],[21,23],[22,24],[23,24],[24,25],[24,27],[23,26],[26,29],[27,29],[25,28],[28,29],[24,28],
    [20,30],[25,30],[28,30],[20,31],[31,32],[32,33],[31,33],[30,32],[16,33],[17,31],
    [28,34],[30,34],[29,47],[47,41],[34,35],[34,36],[35,36],[36,37],[35,39],[37,38],[37,39],[38,39],[38,40],[38,41],
    [40,42],[41,42],[41,43],[42,43],[42,44],[43,44],[40,44],[39,40],[39,46],[39,45],[46,45],[44,45],
    [44,0],[44,1],[44,2],[45,3],[29,34],[24,34],[21,25],[30,35],[36,41],[47,36]
  ];

  // Dense cyan sub-surface continental web
  const LAND_WEB = [
    [0,1],[1,4],[4,10],[10,11],[2,4],[3,6],[6,8],[12,17],[13,16],[14,16],[19,22],[22,25],[21,24],[24,27],[26,27],[27,28],[28,29],
    [29,47],[47,41],[30,34],[34,36],[36,37],[35,37],[37,38],[38,40],[40,42],[41,42],[42,43],[43,44],[38,39],[39,46],[46,45],[31,32],[32,33]
  ];

  function roundRect(ctx, x, y, w, h, r) {
    ctx.beginPath();
    ctx.roundRect(x, y, w, h, r);
  }

  function project3D(lonDeg, latDeg, rotLonDeg, tiltLatDeg, cx, cy, R, altitude = 1.0) {
    const lam = (lonDeg + rotLonDeg) * DEG;
    const phi = latDeg * DEG;
    const tLat = tiltLatDeg * DEG;

    const x0 = Math.cos(phi) * Math.sin(lam);
    const y0 = Math.sin(phi);
    const z0 = Math.cos(phi) * Math.cos(lam);

    const y1 = y0 * Math.cos(tLat) - z0 * Math.sin(tLat);
    const z1 = y0 * Math.sin(tLat) + z0 * Math.cos(tLat);

    return {
      x: cx + x0 * R * altitude,
      y: cy - y1 * R * altitude,
      z: z1
    };
  }

  // ---------- 1. Deep Cosmic Space Background ----------
  function drawSpace(ctx, w, h, t) {
    const bg = ctx.createLinearGradient(0, 0, 0, h);
    bg.addColorStop(0, "#020612");
    bg.addColorStop(0.50, "#061126");
    bg.addColorStop(1, "#0A1E3E");
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, w, h);

    const glow = ctx.createRadialGradient(w * 0.5, h * 0.74, 20, w * 0.5, h * 0.74, w * 0.58);
    glow.addColorStop(0, "rgba(14, 116, 194, 0.25)");
    glow.addColorStop(0.55, "rgba(8, 47, 94, 0.12)");
    glow.addColorStop(1, "rgba(2, 6, 18, 0)");
    ctx.fillStyle = glow;
    ctx.fillRect(0, 0, w, h);

    for (const s of stars) {
      const alpha = 0.25 + 0.65 * (0.5 + 0.5 * Math.sin(t * s.speed + s.phase));
      ctx.globalAlpha = alpha;
      ctx.fillStyle = s.hue;
      ctx.beginPath();
      ctx.arc(s.x * w, s.y * h * 0.72, s.r, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.globalAlpha = 1;
  }

  // ---------- 2. 3D Cyber-Earth with Real Continents + Dense Warm-Orange Network Mesh ----------
  function drawCyberEarth(ctx, cx, cy, R, rotLonDeg, tiltLatDeg, t, arcGrow = 1.0) {
    ctx.save();

    // Soft atmospheric rim glow
    const atmo = ctx.createRadialGradient(cx, cy, R * 0.90, cx, cy, R * 1.16);
    atmo.addColorStop(0, "rgba(56, 189, 248, 0.38)");
    atmo.addColorStop(0.35, "rgba(14, 165, 233, 0.18)");
    atmo.addColorStop(1, "rgba(14, 165, 233, 0)");
    ctx.fillStyle = atmo;
    ctx.beginPath();
    ctx.arc(cx, cy, R * 1.16, 0, Math.PI * 2);
    ctx.fill();

    // Clipped sphere
    ctx.save();
    ctx.beginPath();
    ctx.arc(cx, cy, R, 0, Math.PI * 2);
    ctx.clip();

    const ocean = ctx.createRadialGradient(cx, cy - R * 0.45, R * 0.12, cx, cy, R * 1.05);
    ocean.addColorStop(0, "#103B6B");
    ocean.addColorStop(0.5, "#071E3C");
    ocean.addColorStop(1, "#020918");
    ctx.fillStyle = ocean;
    ctx.fillRect(cx - R, cy - R, R * 2, R * 2);

    // Subtle lat/lon graticules
    ctx.strokeStyle = "rgba(56, 189, 248, 0.09)";
    ctx.lineWidth = 0.9;
    for (let lat = -60; lat <= 60; lat += 30) {
      ctx.beginPath();
      let started = false;
      for (let lon = -180; lon <= 180; lon += 10) {
        const pt = project3D(lon, lat, rotLonDeg, tiltLatDeg, cx, cy, R);
        if (pt.z > -0.05) {
          if (!started) { ctx.moveTo(pt.x, pt.y); started = true; }
          else ctx.lineTo(pt.x, pt.y);
        } else started = false;
      }
      ctx.stroke();
    }
    for (let lon = -180; lon < 180; lon += 30) {
      ctx.beginPath();
      let started = false;
      for (let lat = -80; lat <= 80; lat += 10) {
        const pt = project3D(lon, lat, rotLonDeg, tiltLatDeg, cx, cy, R);
        if (pt.z > -0.05) {
          if (!started) { ctx.moveTo(pt.x, pt.y); started = true; }
          else ctx.lineTo(pt.x, pt.y);
        } else started = false;
      }
      ctx.stroke();
    }

    // 3D-projected Continents with crisp ice-blue coastlines & coastal dots
    for (const poly of CONTINENTS) {
      const projected = poly.map(([lon, lat]) => project3D(lon, lat, rotLonDeg, tiltLatDeg, cx, cy, R));
      if (projected.filter((p) => p.z > -0.08).length < 3) continue;

      ctx.beginPath();
      let open = false;
      for (const pt of projected) {
        if (pt.z > -0.15) {
          if (!open) { ctx.moveTo(pt.x, pt.y); open = true; }
          else ctx.lineTo(pt.x, pt.y);
        }
      }
      ctx.closePath();

      ctx.fillStyle = "rgba(56, 189, 248, 0.25)";
      ctx.fill();
      ctx.strokeStyle = "rgba(186, 230, 253, 0.74)";
      ctx.lineWidth = 1.5;
      ctx.stroke();

      ctx.fillStyle = "rgba(224, 242, 254, 0.85)";
      for (const pt of projected) {
        if (pt.z > 0.08) {
          ctx.beginPath();
          ctx.arc(pt.x, pt.y, 1.4, 0, Math.PI * 2);
          ctx.fill();
        }
      }
    }

    // Sub-surface cyan network web on continents
    ctx.strokeStyle = "rgba(96, 165, 250, 0.28)";
    ctx.lineWidth = 1.0;
    for (const [ai, bi] of LAND_WEB) {
      const a = project3D(HUBS[ai].lon, HUBS[ai].lat, rotLonDeg, tiltLatDeg, cx, cy, R);
      const b = project3D(HUBS[bi].lon, HUBS[bi].lat, rotLonDeg, tiltLatDeg, cx, cy, R);
      if (a.z > 0 && b.z > 0) {
        ctx.beginPath();
        ctx.moveTo(a.x, a.y);
        ctx.lineTo(b.x, b.y);
        ctx.stroke();
      }
    }

    // Horizon top-edge bright rim
    const rim = ctx.createRadialGradient(cx, cy, R * 0.83, cx, cy, R);
    rim.addColorStop(0, "rgba(56, 189, 248, 0)");
    rim.addColorStop(0.86, "rgba(56, 189, 248, 0.14)");
    rim.addColorStop(1, "rgba(186, 230, 253, 0.52)");
    ctx.fillStyle = rim;
    ctx.fillRect(cx - R, cy - R, R * 2, R * 2);

    ctx.restore(); // End clip

    // Dense 3D elevated warm-orange global arcs (same unified warm color as reference)
    const hubProj = HUBS.map((h) => ({
      ...h,
      ...project3D(h.lon, h.lat, rotLonDeg, tiltLatDeg, cx, cy, R, 1.0)
    }));

    for (let i = 0; i < MESH_LINKS.length; i++) {
      const [ai, bi] = MESH_LINKS[i];
      const A = hubProj[ai];
      const B = hubProj[bi];
      if (A.z < -0.10 && B.z < -0.10) continue;

      const linkDelay = (i / MESH_LINKS.length) * 0.55;
      const g = Math.max(0, Math.min(1, (arcGrow - linkDelay) / 0.45));
      if (g <= 0) continue;

      const avgZ = (A.z + B.z) * 0.5;
      const depthAlpha = Math.max(0.14, Math.min(0.92, 0.26 + avgZ * 0.72));

      let midLon = (A.lon + B.lon) * 0.5;
      if (Math.abs(A.lon - B.lon) > 180) {
        midLon = ((A.lon + B.lon + 360) * 0.5) % 360;
        if (midLon > 180) midLon -= 360;
      }
      const midLat = (A.lat + B.lat) * 0.5;
      const dist = Math.hypot(A.x - B.x, A.y - B.y);
      const lift = 1.05 + Math.min(0.22, (dist / R) * 0.17);
      const M = project3D(midLon, midLat, rotLonDeg, tiltLatDeg, cx, cy, R, lift);

      ctx.save();
      ctx.globalAlpha = depthAlpha;
      ctx.strokeStyle = "#FF9F43";
      ctx.lineWidth = avgZ > 0.40 ? 2.0 : 1.15;
      ctx.shadowColor = "#FF9F43";
      ctx.shadowBlur = avgZ > 0.40 ? 10 : 4;

      ctx.beginPath();
      const steps = 20;
      for (let s = 0; s <= steps; s++) {
        const u = (s / steps) * g;
        const px = (1 - u) * (1 - u) * A.x + 2 * (1 - u) * u * M.x + u * u * B.x;
        const py = (1 - u) * (1 - u) * A.y + 2 * (1 - u) * u * M.y + u * u * B.y;
        if (s === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.stroke();

      if (avgZ > 0.35 && g > 0.9) {
        ctx.strokeStyle = "rgba(255, 247, 237, 0.65)";
        ctx.lineWidth = 0.75;
        ctx.stroke();

        // Slow, smooth pulse traveling along foreground arcs
        const u = (t * 0.16 + i * 0.13) % 1;
        const px = (1 - u) * (1 - u) * A.x + 2 * (1 - u) * u * M.x + u * u * B.x;
        const py = (1 - u) * (1 - u) * A.y + 2 * (1 - u) * u * M.y + u * u * B.y;
        ctx.fillStyle = "#FFF7ED";
        ctx.shadowColor = "#FF9F43";
        ctx.shadowBlur = 10;
        ctx.beginPath();
        ctx.arc(px, py, 2.4, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    }

    // Dense glowing warm-orange city hub nodes (48 PoPs)
    for (let i = 0; i < hubProj.length; i++) {
      const H = hubProj[i];
      if (H.z <= 0.02) continue;

      const pulse = 0.88 + 0.18 * Math.sin(t * 2.0 + i * 0.9);
      const nodeSize = (2.8 + H.z * 4.4) * pulse;

      const halo = ctx.createRadialGradient(H.x, H.y, 0.4, H.x, H.y, nodeSize * 3.0);
      halo.addColorStop(0, "rgba(255, 251, 235, 0.96)");
      halo.addColorStop(0.28, "rgba(255, 169, 77, 0.72)");
      halo.addColorStop(1, "rgba(255, 130, 30, 0)");
      ctx.fillStyle = halo;
      ctx.beginPath();
      ctx.arc(H.x, H.y, nodeSize * 3.0, 0, Math.PI * 2);
      ctx.fill();

      if (H.z > 0.50) {
        ctx.strokeStyle = "rgba(255, 247, 237, 0.82)";
        ctx.lineWidth = 1.0;
        const arm = nodeSize * 2.0;
        ctx.beginPath();
        ctx.moveTo(H.x - arm, H.y); ctx.lineTo(H.x + arm, H.y);
        ctx.moveTo(H.x, H.y - arm); ctx.lineTo(H.x, H.y + arm);
        ctx.stroke();
      }
    }

    ctx.restore();
  }

  // ---------- 3. FULL-BODIED HIGH-DETAIL Dr. Doom (classic commanding silhouette, ultra-subtle cape sway) ----------
  function drawDrDoom(ctx, x, y, scale, state, bubbleText, t = 0) {
    ctx.save();
    // Ultra-gentle, barely perceptible cape hem drift; body stays completely still & commanding
    const capeSway = Math.sin(t * 1.1) * 1.4;
    ctx.translate(x, y);
    ctx.scale(scale, scale);

    // Subtle sinister ambient aura
    const auraCol =
      state === "smug"
        ? "rgba(34, 197, 94, 0.24)"
        : state === "blocked"
        ? "rgba(255, 77, 109, 0.26)"
        : "rgba(250, 204, 21, 0.20)";
    const aura = ctx.createRadialGradient(0, 6, 12, 0, 6, 84);
    aura.addColorStop(0, auraCol);
    aura.addColorStop(1, "rgba(0,0,0,0)");
    ctx.fillStyle = aura;
    ctx.beginPath();
    ctx.arc(0, 6, 84, 0, Math.PI * 2);
    ctx.fill();

    // 1) Commanding royal emerald cape (almost static, micro-sway at hem)
    ctx.fillStyle = "#0F3D22";
    ctx.beginPath();
    ctx.moveTo(-36, -6);
    ctx.bezierCurveTo(-60 + capeSway, 18, -58 + capeSway, 54, -44 + capeSway, 72);
    ctx.lineTo(44 - capeSway, 72);
    ctx.bezierCurveTo(58 - capeSway, 54, 60 - capeSway, 18, 36, -6);
    ctx.closePath();
    ctx.fill();

    // Cape inner folds
    ctx.fillStyle = "#166534";
    ctx.beginPath();
    ctx.moveTo(-32, -2);
    ctx.quadraticCurveTo(-48 + capeSway * 0.6, 34, -34 + capeSway * 0.5, 68);
    ctx.lineTo(-14, 68);
    ctx.lineTo(-18, 12);
    ctx.closePath();
    ctx.fill();

    ctx.beginPath();
    ctx.moveTo(32, -2);
    ctx.quadraticCurveTo(48 - capeSway * 0.6, 34, 34 - capeSway * 0.5, 68);
    ctx.lineTo(14, 68);
    ctx.lineTo(18, 12);
    ctx.closePath();
    ctx.fill();

    // 2) Layered steel shoulder pauldrons
    for (const side of [-1, 1]) {
      ctx.save();
      ctx.scale(side, 1);
      const pGrad = ctx.createLinearGradient(16, 0, 44, 26);
      pGrad.addColorStop(0, "#CBD5E1");
      pGrad.addColorStop(0.55, "#64748B");
      pGrad.addColorStop(1, "#334155");
      ctx.fillStyle = pGrad;
      ctx.beginPath();
      ctx.ellipse(29, 12, 16, 11, 0.32, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = "#1E293B";
      ctx.lineWidth = 1.6;
      ctx.stroke();

      ctx.fillStyle = "#475569";
      ctx.beginPath();
      ctx.ellipse(33, 21, 13, 7, 0.4, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.restore();
    }

    // 3) Armored steel chest + royal emerald tunic
    const chestGrad = ctx.createLinearGradient(-26, 6, 26, 60);
    chestGrad.addColorStop(0, "#94A3B8");
    chestGrad.addColorStop(0.5, "#64748B");
    chestGrad.addColorStop(1, "#334155");
    ctx.fillStyle = chestGrad;
    roundRect(ctx, -26, 8, 52, 52, 14);
    ctx.fill();

    const tunicGrad = ctx.createLinearGradient(-20, 10, 20, 62);
    tunicGrad.addColorStop(0, "#22C55E");
    tunicGrad.addColorStop(0.5, "#15803D");
    tunicGrad.addColorStop(1, "#14532D");
    ctx.fillStyle = tunicGrad;
    roundRect(ctx, -21, 12, 42, 48, 9);
    ctx.fill();

    // Leather belt + golden buckle
    ctx.fillStyle = "#451A03";
    roundRect(ctx, -22, 46, 44, 9, 3);
    ctx.fill();
    ctx.fillStyle = "#F59E0B";
    ctx.strokeStyle = "#78350F";
    ctx.lineWidth = 1.4;
    roundRect(ctx, -8, 44.5, 16, 12, 2.5);
    ctx.fill();
    ctx.stroke();

    // 4) Iconic golden cape clasps + hanging golden chest chain
    ctx.strokeStyle = "#FBBF24";
    ctx.lineWidth = 2.6;
    ctx.setLineDash([3, 2]);
    ctx.beginPath();
    ctx.moveTo(-22, 15);
    ctx.quadraticCurveTo(0, 28, 22, 15);
    ctx.stroke();
    ctx.setLineDash([]);

    for (const cxPos of [-23, 23]) {
      const cGrad = ctx.createRadialGradient(cxPos - 2, 12, 1, cxPos, 14, 8.5);
      cGrad.addColorStop(0, "#FEF08A");
      cGrad.addColorStop(0.55, "#F59E0B");
      cGrad.addColorStop(1, "#92400E");
      ctx.fillStyle = cGrad;
      ctx.beginPath();
      ctx.arc(cxPos, 14, 8, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = "#78350F";
      ctx.lineWidth = 1.4;
      ctx.stroke();
      ctx.strokeStyle = "#FEF9C3";
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.arc(cxPos, 14, 4.2, 0, Math.PI * 2);
      ctx.stroke();
    }

    // 5) Armored gauntlets + holographic packet analyzer
    ctx.fillStyle = "#64748B";
    ctx.strokeStyle = "#1E293B";
    ctx.lineWidth = 1.5;
    roundRect(ctx, -44, 24, 15, 22, 6);
    ctx.fill();
    ctx.stroke();

    ctx.save();
    ctx.translate(-48, 12);
    ctx.rotate(-0.18);
    ctx.fillStyle = "rgba(16, 185, 129, 0.24)";
    ctx.strokeStyle = "#34D399";
    ctx.lineWidth = 1.5;
    roundRect(ctx, -18, -14, 32, 22, 4);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = "#6EE7B7";
    ctx.fillRect(-13, -9, 18, 2.2);
    ctx.fillRect(-13, -4, 12, 2.2);
    ctx.fillRect(-13, 1, 20, 2.2);
    ctx.restore();

    ctx.fillStyle = "#94A3B8";
    roundRect(ctx, 30, 22, 15, 22, 6);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = "#CBD5E1";
    ctx.beginPath();
    ctx.arc(38, 42, 6, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // 6) Deep sculpted green hood
    ctx.fillStyle = "#15803D";
    ctx.beginPath();
    ctx.moveTo(-30, 12);
    ctx.bezierCurveTo(-36, -12, -30, -44, 0, -48);
    ctx.bezierCurveTo(30, -44, 36, -12, 30, 12);
    ctx.quadraticCurveTo(0, 18, -30, 12);
    ctx.closePath();
    ctx.fill();

    ctx.strokeStyle = "#4ADE80";
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.moveTo(-26, -2);
    ctx.bezierCurveTo(-28, -28, -18, -42, 0, -45);
    ctx.bezierCurveTo(18, -42, 28, -28, 26, -2);
    ctx.stroke();

    ctx.fillStyle = "#052E16";
    ctx.beginPath();
    ctx.ellipse(0, -14, 22, 25, 0, 0, Math.PI * 2);
    ctx.fill();

    // 7) Faceted metallic Dr. Doom iron mask
    const maskGrad = ctx.createLinearGradient(-18, -34, 18, 12);
    maskGrad.addColorStop(0, "#F1F5F9");
    maskGrad.addColorStop(0.45, "#CBD5E1");
    maskGrad.addColorStop(0.8, "#64748B");
    maskGrad.addColorStop(1, "#334155");
    ctx.fillStyle = maskGrad;
    ctx.beginPath();
    ctx.moveTo(-16, -28);
    ctx.quadraticCurveTo(0, -36, 16, -28);
    ctx.lineTo(18, -8);
    ctx.lineTo(13, 8);
    ctx.quadraticCurveTo(0, 14, -13, 8);
    ctx.lineTo(-18, -8);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = "#1E293B";
    ctx.lineWidth = 1.6;
    ctx.stroke();

    ctx.fillStyle = "rgba(15, 23, 42, 0.16)";
    ctx.beginPath();
    ctx.moveTo(0, -33); ctx.lineTo(16, -28); ctx.lineTo(18, -8); ctx.lineTo(13, 8); ctx.lineTo(0, 12);
    ctx.closePath();
    ctx.fill();

    ctx.strokeStyle = "#334155";
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.moveTo(-15, -20); ctx.lineTo(-4, -15); ctx.lineTo(0, -17); ctx.lineTo(4, -15); ctx.lineTo(15, -20);
    ctx.stroke();

    ctx.strokeStyle = "#475569";
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(0, -17); ctx.lineTo(-2.5, -5); ctx.lineTo(2.5, -5); ctx.closePath();
    ctx.stroke();

    ctx.fillStyle = "#334155";
    for (const [rx, ry] of [[-14, -22], [14, -22], [-15, -8], [15, -8], [-11, 3], [11, 3]]) {
      ctx.beginPath(); ctx.arc(rx, ry, 1.35, 0, Math.PI * 2); ctx.fill();
    }

    ctx.fillStyle = "#0F172A";
    ctx.beginPath(); ctx.moveTo(-13, -15); ctx.lineTo(-3, -12); ctx.lineTo(-5, -8); ctx.lineTo(-12, -10); ctx.closePath(); ctx.fill();
    ctx.beginPath(); ctx.moveTo(13, -15); ctx.lineTo(3, -12); ctx.lineTo(5, -8); ctx.lineTo(12, -10); ctx.closePath(); ctx.fill();

    const eyeCol = state === "smug" ? "#4ADE80" : state === "blocked" ? "#FF4D6D" : "#FACC15";
    ctx.fillStyle = eyeCol;
    ctx.shadowColor = eyeCol;
    ctx.shadowBlur = 12;
    ctx.beginPath(); ctx.moveTo(-11, -13.5); ctx.lineTo(-4.5, -11.5); ctx.lineTo(-6, -9.5); ctx.lineTo(-10.5, -10.8); ctx.closePath(); ctx.fill();
    ctx.beginPath(); ctx.moveTo(11, -13.5); ctx.lineTo(4.5, -11.5); ctx.lineTo(6, -9.5); ctx.lineTo(10.5, -10.8); ctx.closePath(); ctx.fill();
    ctx.shadowBlur = 0;

    ctx.fillStyle = "#0F172A";
    roundRect(ctx, -10, -1, 20, 8, 2.5);
    ctx.fill();
    ctx.strokeStyle = "#CBD5E1";
    ctx.lineWidth = 1.4;
    for (let gx = -7; gx <= 7; gx += 3.5) {
      ctx.beginPath(); ctx.moveTo(gx, -1); ctx.lineTo(gx, 7); ctx.stroke();
    }

    if (state === "confused") {
      ctx.fillStyle = "#FACC15";
      ctx.font = "900 18px Segoe UI, sans-serif";
      ctx.fillText("?", -36, -34);
      ctx.fillText("?", 26, -40);
    }

    ctx.fillStyle = "#86EFAC";
    ctx.font = "800 11.5px Segoe UI, sans-serif";
    ctx.textAlign = "center";
    ctx.fillText("HACKER", 0, 86);

    if (bubbleText) {
      ctx.font = "700 12px Segoe UI, sans-serif";
      const tw = ctx.measureText(bubbleText).width;
      const bw = tw + 22;
      const bh = 26;
      const bx = -bw / 2;
      const by = -82;
      ctx.fillStyle =
        state === "smug"
          ? "rgba(225, 29, 72, 0.92)"
          : state === "blocked"
          ? "rgba(6, 20, 42, 0.92)"
          : "rgba(15, 23, 42, 0.92)";
      ctx.strokeStyle =
        state === "smug" ? "#FDA4AF" : state === "blocked" ? "#00D4AA" : "#FACC15";
      ctx.lineWidth = 1.6;
      roundRect(ctx, bx, by, bw, bh, 13);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = "#FFFFFF";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText(bubbleText, 0, by + bh / 2);
    }

    ctx.restore();
  }

  // ---------- 4. Technical Packet Graphic (Envelope-inspired IP Packet Frame) ----------
  function drawPacket(ctx, x, y, style, label, extraBadge, scale = 1.0) {
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(scale, scale);

    const w = style === "plaintext" ? 72 : 82;
    const h = style === "plaintext" ? 42 : 46;

    if (style === "wg") {
      const trail = ctx.createLinearGradient(-w / 2 - 42, 0, -w / 2, 0);
      trail.addColorStop(0, "rgba(0, 194, 255, 0)");
      trail.addColorStop(1, "rgba(0, 194, 255, 0.55)");
      ctx.fillStyle = trail;
      roundRect(ctx, -w / 2 - 42, -h * 0.30, 42, h * 0.60, 5);
      ctx.fill();
    }

    const glowColor =
      style === "plaintext"
        ? "#FF4D6D"
        : style === "ipsec"
        ? "#FFB703"
        : style === "wg"
        ? "#00C2FF"
        : style === "ah_fail"
        ? "#EF4444"
        : "#00D4AA";
    ctx.shadowColor = glowColor;
    ctx.shadowBlur = 16;

    if (style === "plaintext") {
      // Exposed plaintext IP payload peeking out
      ctx.fillStyle = "#FFFFFF";
      roundRect(ctx, -w * 0.42, -h * 0.70, w * 0.84, h * 0.54, 4);
      ctx.fill();
      ctx.fillStyle = "#E11D48";
      ctx.font = "800 8.5px Consolas, monospace";
      ctx.textAlign = "center";
      ctx.fillText("10.1 -> 10.2", 0, -h * 0.42);

      ctx.fillStyle = "#FFF7E6";
      ctx.strokeStyle = "#FF4D6D";
      ctx.lineWidth = 2.2;
      roundRect(ctx, -w / 2, -h / 2, w, h, 7);
      ctx.fill();
      ctx.stroke();

      ctx.strokeStyle = "#FCA5A5";
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(-w / 2 + 4, -h / 2 + 4);
      ctx.lineTo(0, 3);
      ctx.lineTo(w / 2 - 4, -h / 2 + 4);
      ctx.stroke();
    } else {
      const bodyFill =
        style === "ipsec"
          ? "#1E1912"
          : style === "wg"
          ? "#072A44"
          : style === "ah_fail"
          ? "#450A0A"
          : "#053B30";
      ctx.fillStyle = bodyFill;
      ctx.strokeStyle = glowColor;
      ctx.lineWidth = 2.5;
      roundRect(ctx, -w / 2, -h / 2, w, h, 8);
      ctx.fill();
      ctx.stroke();

      ctx.strokeStyle = glowColor;
      ctx.globalAlpha = 0.60;
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.moveTo(-w / 2 + 6, -h / 2 + 5);
      ctx.lineTo(0, 3);
      ctx.lineTo(w / 2 - 6, -h / 2 + 5);
      ctx.stroke();
      ctx.globalAlpha = 1;

      ctx.fillStyle = glowColor;
      ctx.beginPath();
      ctx.arc(0, 4, 9, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = "#030712";
      roundRect(ctx, -3.8, 3, 7.6, 5.5, 1.5);
      ctx.fill();
      ctx.strokeStyle = "#030712";
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.arc(0, 3, 2.6, Math.PI, 0);
      ctx.stroke();
    }

    ctx.shadowBlur = 0;

    if (label) {
      ctx.fillStyle = "#F8FAFC";
      ctx.font = "700 11px Consolas, monospace";
      ctx.textAlign = "center";
      ctx.fillText(label, 0, h / 2 + 15);
    }

    if (extraBadge) {
      ctx.font = "800 9.5px Segoe UI, sans-serif";
      const tw = ctx.measureText(extraBadge).width + 12;
      ctx.fillStyle = glowColor;
      roundRect(ctx, -tw / 2, -h / 2 - 19, tw, 15, 7);
      ctx.fill();
      ctx.fillStyle = "#030712";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText(extraBadge, 0, -h / 2 - 11.5);
    }

    ctx.restore();
  }

  // ---------- 5. Network Nodes & Color-Wave Tunnel Line ----------
  function drawNode(ctx, x, y, title, sub, accent, kind = "host") {
    ctx.save();
    ctx.translate(x, y);

    const w = kind === "gate" ? 80 : 70;
    const h = kind === "gate" ? 48 : 42;

    ctx.fillStyle = "rgba(3, 10, 26, 0.90)";
    ctx.strokeStyle = accent;
    ctx.lineWidth = 2.2;
    ctx.shadowColor = accent;
    ctx.shadowBlur = 12;
    roundRect(ctx, -w / 2, -h / 2, w, h, 10);
    ctx.fill();
    ctx.stroke();
    ctx.shadowBlur = 0;

    ctx.fillStyle = "#FFFFFF";
    ctx.font = "800 12.5px Segoe UI, sans-serif";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(title, 0, -5);

    ctx.fillStyle = "#93C5FD";
    ctx.font = "600 9.5px Consolas, monospace";
    ctx.fillText(sub, 0, 10);

    ctx.restore();
  }

  function drawLineWithWave(ctx, x1, y1, x2, y2, fromColor, toColor, waveProgress, isDashed, showTunnelTube) {
    ctx.save();
    const wx = x1 + (x2 - x1) * waveProgress;
    const wy = y1 + (y2 - y1) * waveProgress;

    if (showTunnelTube) {
      ctx.strokeStyle = toColor;
      ctx.globalAlpha = 0.15;
      ctx.lineWidth = 32;
      ctx.lineCap = "round";
      ctx.beginPath();
      ctx.moveTo(x1, y1);
      ctx.lineTo(x2, y2);
      ctx.stroke();
      ctx.globalAlpha = 1;
    }

    if (isDashed) ctx.setLineDash([10, 8]);

    ctx.strokeStyle = toColor;
    ctx.lineWidth = 3.8;
    ctx.shadowColor = toColor;
    ctx.shadowBlur = 14;
    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.lineTo(wx, wy);
    ctx.stroke();

    if (waveProgress < 0.999) {
      ctx.strokeStyle = fromColor;
      ctx.shadowColor = fromColor;
      ctx.beginPath();
      ctx.moveTo(wx, wy);
      ctx.lineTo(x2, y2);
      ctx.stroke();

      ctx.fillStyle = "#FFFFFF";
      ctx.shadowColor = toColor;
      ctx.shadowBlur = 22;
      ctx.beginPath();
      ctx.arc(wx, wy, 8.5, 0, Math.PI * 2);
      ctx.fill();
    }

    ctx.setLineDash([]);
    ctx.restore();
  }

  return {
    drawSpace,
    drawCyberEarth,
    drawDrDoom,
    drawPacket,
    drawNode,
    drawLineWithWave,
    roundRect
  };
})();
