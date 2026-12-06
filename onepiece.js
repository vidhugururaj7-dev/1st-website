/* ==========================================================================
   One Piece Mini-Game: East Blue to the Grand Line
   Pure vanilla JS with short beginner-friendly comments.
   ========================================================================== */

(function () {
  'use strict';

  var SAVE_KEY = 'shanks_onepiece_save_v1';

  // 4 Ship upgrade stages (unlocking more Blues as your ship grows)
  var SHIPS = [
    { name: 'Small Sailor Dinghy', maxRegion: 0, hpBonus: 0, cost: 0 },
    { name: 'Sturdy Sloop', maxRegion: 1, hpBonus: 35, cost: 320 },
    { name: 'Going Merry (Caravel)', maxRegion: 2, hpBonus: 80, cost: 700 },
    { name: 'Grand Line Caravel', maxRegion: 3, hpBonus: 130, cost: 1200 }
  ];

  // 4 Sea Regions with canon islands and encounters
  var REGIONS = [
    {
      id: 'east',
      label: '1. East Blue',
      requiredShip: 0,
      islands: [
        {
          id: 'foosha',
          name: 'Foosha Coast',
          enemy: { name: 'Iron Mace Alvida', hp: 55, atk: 8, reward: 140, desc: 'Your very first pirate brawl on the open East Blue!' }
        },
        {
          id: 'shells',
          name: 'Shells Town (Marine Base)',
          enemy: { name: 'Captain Axe-Hand Morgan', hp: 85, atk: 11, reward: 220, desc: 'Morgan & his wealthy spoiled son Helmeppo keep the swordsman Zoro tied up here!' },
          unlocksCrew: 'zoro'
        },
        {
          id: 'orange',
          name: 'Orange Town',
          enemy: { name: 'Buggy the Star Clown', hp: 110, atk: 13, reward: 280, desc: 'Buggy is terrorizing Orange Town while a sharp navigator watches from the roofs.' },
          unlocksCrew: 'nami'
        },
        {
          id: 'syrup',
          name: 'Syrup Village',
          enemy: { name: 'Captain Kuro', hp: 135, atk: 15, reward: 340, desc: 'Kuro plots against Kaya while Usopp tries to warn the village.' },
          unlocksCrew: 'usopp'
        },
        {
          id: 'baratie',
          name: 'Baratie Sea Restaurant',
          enemy: { name: 'Don Krieg', hp: 165, atk: 17, reward: 420, desc: 'Don Krieg attacks the floating restaurant defended by Black-Leg Sanji.' },
          unlocksCrew: 'sanji'
        },
        {
          id: 'arlong',
          name: 'Arlong Park & Loguetown',
          enemy: { name: 'Arlong the Saw', hp: 205, atk: 20, reward: 520, desc: 'Defeat Arlong to free Cocoyashi Village and clear East Blue!' }
        }
      ]
    },
    {
      id: 'west',
      label: '2. West Blue',
      requiredShip: 1,
      islands: [
        {
          id: 'ohara',
          name: 'Ohara Memorial Waters',
          enemy: { name: 'West Blue Syndicate Scouts', hp: 215, atk: 21, reward: 480, desc: 'Dangerous Five Families pirates patrol near the ancient waters of Ohara.' }
        },
        {
          id: 'west_port',
          name: 'Five Families Harbor',
          enemy: { name: 'Capone Enforcer Crew', hp: 255, atk: 24, reward: 580, desc: 'Defeat the West Blue mafia fleet to clear West Blue!' }
        }
      ]
    },
    {
      id: 'north',
      label: '3. North Blue',
      requiredShip: 2,
      islands: [
        {
          id: 'flevance',
          name: 'Flevance Ice Drift',
          enemy: { name: 'North Blue Raiders', hp: 280, atk: 26, reward: 640, desc: 'Chilly northern waters guarded by armored raiders.' }
        },
        {
          id: 'germa',
          name: 'Germa Outer Patrol',
          enemy: { name: 'Germa Advance Guard', hp: 325, atk: 29, reward: 750, desc: 'Break through the North Blue science fleet to clear North Blue!' }
        }
      ]
    },
    {
      id: 'south',
      label: '4. South Blue',
      requiredShip: 3,
      islands: [
        {
          id: 'baterilla',
          name: 'Baterilla Reef',
          enemy: { name: 'South Blue Bounty Hunters', hp: 350, atk: 31, reward: 820, desc: 'Tough fighters patrol the warm reefs of South Blue.' }
        },
        {
          id: 'reverse_gate',
          name: 'Approaching Red Line',
          enemy: { name: 'Smoker Pursuit Squad', hp: 410, atk: 34, reward: 980, desc: 'Clear the final South Blue blockade before Reverse Mountain!' }
        }
      ]
    }
  ];

  // Compulsory crewmates + clues (must be recruited before Grand Line)
  var CREW_ROSTER = [
    {
      id: 'zoro',
      name: 'Roronoa Zoro',
      role: 'Swordsman (Compulsory)',
      compulsory: true,
      atkBonus: 10,
      clue: 'Clue: A three-sword fighter named Zoro is imprisoned by wealthy Helmeppo & Captain Morgan at Shells Town (East Blue).'
    },
    {
      id: 'nami',
      name: 'Nami',
      role: 'Navigator (Compulsory)',
      compulsory: true,
      atkBonus: 6,
      clue: 'Clue: Beat Buggy at Orange Town (East Blue) to earn the trust of thief-navigator Nami.'
    },
    {
      id: 'usopp',
      name: 'Usopp',
      role: 'Sniper (Compulsory)',
      compulsory: true,
      atkBonus: 7,
      clue: 'Clue: Help Usopp stop Captain Kuro in Syrup Village (East Blue) to recruit your sniper.'
    },
    {
      id: 'sanji',
      name: 'Sanji',
      role: 'Cook (Compulsory)',
      compulsory: true,
      atkBonus: 10,
      clue: 'Clue: Defend Baratie Sea Restaurant (East Blue) from Don Krieg to recruit Black-Leg Sanji.'
    }
  ];

  var state = loadState();
  var activeBattle = null;

  function defaultState() {
    return {
      hp: 100,
      maxHp: 100,
      baseAtk: 15,
      beli: 100,
      shipStage: 0,
      currentRegion: 0,
      clearedIslands: [],
      crewUnlocked: [],
      crewRecruited: [],
      grandLineReached: false,
      logs: [
        { text: 'You set sail from Foosha Village on a tiny sailor boat! Explore East Blue first.', type: 'warn' }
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
      // Ignore storage failures
    }
  }

  function addLog(text, type) {
    state.logs.unshift({ text: text, type: type || '' });
    if (state.logs.length > 25) state.logs.pop();
  }

  function getTotalAtk() {
    var bonus = 0;
    for (var i = 0; i < CREW_ROSTER.length; i++) {
      if (state.crewRecruited.indexOf(CREW_ROSTER[i].id) !== -1) {
        bonus += CREW_ROSTER[i].atkBonus;
      }
    }
    return state.baseAtk + bonus;
  }

  function isRegionCleared(region) {
    for (var i = 0; i < region.islands.length; i++) {
      if (state.clearedIslands.indexOf(region.islands[i].id) === -1) return false;
    }
    return true;
  }

  function getClearedBluesCount() {
    var count = 0;
    for (var i = 0; i < REGIONS.length; i++) {
      if (isRegionCleared(REGIONS[i])) count++;
    }
    return count;
  }

  function allCompulsoryRecruited() {
    for (var i = 0; i < CREW_ROSTER.length; i++) {
      if (CREW_ROSTER[i].compulsory && state.crewRecruited.indexOf(CREW_ROSTER[i].id) === -1) {
        return false;
      }
    }
    return true;
  }

  function canEnterGrandLine() {
    return getClearedBluesCount() === 4 && allCompulsoryRecruited() && state.shipStage === 3;
  }

  function startIslandBattle(regionIdx, island) {
    if (activeBattle) return;
    activeBattle = {
      regionIdx: regionIdx,
      island: island,
      enemyHp: island.enemy.hp,
      enemyMaxHp: island.enemy.hp
    };
    addLog('Encountered ' + island.enemy.name + ' at ' + island.name + '!', 'warn');
    render();
  }

  function useSkill(multiplier, label) {
    if (!activeBattle) return;
    var dmg = Math.round(getTotalAtk() * multiplier + Math.random() * 6);
    activeBattle.enemyHp = Math.max(0, activeBattle.enemyHp - dmg);
    addLog('Luffy used ' + label + ' for ' + dmg + ' damage!', 'good');

    if (activeBattle.enemyHp <= 0) {
      var isl = activeBattle.island;
      state.beli += isl.enemy.reward;
      state.baseAtk += 4;
      if (state.clearedIslands.indexOf(isl.id) === -1) {
        state.clearedIslands.push(isl.id);
      }
      if (isl.unlocksCrew && state.crewUnlocked.indexOf(isl.unlocksCrew) === -1) {
        state.crewUnlocked.push(isl.unlocksCrew);
        addLog('New crew member ready to recruit! Check Pirate Crew & Clues.', 'warn');
      }
      addLog('Defeated ' + isl.enemy.name + '! Earned ' + isl.enemy.reward + ' Beli (+4 Power).', 'good');
      activeBattle = null;
      saveState();
      render();
      return;
    }

    // Enemy counterattack
    var eDmg = activeBattle.island.enemy.atk;
    state.hp = Math.max(0, state.hp - eDmg);
    addLog(activeBattle.island.enemy.name + ' strikes back for ' + eDmg + ' HP!', 'bad');

    if (state.hp <= 0) {
      state.hp = Math.round(state.maxHp * 0.6);
      activeBattle = null;
      addLog('Luffy fell in battle and drifted back to recover HP. Eat meat and try again!', 'bad');
    }
    saveState();
    render();
  }

  function render() {
    // Stats
    document.getElementById('op-hp').textContent = state.hp + ' / ' + state.maxHp;
    document.getElementById('op-atk').textContent = String(getTotalAtk());
    document.getElementById('op-beli').textContent = state.beli + ' B';
    document.getElementById('op-ship-name').textContent = SHIPS[state.shipStage].name;
    document.getElementById('op-crew-count').textContent = (1 + state.crewRecruited.length) + ' / 5';
    document.getElementById('op-blues-count').textContent = getClearedBluesCount() + ' / 4';

    // Update SVG Ship Stage
    for (var s = 0; s < SHIPS.length; s++) {
      var group = document.getElementById('ship-stage-' + s);
      if (group) group.hidden = s !== state.shipStage;
    }

    // Update Character Appearance (Captain coat, aura, rank title)
    var coat = document.getElementById('op-char-coat');
    var charAura = document.getElementById('op-char-aura');
    var charRank = document.getElementById('op-char-rank');
    var charDesc = document.getElementById('op-char-look-desc');
    var hasCoat = state.crewRecruited.length >= 3 || state.shipStage >= 2;
    if (coat) coat.hidden = !hasCoat;
    if (charAura) charAura.setAttribute('opacity', state.grandLineReached ? '0.32' : (hasCoat ? '0.18' : '0.08'));
    if (charRank) {
      charRank.textContent = state.grandLineReached
        ? 'Grand Line Supernova'
        : (hasCoat ? 'Pirate Captain' : 'East Blue Rookie');
    }
    if (charDesc) {
      charDesc.textContent = state.grandLineReached
        ? 'Captain coat flying as your crew storms Reverse Mountain!'
        : (hasCoat
          ? 'Draped in a pirate captain coat with ' + (1 + state.crewRecruited.length) + ' crewmates.'
          : 'Straw hat & red vest—starting out from Foosha Village.');
    }

    // Upgrade button
    var upgradeBtn = document.getElementById('op-upgrade-btn');
    if (state.shipStage < SHIPS.length - 1) {
      var nextShip = SHIPS[state.shipStage + 1];
      upgradeBtn.disabled = state.beli < nextShip.cost;
      upgradeBtn.textContent = 'Upgrade to ' + nextShip.name + ' (' + nextShip.cost + ' B)';
    } else {
      upgradeBtn.disabled = true;
      upgradeBtn.textContent = 'Ship Maxed (Grand Line Ready)';
    }

    // Grand Line button & Ending banner
    var glBtn = document.getElementById('op-grandline-btn');
    glBtn.hidden = !canEnterGrandLine() || state.grandLineReached;
    var endingBanner = document.getElementById('op-ending-banner');
    if (state.grandLineReached) {
      endingBanner.hidden = false;
      endingBanner.innerHTML =
        '<strong>Grand Line Reached!</strong> You sailed up Reverse Mountain with Zoro, Nami, Usopp, and Sanji aboard the ' +
        SHIPS[state.shipStage].name + '—ready for the Grand Line!';
    } else {
      endingBanner.hidden = true;
    }

    // Regions Tabs
    var regionsRow = document.getElementById('op-regions-row');
    regionsRow.innerHTML = '';
    for (var r = 0; r < REGIONS.length; r++) {
      (function (idx, reg) {
        var btn = document.createElement('button');
        btn.type = 'button';
        var unlocked = state.shipStage >= reg.requiredShip;
        // East Blue must be cleared (or Zoro recruited) before venturing further, plus ship check
        if (idx > 0 && !isRegionCleared(REGIONS[0])) unlocked = false;
        btn.className = 'game-btn' + (state.currentRegion === idx ? ' is-active' : '');
        btn.disabled = !unlocked;
        var mark = isRegionCleared(reg) ? ' ✓' : (!unlocked ? ' (Locked)' : '');
        btn.textContent = reg.label + mark;
        btn.addEventListener('click', function () {
          state.currentRegion = idx;
          saveState();
          render();
        });
        regionsRow.appendChild(btn);
      })(r, REGIONS[r]);
    }

    // Islands in current region
    var activeReg = REGIONS[state.currentRegion];
    var islandsList = document.getElementById('op-islands-list');
    islandsList.innerHTML = '';
    for (var i = 0; i < activeReg.islands.length; i++) {
      (function (isl) {
        var cleared = state.clearedIslands.indexOf(isl.id) !== -1;
        var row = document.createElement('div');
        row.className = 'item-row';
        row.innerHTML =
          '<div class="item-info"><strong>' + isl.name + (cleared ? ' ✓' : '') + '</strong>' +
          '<span>Foe: ' + isl.enemy.name + ' (HP ' + isl.enemy.hp + ' · ' + isl.enemy.reward + ' B)</span></div>';
        var fightBtn = document.createElement('button');
        fightBtn.type = 'button';
        fightBtn.className = 'game-btn is-primary';
        fightBtn.textContent = cleared ? 'Spar Again' : 'Explore & Fight';
        fightBtn.disabled = !!activeBattle;
        fightBtn.addEventListener('click', function () {
          startIslandBattle(state.currentRegion, isl);
        });
        row.appendChild(fightBtn);
        islandsList.appendChild(row);
      })(activeReg.islands[i]);
    }

    // Battle Panel
    var battlePanel = document.getElementById('op-battle-panel');
    if (activeBattle) {
      battlePanel.hidden = false;
      document.getElementById('op-enemy-name').textContent = 'Battle: ' + activeBattle.island.enemy.name;
      document.getElementById('op-enemy-desc').textContent = activeBattle.island.enemy.desc;
      var pct = Math.round((activeBattle.enemyHp / activeBattle.enemyMaxHp) * 100);
      document.getElementById('op-enemy-hp-bar').style.width = pct + '%';
      document.getElementById('op-enemy-hp-text').textContent =
        'Enemy HP: ' + activeBattle.enemyHp + ' / ' + activeBattle.enemyMaxHp;

      var skillsRow = document.getElementById('op-skills-row');
      skillsRow.innerHTML = '';
      var skills = [
        { label: 'Gomu Gomu no Pistol', mult: 1.0, req: 0 },
        { label: 'Gomu Gomu no Whip', mult: 1.35, req: 1 },
        { label: 'Gomu Gomu no Bazooka', mult: 1.75, req: 2 }
      ];
      for (var k = 0; k < skills.length; k++) {
        (function (sk) {
          var sBtn = document.createElement('button');
          sBtn.type = 'button';
          sBtn.className = 'game-btn is-danger';
          sBtn.textContent = sk.label;
          sBtn.disabled = state.clearedIslands.length < sk.req;
          sBtn.addEventListener('click', function () {
            useSkill(sk.mult, sk.label);
          });
          skillsRow.appendChild(sBtn);
        })(skills[k]);
      }
    } else {
      battlePanel.hidden = true;
    }

    // Clues + Crew List
    var clueBox = document.getElementById('op-clue-box');
    var nextMissing = null;
    for (var m = 0; m < CREW_ROSTER.length; m++) {
      if (state.crewRecruited.indexOf(CREW_ROSTER[m].id) === -1) {
        nextMissing = CREW_ROSTER[m];
        break;
      }
    }
    if (nextMissing) {
      clueBox.textContent = nextMissing.clue;
    } else if (getClearedBluesCount() < 4 || state.shipStage < 3) {
      clueBox.textContent = 'Crew complete! Upgrade your ship and clear West, North, and South Blue to reach the Grand Line.';
    } else {
      clueBox.textContent = 'All 4 Blues cleared and crew ready! Click "Sail Up Reverse Mountain"!';
    }

    var crewList = document.getElementById('op-crew-list');
    crewList.innerHTML = '';
    for (var c = 0; c < CREW_ROSTER.length; c++) {
      (function (member) {
        var recruited = state.crewRecruited.indexOf(member.id) !== -1;
        var unlocked = state.crewUnlocked.indexOf(member.id) !== -1;
        var row = document.createElement('div');
        row.className = 'item-row';
        row.innerHTML =
          '<div class="item-info"><strong>' + member.name + '</strong>' +
          '<span>' + member.role + ' · +' + member.atkBonus + ' Power</span></div>';
        var btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'game-btn' + (unlocked && !recruited ? ' is-gold' : '');
        if (recruited) {
          btn.textContent = 'Joined ✓';
          btn.disabled = true;
        } else if (unlocked) {
          btn.textContent = 'Recruit!';
          btn.addEventListener('click', function () {
            state.crewRecruited.push(member.id);
            addLog(member.name + ' joined the Straw Hat Crew!', 'good');
            saveState();
            render();
          });
        } else {
          btn.textContent = 'Follow Clue';
          btn.disabled = true;
        }
        row.appendChild(btn);
        crewList.appendChild(row);
      })(CREW_ROSTER[c]);
    }

    // Adventure Log
    var logEl = document.getElementById('op-log');
    logEl.innerHTML = '';
    for (var l = 0; l < state.logs.length; l++) {
      var entry = document.createElement('div');
      entry.className = 'log-entry' + (state.logs[l].type ? ' is-' + state.logs[l].type : '');
      entry.textContent = state.logs[l].text;
      logEl.appendChild(entry);
    }
  }

  // Upgrade ship button
  document.getElementById('op-upgrade-btn').addEventListener('click', function () {
    if (state.shipStage >= SHIPS.length - 1) return;
    var next = SHIPS[state.shipStage + 1];
    if (state.beli < next.cost) return;
    state.beli -= next.cost;
    state.shipStage += 1;
    state.maxHp = 100 + next.hpBonus;
    state.hp = state.maxHp;
    addLog('Upgraded ship to ' + next.name + '! New sea regions unlocked.', 'good');
    saveState();
    render();
  });

  // Eat meat to heal
  document.getElementById('op-rest-btn').addEventListener('click', function () {
    if (activeBattle) {
      addLog('Finish your current fight before feasting!', 'warn');
      render();
      return;
    }
    state.hp = state.maxHp;
    addLog('Luffy ate a giant hunk of meat! HP restored to full.', 'good');
    saveState();
    render();
  });

  // Enter the Grand Line
  document.getElementById('op-grandline-btn').addEventListener('click', function () {
    if (!canEnterGrandLine()) return;
    state.grandLineReached = true;
    addLog('The crew rides the Reverse Mountain currents into the Grand Line!', 'good');
    saveState();
    render();
  });

  // Reset voyage
  document.getElementById('op-reset-btn').addEventListener('click', function () {
    activeBattle = null;
    state = defaultState();
    saveState();
    render();
  });

  render();
})();
