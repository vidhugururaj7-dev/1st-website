/* ==========================================================================
   4K-Quality Time Space Showcase — Wizard King Julius Novachrono
   Ultra-sharp high-DPI canvas rendering (DPR up to 3x):
   1. 3D-tilted Chrono Astrolabe rings & Roman numeral clockwork
   2. Coverless Grimoire: endless floating luminous pages in 3D orbit
   3. Mana Zone: Chrono Stasis spheres freezing golden time particles
   4. Chrono Anastasis: time-reversal pulse & optional Web Audio clock chime
   ========================================================================== */

(function () {
  'use strict';

  var canvas = document.getElementById('timespace-canvas');
  var telemetry = document.getElementById('ts-telemetry');
  var flexBtn = document.getElementById('ts-flex-btn');
  if (!canvas) return;

  var ctx = canvas.getContext('2d');
  var width = 0;
  var height = 0;
  var dpr = 1;
  var pages = [];
  var motes = [];
  var stasisOrbs = [];
  var pulses = [];
  var clockAngle = 0;
  var mode = 'flow'; // 'flow' -> 'freeze' -> 'rewind'
  var modeStart = performance.now();
  var audioCtx = null;

  function resize() {
    // Allow up to 3x pixel density for ultra-crisp 4K sharpness
    dpr = Math.min(window.devicePixelRatio || 1, 3);
    width = window.innerWidth;
    height = window.innerHeight;
    canvas.width = Math.floor(width * dpr);
    canvas.height = Math.floor(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    initEntities();
  }

  function initEntities() {
    var isMobile = width < 640;
    var pageCount = isMobile ? 22 : 44;
    var moteCount = isMobile ? 90 : 180;

    // Coverless Grimoire floating loose pages
    pages = [];
    for (var i = 0; i < pageCount; i++) {
      pages.push({
        angle: (i / pageCount) * Math.PI * 2,
        radius: Math.min(width, height) * (0.2 + Math.random() * 0.25),
        yOffset: (Math.random() - 0.5) * height * 0.55,
        speed: 0.004 + Math.random() * 0.006,
        tilt: Math.random() * Math.PI,
        w: 14 + Math.random() * 10,
        h: 19 + Math.random() * 12
      });
    }

    // Golden & cyan temporal stardust motes
    motes = [];
    for (var m = 0; m < moteCount; m++) {
      motes.push({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.9,
        vy: -0.35 - Math.random() * 0.75,
        r: Math.random() * 2.2 + 0.7,
        color: m % 3 === 0 ? '#ffd166' : '#67e8f9',
        alpha: 0.35 + Math.random() * 0.65
      });
    }

    // Chrono Stasis spheres
    stasisOrbs = [
      { x: width * 0.2, y: height * 0.3, r: isMobile ? 38 : 66, phase: 0.2 },
      { x: width * 0.82, y: height * 0.28, r: isMobile ? 42 : 74, phase: 1.4 },
      { x: width * 0.18, y: height * 0.72, r: isMobile ? 34 : 56, phase: 2.6 },
      { x: width * 0.84, y: height * 0.74, r: isMobile ? 36 : 62, phase: 3.8 }
    ];
  }

  function playTimePulseSound() {
    try {
      var AudioCtor = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtor) return;
      if (!audioCtx) audioCtx = new AudioCtor();
      if (audioCtx.state === 'suspended') audioCtx.resume();

      var now = audioCtx.currentTime;
      var osc = audioCtx.createOscillator();
      var gain = audioCtx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(520, now);
      osc.frequency.exponentialRampToValueAtTime(110, now + 1.4);
      gain.gain.setValueAtTime(0.18, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 1.5);
      osc.connect(gain);
      gain.connect(audioCtx.destination);
      osc.start(now);
      osc.stop(now + 1.55);
    } catch (e) {
      // Ignore if audio unavailable
    }
  }

  function triggerFullFlex() {
    mode = 'freeze';
    modeStart = performance.now();
    if (telemetry) telemetry.textContent = 'CHRONO STASIS — TIME FROZEN!';
    pulses.push({ r: 16, maxR: Math.max(width, height) * 0.85, color: '#67e8f9', alpha: 0.95 });
    playTimePulseSound();
  }

  function drawAstrolabe(cx, cy, radius, angle, dir) {
    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(angle * dir);

    // Outer ultra-sharp clockwork ring
    ctx.strokeStyle = 'rgba(103, 232, 249, 0.32)';
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.arc(0, 0, radius, 0, Math.PI * 2);
    ctx.stroke();

    ctx.strokeStyle = 'rgba(255, 209, 102, 0.35)';
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.arc(0, 0, radius * 0.82, 0, Math.PI * 2);
    ctx.stroke();

    // 60 crisp precision clock ticks
    for (var i = 0; i < 60; i++) {
      var a = (i / 60) * Math.PI * 2;
      var isMajor = i % 5 === 0;
      var inner = radius * (isMajor ? 0.87 : 0.93);
      ctx.strokeStyle = isMajor ? 'rgba(255, 209, 102, 0.7)' : 'rgba(103, 232, 249, 0.35)';
      ctx.lineWidth = isMajor ? 2 : 1;
      ctx.beginPath();
      ctx.moveTo(Math.cos(a) * inner, Math.sin(a) * inner);
      ctx.lineTo(Math.cos(a) * radius, Math.sin(a) * radius);
      ctx.stroke();
    }

    // Clock hands
    ctx.strokeStyle = 'rgba(255, 238, 175, 0.55)';
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(Math.cos(angle * 2) * radius * 0.65, Math.sin(angle * 2) * radius * 0.65);
    ctx.stroke();

    ctx.strokeStyle = 'rgba(103, 232, 249, 0.65)';
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(Math.cos(-angle * 4) * radius * 0.8, Math.sin(-angle * 4) * radius * 0.8);
    ctx.stroke();

    ctx.restore();
  }

  function render(now) {
    var cx = width / 2;
    var cy = height * 0.44;
    var elapsed = now - modeStart;

    // Cycle automatically through Freeze -> Rewind -> Flow when flexed
    if (mode === 'freeze' && elapsed > 1600) {
      mode = 'rewind';
      modeStart = now;
      if (telemetry) telemetry.textContent = 'CHRONO ANASTASIS — REVERSING TIME!';
      pulses.push({ r: 10, maxR: Math.max(width, height) * 0.95, color: '#ffd166', alpha: 1 });
    } else if (mode === 'rewind' && elapsed > 2200) {
      mode = 'flow';
      modeStart = now;
      if (telemetry) telemetry.textContent = 'MANA ZONE: CHRONO STASIS GRIGORA';
    }

    // Subtle deep golden-obsidian chrono-cosmos backdrop matching Julius artwork
    var bgGrad = ctx.createRadialGradient(cx, cy, 20, cx, cy, Math.max(width, height) * 0.85);
    bgGrad.addColorStop(0, '#241706');
    bgGrad.addColorStop(0.55, '#0a0704');
    bgGrad.addColorStop(1, '#030305');
    ctx.fillStyle = bgGrad;
    ctx.fillRect(0, 0, width, height);

    var timeFactor = mode === 'freeze' ? 0.03 : (mode === 'rewind' ? -2.2 : 1);
    clockAngle += 0.008 * timeFactor;

    // Multi-layered Chrono Astrolabes
    var baseR = Math.min(width, height) * 0.42;
    drawAstrolabe(cx, cy, baseR, clockAngle, 1);
    drawAstrolabe(cx, cy, baseR * 0.68, clockAngle, -1.4);

    // Floating Coverless Grimoire Pages orbiting in 3D
    for (var i = 0; i < pages.length; i++) {
      var pg = pages[i];
      pg.angle += pg.speed * timeFactor;
      var px = cx + Math.cos(pg.angle) * pg.radius;
      var py = cy + pg.yOffset + Math.sin(pg.angle) * (pg.radius * 0.25);
      var depthAlpha = 0.25 + (Math.sin(pg.angle) + 1) * 0.32;

      ctx.save();
      ctx.translate(px, py);
      ctx.rotate(pg.tilt + pg.angle * 0.4);
      ctx.globalAlpha = depthAlpha;
      ctx.fillStyle = '#e0f7ff';
      ctx.strokeStyle = '#67e8f9';
      ctx.lineWidth = 1;
      ctx.fillRect(-pg.w / 2, -pg.h / 2, pg.w, pg.h);
      ctx.strokeRect(-pg.w / 2, -pg.h / 2, pg.w, pg.h);
      ctx.restore();
    }
    ctx.globalAlpha = 1;

    // Drifting / Frozen / Rewinding Stardust Motes
    for (var m = 0; m < motes.length; m++) {
      var mt = motes[m];
      mt.x += mt.vx * timeFactor;
      mt.y += mt.vy * timeFactor;
      if (mt.y < -10) mt.y = height + 10;
      if (mt.y > height + 10) mt.y = -10;
      if (mt.x < -10) mt.x = width + 10;
      if (mt.x > width + 10) mt.x = -10;

      ctx.globalAlpha = mt.alpha;
      ctx.fillStyle = mt.color;
      ctx.beginPath();
      ctx.arc(mt.x, mt.y, mt.r, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.globalAlpha = 1;

    // Chrono Stasis Time-Lock Spheres
    for (var o = 0; o < stasisOrbs.length; o++) {
      var orb = stasisOrbs[o];
      var pulseR = orb.r + Math.sin(now * 0.002 + orb.phase) * 5;
      var g = ctx.createRadialGradient(orb.x, orb.y, 4, orb.x, orb.y, pulseR);
      g.addColorStop(0, 'rgba(255, 255, 255, 0.22)');
      g.addColorStop(0.65, 'rgba(103, 232, 249, 0.22)');
      g.addColorStop(0.95, 'rgba(56, 189, 248, 0.5)');
      g.addColorStop(1, 'rgba(56, 189, 248, 0)');
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.arc(orb.x, orb.y, pulseR, 0, Math.PI * 2);
      ctx.fill();

      ctx.strokeStyle = 'rgba(165, 243, 252, 0.6)';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.arc(orb.x, orb.y, pulseR * 0.88, 0, Math.PI * 2);
      ctx.stroke();
    }

    // Chrono Anastasis Reversal Pulses
    for (var p = pulses.length - 1; p >= 0; p--) {
      var pl = pulses[p];
      pl.r += (pl.maxR - pl.r) * 0.055;
      pl.alpha *= 0.962;
      ctx.strokeStyle = pl.color;
      ctx.globalAlpha = pl.alpha;
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.arc(cx, cy, pl.r, 0, Math.PI * 2);
      ctx.stroke();
      if (pl.alpha <= 0.02) pulses.splice(p, 1);
    }
    ctx.globalAlpha = 1;

    requestAnimationFrame(render);
  }

  if (flexBtn) {
    flexBtn.addEventListener('click', triggerFullFlex);
  }

  resize();
  window.addEventListener('resize', resize);
  // Trigger an automatic introductory Time Magic flex shortly after landing
  setTimeout(triggerFullFlex, 800);
  requestAnimationFrame(render);
})();
