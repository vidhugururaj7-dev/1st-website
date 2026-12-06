/* ==========================================================================
   Naruto Mini-Game: Taming the Nine-Tails (Kurama)
   - Level 1: Extract chakra with Mother (Kushina)
   - Level 2: Extract more with Mother + Father (Minato) — min Strength 5
   - Level 3: Travel to Stone Village for Killer B, use Shadow Clones, min Strength 10
              -> Take half of Kurama's chakra
   - Do this within 3 hours (180 in-game mins) to stop Sasuke from leaving!
   - Master fox chakra further -> Final Choice:
       Option A: Forcibly take chakra (risk of betrayal & death)
       Option B: Befriend Kurama & remove seal -> Strongest Shinobi & Hokage!
   ========================================================================== */

(function () {
  'use strict';

  var SAVE_KEY = 'shanks_naruto_save_v1';
  var THREE_HOURS_MINS = 180;

  var state = loadState();

  function defaultState() {
    return {
      status: 'Young Naruto',
      strength: 1,
      location: 'Leaf Village',
      minutesElapsed: 0,
      foxChakra: 0,
      level: 0, // 0 -> 1 -> 2 -> 3 -> 4 (mastered)
      askedKillerB: false,
      sasukeStatus: 'At Village Gate',
      sasukeStopped: false,
      sasukeMissed: false,
      sealRemoved: false,
      ending: null, // 'hokage' or 'dead'
      logs: [
        { text: 'You are young Naruto! Control the Nine-Tails within 3 hours to stop Sasuke from leaving Konoha.', type: 'warn' }
      ]
    };
  }

  function loadState() {
    try {
      var raw = localStorage.getItem(SAVE_KEY);
      return raw ? JSON.parse(raw) : defaultState();
    } catch (e) {
      return defaultState();
    }
  }

  function saveState() {
    try {
      localStorage.setItem(SAVE_KEY, JSON.stringify(state));
    } catch (e) {
      // Ignore storage errors
    }
  }

  function addLog(text, type) {
    state.logs.unshift({ text: text, type: type || '' });
    if (state.logs.length > 25) state.logs.pop();
  }

  function advanceMinutes(mins) {
    state.minutesElapsed += mins;
    if (state.minutesElapsed > THREE_HOURS_MINS && !state.sasukeStopped && !state.sasukeMissed) {
      state.sasukeMissed = true;
      state.sasukeStatus = 'Left Village';
      addLog('3 hours passed before Level 3 finished—Sasuke left the Leaf Village. Keep training!', 'bad');
    }
  }

  function formatRemainingTime() {
    var left = Math.max(0, THREE_HOURS_MINS - state.minutesElapsed);
    var hrs = Math.floor(left / 60);
    var mins = left % 60;
    return hrs + 'h ' + (mins < 10 ? '0' : '') + mins + 'm left';
  }

  function trainStrength() {
    if (state.ending) return;
    state.strength += 1;
    advanceMinutes(15);
    if (state.level >= 3 && state.foxChakra < 85) {
      state.foxChakra = Math.min(85, state.foxChakra + 12);
      addLog('Trained Nine-Tails Chakra Mode! Strength ' + state.strength + ', Fox Chakra ' + state.foxChakra + '%.', 'good');
    } else {
      addLog('Completed chakra & taijutsu training! Strength is now ' + state.strength + '.', 'good');
    }
    saveState();
    render();
  }

  function toggleTravel() {
    if (state.ending) return;
    advanceMinutes(30);
    if (state.location === 'Leaf Village') {
      state.location = 'Stone Village';
      addLog('Traveled to Stone Village! You can ask Killer B for Jinchuriki training.', 'warn');
    } else {
      state.location = 'Leaf Village';
      addLog('Returned to the Leaf Village.', 'good');
    }
    saveState();
    render();
  }

  function askKillerB() {
    if (state.ending || state.location !== 'Stone Village') return;
    advanceMinutes(10);
    state.askedKillerB = true;
    addLog('Killer B agrees to guide you! "Use massive Shadow Clones to pull Kurama\'s chakra, fool, ya fool!"', 'good');
    saveState();
    render();
  }

  function doLevel1() {
    if (state.ending || state.level !== 0) return;
    advanceMinutes(15);
    state.level = 1;
    state.foxChakra = 15;
    addLog('Level 1 complete! Your mother Kushina held Kurama with Adamantine Chains while you drew initial chakra.', 'good');
    saveState();
    render();
  }

  function doLevel2() {
    if (state.ending || state.level !== 1 || state.strength < 5) return;
    advanceMinutes(20);
    state.level = 2;
    state.foxChakra = 30;
    addLog('Level 2 complete! With Mother (Kushina) and Father (Minato) reinforcing the seal, you unlocked deeper chakra!', 'good');
    saveState();
    render();
  }

  function doLevel3() {
    if (state.ending || state.level !== 2 || state.strength < 10 || !state.askedKillerB) return;
    advanceMinutes(20);
    state.level = 3;
    state.foxChakra = 50;
    state.status = 'Nine-Tails Mode';
    addLog('Level 3 complete! Massive Shadow Clones + Killer B\'s help let you claim HALF (50%) of Kurama\'s chakra!', 'good');

    if (state.minutesElapsed <= THREE_HOURS_MINS && !state.sasukeMissed) {
      state.sasukeStopped = true;
      state.sasukeStatus = 'Stopped & Stayed ✓';
      addLog('You reached Level 3 within 3 hours and intercepted Sasuke at the gate—stopping him from leaving!', 'warn');
    }

    saveState();
    render();
  }

  function masterMoreChakra() {
    if (state.ending || state.level !== 3) return;
    advanceMinutes(15);
    state.foxChakra = Math.min(85, state.foxChakra + 20);
    if (state.foxChakra >= 85) {
      state.level = 4;
      addLog('You mastered Kurama\'s chakra to 85%! Enter the Final Seal Chamber to make your ultimate choice.', 'warn');
    } else {
      addLog('Practiced controlling the Nine-Tails cloak (' + state.foxChakra + '% mastered).', 'good');
    }
    saveState();
    render();
  }

  // Final Choice Option A: Forcibly take chakra (betrayal & chakra drain death!)
  function chooseOptionA() {
    if (state.ending || state.level < 4) return;
    // High chance (85%) Kurama betrays and drains all chakra, killing Naruto
    if (Math.random() < 0.85) {
      state.ending = 'dead';
      state.foxChakra = 0;
      state.status = 'Fallen';
      addLog('Option A triggered Kurama\'s wrath! The Nine-Tails betrayed you, drained all of your chakra, and killed you.', 'bad');
    } else {
      state.ending = 'dead';
      state.foxChakra = 0;
      state.status = 'Fallen';
      addLog('Even after forcing the seal open, Kurama\'s hatred overwhelmed you and drained your life force.', 'bad');
    }
    saveState();
    render();
  }

  // Final Choice Option B: Befriend Kurama & remove the seal -> Strongest Shinobi & Hokage
  function chooseOptionB() {
    if (state.ending || state.level < 4) return;
    state.sealRemoved = true;
    state.foxChakra = 100;
    state.status = 'Hokage';
    state.ending = 'hokage';
    addLog('Option B: You opened the gate as Kurama\'s friend and removed the seal! You became the Strongest Shinobi & HOKAGE!', 'good');
    saveState();
    render();
  }

  function render() {
    document.getElementById('nr-status').textContent = state.status;
    document.getElementById('nr-strength').textContent = String(state.strength);
    document.getElementById('nr-location').textContent = state.location;
    document.getElementById('nr-fox-pct').textContent = state.foxChakra + '%';
    document.getElementById('nr-timer').textContent = formatRemainingTime();
    document.getElementById('nr-sasuke').textContent = state.sasukeStatus;

    document.getElementById('nr-mastery-label').textContent = state.foxChakra + '%';
    document.getElementById('nr-mastery-bar').style.width = state.foxChakra + '%';

    // Update Mindscape SVG visual
    var aura = document.getElementById('nr-aura');
    aura.setAttribute('opacity', String(0.2 + (state.foxChakra / 100) * 0.65));
    aura.setAttribute('r', String(44 + (state.foxChakra / 100) * 32));
    var sealTag = document.getElementById('nr-seal-tag');
    var sealText = document.getElementById('nr-seal-text');
    sealTag.setAttribute('opacity', state.sealRemoved ? '0.15' : '1');
    sealText.textContent = state.sealRemoved ? 'OPEN' : 'SEAL';

    // Update Shinobi Character Appearance
    var charAura = document.getElementById('nr-char-aura');
    var eyeL = document.getElementById('nr-eye-l');
    var eyeR = document.getElementById('nr-eye-r');
    var jacket = document.getElementById('nr-char-jacket');
    var hokageCloak = document.getElementById('nr-char-hokage-cloak');
    var hokageHat = document.getElementById('nr-char-hokage-hat');
    var charRank = document.getElementById('nr-char-rank');
    var charDesc = document.getElementById('nr-char-look-desc');

    if (state.ending === 'hokage') {
      charAura.setAttribute('fill', '#ffd166');
      charAura.setAttribute('opacity', '0.45');
      eyeL.setAttribute('fill', '#ffd166');
      eyeR.setAttribute('fill', '#ffd166');
      jacket.setAttribute('fill', '#ffd166');
      hokageCloak.hidden = false;
      hokageHat.hidden = false;
      charRank.textContent = 'Hokage · Kurama Link';
      charDesc.textContent = 'Dressed in the white Hokage cloak with golden Kurama Link aura!';
    } else if (state.ending === 'dead') {
      charAura.setAttribute('fill', '#441111');
      charAura.setAttribute('opacity', '0.25');
      eyeL.setAttribute('fill', '#666');
      eyeR.setAttribute('fill', '#666');
      hokageCloak.hidden = true;
      hokageHat.hidden = true;
      charRank.textContent = 'Fallen';
      charDesc.textContent = 'Consumed when the seal ruptured—restart and befriend Kurama.';
    } else if (state.level >= 3) {
      charAura.setAttribute('fill', '#ffd166');
      charAura.setAttribute('opacity', '0.38');
      eyeL.setAttribute('fill', '#ff9f1c');
      eyeR.setAttribute('fill', '#ff9f1c');
      jacket.setAttribute('fill', '#ffb703');
      hokageCloak.hidden = true;
      hokageHat.hidden = true;
      charRank.textContent = 'Nine-Tails Chakra Mode';
      charDesc.textContent = 'Blazing golden Nine-Tails chakra cloak surrounds your body!';
    } else if (state.level >= 1) {
      charAura.setAttribute('fill', '#ff4d2e');
      charAura.setAttribute('opacity', '0.26');
      eyeL.setAttribute('fill', '#ff3b30');
      eyeR.setAttribute('fill', '#ff3b30');
      jacket.setAttribute('fill', '#f06d24');
      hokageCloak.hidden = true;
      hokageHat.hidden = true;
      charRank.textContent = 'Chakra Awakening';
      charDesc.textContent = 'Crimson Nine-Tails eyes shimmer as you draw initial fox chakra.';
    } else {
      charAura.setAttribute('fill', '#ff7a3d');
      charAura.setAttribute('opacity', '0.1');
      eyeL.setAttribute('fill', '#2b6cb0');
      eyeR.setAttribute('fill', '#2b6cb0');
      jacket.setAttribute('fill', '#f06d24');
      hokageCloak.hidden = true;
      hokageHat.hidden = true;
      charRank.textContent = 'Young Genin';
      charDesc.textContent = 'Orange tracksuit, Leaf headband, and the Nine-Tails sealed within.';
    }

    // Action buttons
    var trainBtn = document.getElementById('nr-train-btn');
    var travelBtn = document.getElementById('nr-travel-btn');
    var killerBtn = document.getElementById('nr-killerb-btn');

    trainBtn.disabled = !!state.ending;
    travelBtn.disabled = !!state.ending;
    travelBtn.textContent = state.location === 'Leaf Village'
      ? 'Travel to Stone Village (30m)'
      : 'Return to Leaf Village (30m)';
    killerBtn.hidden = !(state.location === 'Stone Village' && !state.askedKillerB && !state.ending);

    // Ending Banner
    var endBanner = document.getElementById('nr-ending-banner');
    if (state.ending === 'hokage') {
      endBanner.hidden = false;
      endBanner.className = 'ending-banner';
      endBanner.innerHTML =
        '<strong>Hokage Ending!</strong> You befriended Kurama, removed the seal, and became the strongest shinobi.' +
        (state.sasukeStopped ? ' Plus, you stopped Sasuke within 3 hours!' : '');
    } else if (state.ending === 'dead') {
      endBanner.hidden = false;
      endBanner.className = 'ending-banner is-gameover';
      endBanner.innerHTML =
        '<strong>Game Over — Consumed by the Nine-Tails:</strong> Trying to force Kurama\'s power led to betrayal and total chakra drain. Click "Restart Story" to try Option B!';
    } else {
      endBanner.hidden = true;
    }

    // Stages list
    var stagesList = document.getElementById('nr-stages-list');
    stagesList.innerHTML = '';

    var stages = [
      {
        title: 'Level 1: Mother\'s Aid (Kushina)',
        desc: 'Extract initial Nine-Tails chakra with Kushina\'s help.',
        done: state.level >= 1,
        ready: state.level === 0 && !state.ending,
        fn: doLevel1
      },
      {
        title: 'Level 2: Kushina & Minato (Min Strength 5)',
        desc: 'Train with both parents to extract more chakra.',
        done: state.level >= 2,
        ready: state.level === 1 && state.strength >= 5 && !state.ending,
        fn: doLevel2
      },
      {
        title: 'Level 3: Shadow Clones + Killer B (Min Strength 10)',
        desc: 'Ask Killer B in Stone Village, summon Shadow Clones, and take 50% Fox Chakra.',
        done: state.level >= 3,
        ready: state.level === 2 && state.strength >= 10 && state.askedKillerB && !state.ending,
        fn: doLevel3
      },
      {
        title: 'Master Fox Chakra (Reach 85%)',
        desc: 'Grow stronger with Nine-Tails Chakra Mode before the Final Seal Chamber.',
        done: state.level >= 4,
        ready: state.level === 3 && !state.ending,
        fn: masterMoreChakra
      }
    ];

    for (var s = 0; s < stages.length; s++) {
      (function (st) {
        var row = document.createElement('div');
        row.className = 'item-row';
        row.innerHTML =
          '<div class="item-info"><strong>' + st.title + (st.done ? ' ✓' : '') + '</strong>' +
          '<span>' + st.desc + '</span></div>';
        var btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'game-btn' + (st.ready ? ' is-gold' : '');
        btn.textContent = st.done ? 'Completed' : (st.ready ? 'Begin' : 'Locked');
        btn.disabled = !st.ready;
        btn.addEventListener('click', st.fn);
        row.appendChild(btn);
        stagesList.appendChild(row);
      })(stages[s]);
    }

    // Final Choice Panel
    var finalBox = document.getElementById('nr-final-choice');
    finalBox.hidden = !(state.level >= 4 && !state.ending);

    // Mentors & Bonds
    var mentorsList = document.getElementById('nr-mentors-list');
    var mentors = [
      { name: 'Kushina Uzumaki (Mother)', note: state.level >= 1 ? 'Helped bind Kurama with sealing chains ✓' : 'Waiting inside the mindscape for Level 1.' },
      { name: 'Minato Namikaze (Fourth Hokage)', note: state.level >= 2 ? 'Reinforced the Eight-Trigrams Seal ✓' : 'Appears at Level 2 (Strength 5+).' },
      { name: 'Killer B (Stone Village)', note: state.askedKillerB ? 'Teaching Jinchuriki control ✓' : 'Travel to Stone Village to ask his help.' },
      { name: 'Kurama (Nine-Tails Fox)', note: state.sealRemoved ? 'True Partner & Friend ✓' : (state.ending === 'dead' ? 'Betrayed & drained your chakra.' : 'Locked behind the seal.') }
    ];
    mentorsList.innerHTML = '';
    for (var m = 0; m < mentors.length; m++) {
      var mRow = document.createElement('div');
      mRow.className = 'item-row';
      mRow.innerHTML =
        '<div class="item-info"><strong>' + mentors[m].name + '</strong><span>' + mentors[m].note + '</span></div>';
      mentorsList.appendChild(mRow);
    }

    // Logs
    var logEl = document.getElementById('nr-log');
    logEl.innerHTML = '';
    for (var l = 0; l < state.logs.length; l++) {
      var entry = document.createElement('div');
      entry.className = 'log-entry' + (state.logs[l].type ? ' is-' + state.logs[l].type : '');
      entry.textContent = state.logs[l].text;
      logEl.appendChild(entry);
    }
  }

  document.getElementById('nr-train-btn').addEventListener('click', trainStrength);
  document.getElementById('nr-travel-btn').addEventListener('click', toggleTravel);
  document.getElementById('nr-killerb-btn').addEventListener('click', askKillerB);
  document.getElementById('nr-option-a').addEventListener('click', chooseOptionA);
  document.getElementById('nr-option-b').addEventListener('click', chooseOptionB);
  document.getElementById('nr-reset-btn').addEventListener('click', function () {
    state = defaultState();
    saveState();
    render();
  });

  render();
})();
