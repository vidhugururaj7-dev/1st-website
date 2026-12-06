/* ==========================================================================
   Shanks Anime Hub — Shared Script
   1. Safe localStorage helpers
   2. Ultra-realistic 3D-perspective sci-fi Big Bang (index.html)
   3. Tree Growth (tree.html)
   4. Hidden 5-second footer secret (all pages)
   ========================================================================== */

(function () {
  'use strict';

  var STORAGE_KEY = 'shanks_visited_pages';

  function getVisitedPages() {
    try {
      var raw = localStorage.getItem(STORAGE_KEY);
      var parsed = raw ? JSON.parse(raw) : [];
      return Array.isArray(parsed) ? parsed : [];
    } catch (err) {
      return [];
    }
  }

  function markPageVisited(pageName) {
    if (!pageName) return;
    try {
      var visited = getVisitedPages();
      if (visited.indexOf(pageName) === -1) {
        visited.push(pageName);
        localStorage.setItem(STORAGE_KEY, JSON.stringify(visited));
      }
    } catch (err) {
      // Ignore storage errors silently
    }
  }

  var currentPage = document.body.getAttribute('data-page');
  markPageVisited(currentPage);

  /* --------------------------------------------------------------------------
     ULTRA-REALISTIC SCI-FI BIG BANG (index.html)
     Slow, multi-stage cinematic sequence:
       1) collapse  (2.0s) — accretion spiral & gravitational compression
       2) ignition  (0.45s) — pinpoint silence & plasma fractures
       3) detonate  (2.7s) — KA-BOOM Planck flash, camera shake & 3D blast
       4) expand    (3.1s) — cosmic web filaments & blooming nebulae
       5) portals          — universe settles & reveals the 3 anime buttons
     -------------------------------------------------------------------------- */
  function initBigBang() {
    var canvas = document.getElementById('bigbang-canvas');
    var beginBtn = document.getElementById('begin-btn');
    var promptBox = document.getElementById('singularity-prompt');
    var bangHud = document.getElementById('bang-hud');
    var telemetryEl = document.getElementById('bang-telemetry');
    var skipBtn = document.getElementById('skip-bang-btn');
    var portalHub = document.getElementById('portal-hub');
    var replayBtn = document.getElementById('replay-bang-btn');
    if (!canvas || !beginBtn || !portalHub) return;

    var ctx = canvas.getContext('2d');
    var width = 0;
    var height = 0;
    var dpr = 1;
    var stars = [];
    var particles3D = [];
    var plasmaJets = [];
    var nebulae = [];
    var filaments = [];
    var shockwaves = [];
    var accretion = [];
    var fractures = [];
    var phase = 'idle'; // 'idle' -> 'collapse' -> 'ignition' -> 'detonate' -> 'expand' -> 'portals'
    var phaseStart = 0;
    var flashAlpha = 0;
    var shakePower = 0;
    var audioCtx = null;
    var reducedMotion = window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    function resizeCanvas() {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      buildStarfield();
    }

    function setTelemetry(text) {
      if (telemetryEl) telemetryEl.textContent = text;
    }

    // Pure Web Audio synthesizer for the slow rumble + KA-BOOM shockwave
    function playGravityRumble() {
      try {
        var AudioCtor = window.AudioContext || window.webkitAudioContext;
        if (!AudioCtor) return;
        if (!audioCtx) audioCtx = new AudioCtor();
        if (audioCtx.state === 'suspended') audioCtx.resume();

        var now = audioCtx.currentTime;
        var osc = audioCtx.createOscillator();
        var gain = audioCtx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(62, now);
        osc.frequency.exponentialRampToValueAtTime(28, now + 2.2);
        gain.gain.setValueAtTime(0.01, now);
        gain.gain.linearRampToValueAtTime(0.16, now + 1.8);
        gain.gain.linearRampToValueAtTime(0.001, now + 2.35);
        osc.connect(gain);
        gain.connect(audioCtx.destination);
        osc.start(now);
        osc.stop(now + 2.4);
      } catch (e) {
        // Audio is optional; ignore if blocked
      }
    }

    function playKaBoomSound() {
      try {
        if (!audioCtx) return;
        var now = audioCtx.currentTime;

        // 1. Deep sub-bass detonation impact
        var subOsc = audioCtx.createOscillator();
        var subGain = audioCtx.createGain();
        subOsc.type = 'triangle';
        subOsc.frequency.setValueAtTime(125, now);
        subOsc.frequency.exponentialRampToValueAtTime(24, now + 2.6);
        subGain.gain.setValueAtTime(0.42, now);
        subGain.gain.exponentialRampToValueAtTime(0.001, now + 2.8);
        subOsc.connect(subGain);
        subGain.connect(audioCtx.destination);
        subOsc.start(now);
        subOsc.stop(now + 2.85);

        // 2. Filtered broadband cosmic shockwave roar
        var bufLen = Math.floor(audioCtx.sampleRate * 2.4);
        var buffer = audioCtx.createBuffer(1, bufLen, audioCtx.sampleRate);
        var data = buffer.getChannelData(0);
        for (var i = 0; i < bufLen; i++) {
          data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (audioCtx.sampleRate * 0.9));
        }
        var noise = audioCtx.createBufferSource();
        noise.buffer = buffer;

        var filter = audioCtx.createBiquadFilter();
        filter.type = 'lowpass';
        filter.frequency.setValueAtTime(1600, now);
        filter.frequency.exponentialRampToValueAtTime(120, now + 2.2);

        var noiseGain = audioCtx.createGain();
        noiseGain.gain.setValueAtTime(0.35, now);
        noiseGain.gain.exponentialRampToValueAtTime(0.001, now + 2.4);

        noise.connect(filter);
        filter.connect(noiseGain);
        noiseGain.connect(audioCtx.destination);
        noise.start(now);
      } catch (e) {
        // Ignore audio errors
      }
    }

    // Multi-temperature deep space stars
    function buildStarfield() {
      var count = width < 600 ? 75 : 155;
      var temps = ['#ffffff', '#cfe4ff', '#ffe6bf', '#9ec5ff'];
      stars = [];
      for (var i = 0; i < count; i++) {
        stars.push({
          x: Math.random() * width,
          y: Math.random() * height,
          r: Math.random() * 1.45 + 0.3,
          color: temps[i % temps.length],
          alpha: Math.random() * 0.7 + 0.15,
          twinkle: (Math.random() * 0.012 + 0.004) * (Math.random() < 0.5 ? 1 : -1)
        });
      }
    }

    // Swirling accretion dust & glowing spiral arms pulled into singularity
    function spawnAccretion() {
      accretion = [];
      var count = width < 600 ? 60 : 115;
      var startSpan = Math.min(width, height) * 0.44;
      for (var i = 0; i < count; i++) {
        accretion.push({
          angle: Math.random() * Math.PI * 2,
          dist: 65 + Math.random() * startSpan,
          baseDist: 65 + Math.random() * startSpan,
          speed: 0.02 + Math.random() * 0.032,
          size: Math.random() * 2.2 + 0.8,
          color: i % 3 === 0 ? '#89caff' : (i % 3 === 1 ? '#ffe3ad' : '#d2b4ff')
        });
      }

      // Cracks of light right before detonation
      fractures = [];
      for (var f = 0; f < 10; f++) {
        fractures.push({
          angle: (f / 10) * Math.PI * 2 + (Math.random() * 0.25),
          maxLen: 45 + Math.random() * 65,
          color: f % 2 === 0 ? '#ffffff' : '#8ad0ff'
        });
      }
    }

    // Full KA-BOOM blast: 3D particles, relativistic jets, 5 shockwaves & nebulae
    function spawnCosmicBlast() {
      var count = width < 600 ? 140 : 270;
      var colors = ['#ffffff', '#fff2d6', '#ffd166', '#ff8247', '#7cc6ff', '#c29eff', '#88f3d8'];
      particles3D = [];

      for (var i = 0; i < count; i++) {
        var theta = Math.random() * Math.PI * 2;
        var phi = Math.acos(2 * Math.random() - 1);
        // Slower, weightier velocities so particles linger across the screen
        var speed = 2.6 + Math.random() * 11.5;
        particles3D.push({
          x: 0,
          y: 0,
          z: 0,
          px: 0,
          py: 0,
          vx: Math.sin(phi) * Math.cos(theta) * speed,
          vy: Math.sin(phi) * Math.sin(theta) * speed,
          vz: Math.cos(phi) * speed - 4.2,
          size: Math.random() * 2.8 + 0.9,
          color: colors[i % colors.length],
          alpha: 1
        });
      }

      // High-energy relativistic plasma jets shooting radially outward
      plasmaJets = [];
      var jetCount = width < 600 ? 14 : 24;
      for (var j = 0; j < jetCount; j++) {
        var ja = (j / jetCount) * Math.PI * 2 + (Math.random() - 0.5) * 0.18;
        plasmaJets.push({
          angle: ja,
          inner: 8,
          outer: 16,
          speed: 7 + Math.random() * 7,
          maxLen: Math.max(width, height) * (0.45 + Math.random() * 0.25),
          color: j % 2 === 0 ? '#ffd789' : '#8ad0ff',
          alpha: 0.95
        });
      }

      // Multi-layered cosmic nebula clouds
      nebulae = [];
      var cloudColors = [
        'rgba(86, 152, 255, 0.2)',
        'rgba(255, 138, 71, 0.17)',
        'rgba(164, 118, 255, 0.18)',
        'rgba(92, 224, 184, 0.13)'
      ];
      for (var c = 0; c < 8; c++) {
        var a = (c / 8) * Math.PI * 2 + Math.random() * 0.35;
        nebulae.push({
          angle: a,
          dist: 0,
          maxDist: Math.min(width, height) * (0.18 + Math.random() * 0.25),
          radius: Math.min(width, height) * (0.2 + Math.random() * 0.14),
          color: cloudColors[c % cloudColors.length],
          alpha: 0
        });
      }

      // Cosmic web filaments connecting expanding matter nodes
      filaments = [];
      var nodeCount = 12;
      for (var k = 0; k < nodeCount; k++) {
        var fa = (k / nodeCount) * Math.PI * 2 + Math.random() * 0.25;
        filaments.push({
          angle: fa,
          dist: 20,
          maxDist: Math.min(width, height) * (0.26 + Math.random() * 0.18)
        });
      }

      // 5 slow, sweeping spacetime shockwaves
      var maxR = Math.max(width, height) * 0.9;
      shockwaves = [
        { r: 4, maxR: maxR, color: '#ffffff', width: 7, alpha: 1.0, rate: 0.048, fade: 0.974 },
        { r: 2, maxR: maxR * 0.88, color: '#99d6ff', width: 4.5, alpha: 0.92, rate: 0.038, fade: 0.976 },
        { r: 2, maxR: maxR * 0.75, color: '#ffc266', width: 3.5, alpha: 0.88, rate: 0.031, fade: 0.978 },
        { r: 2, maxR: maxR * 0.62, color: '#ff7a4d', width: 2.8, alpha: 0.82, rate: 0.025, fade: 0.98 },
        { r: 2, maxR: maxR * 0.5, color: '#c49eff', width: 2.2, alpha: 0.78, rate: 0.02, fade: 0.982 }
      ];

      flashAlpha = 1.0;
      shakePower = width < 600 ? 10 : 16;
      playKaBoomSound();
    }

    function showPortals() {
      phase = 'portals';
      shakePower = 0;
      if (promptBox) promptBox.classList.add('is-hidden');
      if (bangHud) bangHud.hidden = true;
      portalHub.hidden = false;
    }

    function startSequence() {
      if (phase !== 'idle' && phase !== 'portals') return;
      portalHub.hidden = true;
      if (promptBox) promptBox.classList.remove('is-hidden');
      beginBtn.classList.add('is-hidden');

      if (reducedMotion) {
        showPortals();
        return;
      }

      if (bangHud) bangHud.hidden = false;
      setTelemetry('SINGULARITY COMPRESSING...');
      phase = 'collapse';
      phaseStart = performance.now();
      spawnAccretion();
      playGravityRumble();
    }

    function render(now) {
      var cx = width / 2;
      var cy = height / 2;

      // Subtle motion trails during blast & cosmic expansion
      if (phase === 'detonate' || phase === 'expand') {
        ctx.fillStyle = 'rgba(3, 5, 10, 0.19)';
        ctx.fillRect(0, 0, width, height);
      } else {
        ctx.clearRect(0, 0, width, height);
      }

      // Apply damped camera shake during the KA-BOOM shockwave
      ctx.save();
      if (shakePower > 0.2) {
        var sxOff = (Math.random() - 0.5) * shakePower;
        var syOff = (Math.random() - 0.5) * shakePower;
        ctx.translate(sxOff, syOff);
        shakePower *= 0.94;
      }

      // Deep cosmos starfield
      for (var s = 0; s < stars.length; s++) {
        var st = stars[s];
        st.alpha += st.twinkle;
        if (st.alpha > 0.9 || st.alpha < 0.15) st.twinkle *= -1;
        ctx.globalAlpha = Math.max(0.1, st.alpha);
        ctx.fillStyle = st.color;
        ctx.beginPath();
        ctx.arc(st.x, st.y, st.r, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;

      var elapsed = now - phaseStart;

      // ACT 1: Slow Gravitational Compression (2.0s)
      if (phase === 'collapse') {
        var p = Math.min(elapsed / 2000, 1);
        for (var a = 0; a < accretion.length; a++) {
          var ac = accretion[a];
          ac.angle += ac.speed * (1 + p * 4.5);
          ac.dist = ac.baseDist * Math.pow(1 - p * 0.94, 1.35);
          var ax = cx + Math.cos(ac.angle) * ac.dist;
          var ay = cy + Math.sin(ac.angle) * ac.dist * 0.66;
          ctx.fillStyle = ac.color;
          ctx.globalAlpha = 0.35 + p * 0.6;
          ctx.beginPath();
          ctx.arc(ax, ay, ac.size * (1 - p * 0.35), 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.globalAlpha = 1;

        // Shrinking gravitational lensing ring & blinding core
        var coreR = 34 * (1 - p) + 3;
        var lensGrad = ctx.createRadialGradient(cx, cy, 1, cx, cy, coreR * 3.4);
        lensGrad.addColorStop(0, '#ffffff');
        lensGrad.addColorStop(0.28, 'rgba(138, 208, 255, 0.9)');
        lensGrad.addColorStop(0.65, 'rgba(255, 210, 130, 0.25)');
        lensGrad.addColorStop(1, 'rgba(0, 0, 0, 0)');
        ctx.fillStyle = lensGrad;
        ctx.beginPath();
        ctx.arc(cx, cy, coreR * 3.4, 0, Math.PI * 2);
        ctx.fill();

        if (p >= 1) {
          phase = 'ignition';
          phaseStart = now;
          setTelemetry('PLANCK IGNITION — CRITICAL MASS');
        }
      }

      // ACT 2: Pinpoint Tension & Plasma Fractures (0.48s)
      if (phase === 'ignition') {
        var p2 = Math.min(elapsed / 480, 1);
        for (var f = 0; f < fractures.length; f++) {
          var fr = fractures[f];
          var len = fr.maxLen * p2;
          ctx.strokeStyle = fr.color;
          ctx.globalAlpha = 0.85;
          ctx.lineWidth = 1.8;
          ctx.beginPath();
          ctx.moveTo(cx, cy);
          ctx.lineTo(cx + Math.cos(fr.angle) * len, cy + Math.sin(fr.angle) * len);
          ctx.stroke();
        }
        ctx.globalAlpha = 1;
        ctx.fillStyle = '#ffffff';
        ctx.beginPath();
        ctx.arc(cx, cy, 4 + p2 * 8, 0, Math.PI * 2);
        ctx.fill();

        if (p2 >= 1) {
          phase = 'detonate';
          phaseStart = now;
          setTelemetry('KA-BOOM · COSMIC INFLATION');
          spawnCosmicBlast();
        }
      }

      // ACT 3 & 4: Relativistic KA-BOOM, Nebulae & Cosmic Web Expansion
      if (phase === 'detonate' || phase === 'expand' || phase === 'portals') {
        // Expanding multi-color nebulae
        for (var n = 0; n < nebulae.length; n++) {
          var nb = nebulae[n];
          nb.dist += (nb.maxDist - nb.dist) * 0.018;
          nb.alpha = Math.min(nb.alpha + 0.014, 1);
          var nx = cx + Math.cos(nb.angle) * nb.dist;
          var ny = cy + Math.sin(nb.angle) * nb.dist * 0.72;
          var g = ctx.createRadialGradient(nx, ny, 4, nx, ny, nb.radius);
          g.addColorStop(0, nb.color);
          g.addColorStop(1, 'rgba(0, 0, 0, 0)');
          ctx.globalAlpha = nb.alpha;
          ctx.fillStyle = g;
          ctx.beginPath();
          ctx.arc(nx, ny, nb.radius, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.globalAlpha = 1;

        // Delicate cosmic web filaments during expansion
        if (phase === 'expand' || phase === 'portals') {
          var webAlpha = phase === 'expand' ? Math.min(elapsed / 2000, 0.25) : 0.16;
          ctx.strokeStyle = 'rgba(155, 210, 255, ' + webAlpha + ')';
          ctx.lineWidth = 1;
          for (var fn = 0; fn < filaments.length; fn++) {
            var fNode = filaments[fn];
            fNode.dist += (fNode.maxDist - fNode.dist) * 0.015;
            var fx1 = cx + Math.cos(fNode.angle) * fNode.dist;
            var fy1 = cy + Math.sin(fNode.angle) * fNode.dist * 0.72;
            var nextNode = filaments[(fn + 1) % filaments.length];
            var fx2 = cx + Math.cos(nextNode.angle) * nextNode.dist;
            var fy2 = cy + Math.sin(nextNode.angle) * nextNode.dist * 0.72;
            ctx.beginPath();
            ctx.moveTo(fx1, fy1);
            ctx.lineTo(fx2, fy2);
            ctx.stroke();
          }
        }

        // Relativistic plasma jets
        for (var j = 0; j < plasmaJets.length; j++) {
          var jt = plasmaJets[j];
          if (jt.alpha <= 0.02) continue;
          jt.outer = Math.min(jt.maxLen, jt.outer + jt.speed);
          jt.inner += jt.speed * 0.55;
          jt.alpha *= 0.968;
          ctx.strokeStyle = jt.color;
          ctx.globalAlpha = jt.alpha;
          ctx.lineWidth = 2.4;
          ctx.beginPath();
          ctx.moveTo(cx + Math.cos(jt.angle) * jt.inner, cy + Math.sin(jt.angle) * jt.inner);
          ctx.lineTo(cx + Math.cos(jt.angle) * jt.outer, cy + Math.sin(jt.angle) * jt.outer);
          ctx.stroke();
        }
        ctx.globalAlpha = 1;

        // 5 slow relativistic shockwaves
        for (var w = 0; w < shockwaves.length; w++) {
          var sw = shockwaves[w];
          if (sw.alpha <= 0.015) continue;
          sw.r += (sw.maxR - sw.r) * sw.rate;
          sw.alpha *= sw.fade;
          ctx.strokeStyle = sw.color;
          ctx.globalAlpha = sw.alpha;
          ctx.lineWidth = sw.width;
          ctx.beginPath();
          ctx.arc(cx, cy, sw.r, 0, Math.PI * 2);
          ctx.stroke();
        }
        ctx.globalAlpha = 1;

        // 3D perspective cosmic debris & newly forged stars
        var focal = 360;
        var speedScale = phase === 'portals' ? 0.08 : (phase === 'expand' ? 0.45 : 1);
        var drag = phase === 'portals' ? 0.995 : 0.985;
        for (var i = 0; i < particles3D.length; i++) {
          var pt = particles3D[i];
          var oldScale = focal / Math.max(focal + pt.z, 25);
          pt.px = cx + pt.x * oldScale;
          pt.py = cy + pt.y * oldScale;

          pt.x += pt.vx * speedScale;
          pt.y += pt.vy * speedScale;
          pt.z += pt.vz * speedScale;
          pt.vx *= drag;
          pt.vy *= drag;
          pt.vz *= drag;

          var depth = focal + pt.z;
          if (depth < 20) continue;
          var scale = focal / depth;
          var sx = cx + pt.x * scale;
          var sy = cy + pt.y * scale;
          if (sx < -40 || sx > width + 40 || sy < -40 || sy > height + 40) continue;

          if (phase === 'expand') pt.alpha = Math.max(pt.alpha * 0.996, 0.35);
          ctx.strokeStyle = pt.color;
          ctx.fillStyle = pt.color;
          ctx.globalAlpha = pt.alpha;
          ctx.lineWidth = Math.min(pt.size * scale, 4.5);
          ctx.beginPath();
          ctx.moveTo(pt.px, pt.py);
          ctx.lineTo(sx, sy);
          ctx.stroke();

          ctx.beginPath();
          ctx.arc(sx, sy, Math.min(pt.size * scale * 0.72, 3.6), 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.globalAlpha = 1;

        // Slow, blinding Planck flash fade-out
        if (flashAlpha > 0.01) {
          var flash = ctx.createRadialGradient(cx, cy, 4, cx, cy, Math.max(width, height) * 0.78);
          flash.addColorStop(0, 'rgba(255, 255, 255, ' + flashAlpha + ')');
          flash.addColorStop(0.28, 'rgba(255, 232, 178, ' + (flashAlpha * 0.72) + ')');
          flash.addColorStop(0.62, 'rgba(255, 138, 71, ' + (flashAlpha * 0.35) + ')');
          flash.addColorStop(1, 'rgba(0, 0, 0, 0)');
          ctx.fillStyle = flash;
          ctx.fillRect(0, 0, width, height);
          flashAlpha *= 0.955;
        }

        if (phase === 'detonate' && elapsed >= 2700) {
          phase = 'expand';
          phaseStart = now;
          setTelemetry('PRIMORDIAL NEBULAE & GALAXIES FORMING...');
        } else if (phase === 'expand' && elapsed >= 3100) {
          showPortals();
        }
      }

      ctx.restore();
      requestAnimationFrame(render);
    }

    beginBtn.addEventListener('click', startSequence);
    if (skipBtn) {
      skipBtn.addEventListener('click', function () {
        if (particles3D.length === 0) spawnCosmicBlast();
        showPortals();
      });
    }
    if (replayBtn) {
      replayBtn.addEventListener('click', function () {
        phase = 'idle';
        beginBtn.classList.remove('is-hidden');
        startSequence();
      });
    }

    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);
    requestAnimationFrame(render);
  }

  /* --------------------------------------------------------------------------
     TREE GROWTH (tree.html)
     -------------------------------------------------------------------------- */
  function initTreeGrowth() {
    var growthNodes = document.querySelectorAll('[data-growth-page]');
    var countEl = document.getElementById('growth-count');
    var barFill = document.getElementById('growth-bar-fill');
    var barTrack = document.getElementById('growth-progressbar');
    var hintEl = document.getElementById('growth-hint');
    if (!growthNodes.length) return;

    var trackedPages = ['bigbang', 'tree', 'about', 'experiments', 'contact'];
    var visited = getVisitedPages();
    var grownCount = 0;

    for (var i = 0; i < growthNodes.length; i++) {
      var node = growthNodes[i];
      var pageKey = node.getAttribute('data-growth-page');
      if (visited.indexOf(pageKey) !== -1) {
        (function (target, delay) {
          setTimeout(function () {
            target.classList.add('is-grown');
          }, delay);
        })(node, i * 90);
      }
    }

    for (var j = 0; j < trackedPages.length; j++) {
      if (visited.indexOf(trackedPages[j]) !== -1) {
        grownCount++;
      }
    }

    var total = trackedPages.length;
    var percent = Math.round((grownCount / total) * 100);
    if (countEl) countEl.textContent = grownCount + ' / ' + total + ' leaves';
    if (barFill) barFill.style.width = Math.max(percent, 12) + '%';
    if (barTrack) barTrack.setAttribute('aria-valuenow', String(grownCount));
    if (hintEl) {
      hintEl.textContent = grownCount >= total
        ? 'Full canopy! You explored every corner of Shanks.'
        : 'Visit About, Experiments, Contact, and Big Bang to grow all 5 leaves.';
    }
  }

  /* --------------------------------------------------------------------------
     HIDDEN FOOTER SECRET (~5 seconds of hover)
     -------------------------------------------------------------------------- */
  function initFooterSecret() {
    var footer = document.getElementById('site-footer');
    if (!footer) return;
    var secretEl = footer.querySelector('.footer-secret');
    if (!secretEl) return;

    var SECRET_MESSAGE =
      'Secret unlocked: You lingered for 5 seconds—curiosity like yours builds great worlds.';
    var hoverTimer = null;

    function startHoverTimer() {
      if (footer.classList.contains('secret-unlocked') || hoverTimer) return;
      hoverTimer = setTimeout(function () {
        secretEl.textContent = SECRET_MESSAGE;
        footer.classList.add('secret-unlocked');
        hoverTimer = null;
      }, 5000);
    }

    function cancelHoverTimer() {
      if (hoverTimer) {
        clearTimeout(hoverTimer);
        hoverTimer = null;
      }
    }

    footer.addEventListener('mouseenter', startHoverTimer);
    footer.addEventListener('mouseleave', cancelHoverTimer);
    footer.addEventListener('touchstart', startHoverTimer, { passive: true });
    footer.addEventListener('touchend', cancelHoverTimer);
    footer.addEventListener('touchcancel', cancelHoverTimer);
  }

  initBigBang();
  initTreeGrowth();
  initFooterSecret();
})();
