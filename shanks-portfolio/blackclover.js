/* ==========================================================================
   Black Clover Mini-Game
   1. 10 Hard Critical Questions determine your awakened Magic Attribute
      across Weak, Basic, Intermediate, Strong, and Supreme classes.
      (Time Magic is strictly excluded — it belongs exclusively to Julius!)
   2. Magic Verdict & Codex displays why you got your magic, its class,
      ability, weakness, ALL available magics by class, and "Do you want Time Magic?"
   3. Dynamic Mage SVG Portrait reflects your Magic Attribute & Rank.
   4. Age 5 Beginner -> Age 15 Mage (2nd Grimoire) -> Captain -> 6 Devil Caves
      -> 2 Supreme Contracts -> Defeat Wizard King Julius Novachrono!
   ========================================================================== */

(function () {
  'use strict';

  var SAVE_KEY = 'shanks_blackclover_save_v4';

  // Complete Black Clover Magic Compendium across all 5 tiers
  // Note: 'exclusive: true' marks Time Magic as Julius Novachrono's alone.
  var MAGICS = {
    // --- WEAK CLASS ---
    smoke: {
      id: 'smoke',
      name: 'Smoke Magic',
      magicClass: 'Weak',
      ability: 'Releases thick ash clouds that conceal movement and disrupt enemy aim.',
      weakness: 'Lacks piercing damage; strong wind or wide-area spells blow it away.',
      trait: 'Evade Instinct: +4 Base Power & +15 extra Yul on Kingdom Errands.',
      hair: '#6e7681',
      eyes: '#d0d7de',
      robe: '#3b4252',
      aura: '#94a3b8',
      powerBonus: 4,
      errandBonus: 15
    },
    chain: {
      id: 'chain',
      name: 'Chain Magic',
      magicClass: 'Weak',
      ability: 'Summons iron-mana chains to snare distracted foes at mid-range.',
      weakness: 'Shatters quickly against high-rank slashes, anti-magic, or spatial warps.',
      trait: 'Restraint Grip: +5 Base Power & +2 extra Devil Magic per hunt.',
      hair: '#5c5552',
      eyes: '#e29578',
      robe: '#3d3430',
      aura: '#a8a29e',
      powerBonus: 5,
      huntMagicBonus: 2
    },

    // --- BASIC CLASS ---
    fire: {
      id: 'fire',
      name: 'Fire Magic',
      magicClass: 'Basic',
      ability: 'Launches blazing fireballs and scorching Crimson bursts.',
      weakness: 'Suppressed by heavy Water Magic and vulnerable if you overextend stamina.',
      trait: 'Combustion Drive: +7 Base Power.',
      hair: '#b83737',
      eyes: '#ffb703',
      robe: '#5e2121',
      aura: '#ff6b4a',
      powerBonus: 7
    },
    water: {
      id: 'water',
      name: 'Water Magic',
      magicClass: 'Basic',
      ability: 'Forms pressurized sea-dragon torrents and protective water domes.',
      weakness: 'Weakened by freezing ice or overwhelming electric shocks.',
      trait: 'Tidal Flow: +6 Base Power & +10 extra Yul per training.',
      hair: '#4a7c9b',
      eyes: '#7cc6ff',
      robe: '#1f4966',
      aura: '#4ea8de',
      powerBonus: 6,
      trainYulBonus: 10
    },
    wind: {
      id: 'wind',
      name: 'Wind Magic',
      magicClass: 'Basic',
      ability: 'Slices targets with swift air crescents and boosts agile movement.',
      weakness: 'Struggles to crack heavy metal defenses without Spirit-level density.',
      trait: 'Gale Stride: +7 Base Power & +10 extra Yul on Errands.',
      hair: '#4d8b6f',
      eyes: '#80ed99',
      robe: '#25523b',
      aura: '#6ee79c',
      powerBonus: 7,
      errandBonus: 10
    },

    // --- INTERMEDIATE CLASS ---
    mercury: {
      id: 'mercury',
      name: 'Mercury Magic',
      magicClass: 'Intermediate',
      ability: 'Shapes liquid silver into razor spears and instant defensive shields.',
      weakness: 'Vulnearable to extreme heat/cold shock and Anti-Magic negation.',
      trait: 'Silver Precision: +12 Base Power from childhood.',
      hair: '#cdd6e3',
      eyes: '#6ea8fe',
      robe: '#434b66',
      aura: '#b8c7dc',
      powerBonus: 12
    },
    mirror: {
      id: 'mirror',
      name: 'Mirror Magic',
      magicClass: 'Intermediate',
      ability: 'Summons floating mirror arrays that redirect incoming beams and create synchronized clones.',
      weakness: 'Collapses if enemies shatter your reflective surfaces simultaneously.',
      trait: 'Refraction: +12 Base Power & +15 extra Yul per training.',
      hair: '#5e503f',
      eyes: '#a2d2ff',
      robe: '#2f3e5c',
      aura: '#7dd3fc',
      powerBonus: 12,
      trainYulBonus: 15,
      ctfLocked: true
    },
    cotton: {
      id: 'cotton',
      name: 'Cotton Magic',
      magicClass: 'Intermediate',
      ability: 'Summons giant wool cushions and stamina-restoring mana sheep.',
      weakness: 'Limited lethal force in solo duels unless true mana reserves awaken.',
      trait: 'Mana Feast: +8 Base Power & +30% squad/friend synergy.',
      hair: '#3a2d4f',
      eyes: '#f4a261',
      robe: '#4e355e',
      aura: '#f9bec7',
      powerBonus: 8,
      friendMult: 1.3
    },

    // --- STRONG CLASS ---
    spatial: {
      id: 'spatial',
      name: 'Spatial Magic',
      magicClass: 'Strong',
      ability: 'Tears open instant warp portals and erases matter inside spatial spheres.',
      weakness: 'Drains heavy mana if multiple portals remain open under siege.',
      trait: 'Warp Mastery: +11 Base Power & +25 extra Yul on Kingdom Errands.',
      hair: '#3a5373',
      eyes: '#5eead4',
      robe: '#1b364d',
      aura: '#48cae4',
      powerBonus: 11,
      errandBonus: 25
    },
    thread: {
      id: 'thread',
      name: 'Thread Magic',
      magicClass: 'Strong',
      ability: 'Weaves the Red Thread of Fate to rewrite fatal hits into near-misses.',
      weakness: 'Needs allies to deliver finishing blows; weak solo burst damage.',
      trait: 'Red Thread of Fate: +10 Base Power & +8 extra Devil Magic per hunt.',
      hair: '#8c233a',
      eyes: '#ffb3c1',
      robe: '#4f1b2d',
      aura: '#ff4d6d',
      powerBonus: 10,
      huntMagicBonus: 8
    },
    dream: {
      id: 'dream',
      name: 'Dream Magic',
      magicClass: 'Strong',
      ability: 'Drags foes into Glamour World where anything imagined becomes real.',
      weakness: 'Backfires if a clever foe hijacks dream logic or induces sleep.',
      trait: 'Lucid Mastery: Grimoire training grows +5% faster each session.',
      hair: '#b993d6',
      eyes: '#e0aaff',
      robe: '#492b61',
      aura: '#d0b8ff',
      powerBonus: 10,
      trainGrowBonus: 5
    },
    worldtree: {
      id: 'worldtree',
      name: 'World Tree Magic',
      magicClass: 'Strong',
      ability: 'Grows colossal mana-absorbing roots capable of bridging kingdoms.',
      weakness: 'Slow root activation leaves openings against ultra-fast melee rushers.',
      trait: 'Kingdom Roots: +9 Base Power & +50% squad/friend power bonus.',
      hair: '#96b39d',
      eyes: '#6ee79c',
      robe: '#2b5239',
      aura: '#7ae582',
      powerBonus: 9,
      friendMult: 1.5
    },

    // --- SUPREME CLASS ---
    dark: {
      id: 'dark',
      name: 'Dark Magic',
      magicClass: 'Supreme',
      ability: 'Arcane gravity slashes that absorb enemy spells and cut even Supreme Devils.',
      weakness: 'Heavy, slow swing speed requiring razor-sharp Ki sensing.',
      trait: 'Arcane Void Edge: +12 Bonus Power against Strong & Supreme devils.',
      hair: '#141722',
      eyes: '#ff9f43',
      robe: '#261e36',
      aura: '#7b4dff',
      powerBonus: 8,
      devilBonus: 12
    },
    star: {
      id: 'star',
      name: 'Star Magic',
      magicClass: 'Supreme',
      ability: 'Manifests celestial stars that fire beams, shields, and instant swaps.',
      weakness: 'Burns immense mana stamina when maintaining multi-star constellations.',
      trait: 'Celestial Guidance: +12 Base Power & +15 extra Yul per training.',
      hair: '#1f274d',
      eyes: '#ffd166',
      robe: '#1f3b6e',
      aura: '#7cc6ff',
      powerBonus: 12,
      trainYulBonus: 15
    },
    anti: {
      id: 'anti',
      name: 'Anti-Magic (0 Mana Anomaly)',
      magicClass: 'Supreme',
      ability: 'Zero mana—negates, slices, and reflects every spell or curse on contact.',
      weakness: 'Cannot cast ranged spells without physical swords; brutal body strain.',
      trait: 'Spell Negation: Devil Caves require 15 less Magic Power to clear.',
      hair: '#a3a8b8',
      eyes: '#6ee79c',
      robe: '#211c24',
      aura: '#ff5d73',
      powerBonus: 8,
      caveDiscount: 15
    },

    // --- SUPREME EXCLUSIVE (LOCKED — JULIUS ONLY) ---
    time: {
      id: 'time',
      name: 'Time Magic (Julius Exclusive)',
      magicClass: 'Supreme',
      ability: 'Chrono Stasis & Chrono Anastasis: freezes targets, steals time, and rewinds whole kingdoms.',
      weakness: 'Requires stored stolen time; bound solely to Wizard King Julius Novachrono\'s coverless grimoire.',
      exclusive: true
    }
  };

  var TIER_ORDER = ['Weak', 'Basic', 'Intermediate', 'Strong', 'Supreme'];

  // 10 Hard Critical Questions (non-obvious philosophical, tactical & moral trials)
  var QUIZ_QUESTIONS = [
    {
      prompt:
        '1. At the Grimoire Tower, a stone fracture splits the floor while a noble orders you to kneel. Beside you, an unchosen commoner collapses from mana drain. One heartbeat remains before the gates seal for a decade. What do you do?',
      options: [
        {
          text: 'Sever the noble\'s mana barrier without touching the child—let emptiness swallow the rule itself.',
          reason: 'you severed unfair rules head-on without hesitation',
          weights: { dark: 3, anti: 2, spatial: 1 }
        },
        {
          text: 'Redirect stray ambient mana into a shared lattice so both the floor and the boy stabilize together.',
          reason: 'you stabilized everyone through shared mana harmony',
          weights: { worldtree: 3, cotton: 2, water: 2 }
        },
        {
          text: 'Throw up a hasty smoke veil or chain to drag the boy backward out of danger, trusting street survival over glory.',
          reason: 'you chose pragmatic street survival over grand gestures',
          weights: { smoke: 3, chain: 3, wind: 1 }
        },
        {
          text: 'Refuse all mana and catch the boy physically with bare hands, absorbing the full backlash yourself.',
          reason: 'you relied on zero-mana physical grit under backlash',
          weights: { anti: 3, fire: 2, mercury: 1 }
        }
      ]
    },
    {
      prompt:
        '2. A devil whose curse erases ordinary spells on contact corners your squad. Which single tactical principle actually breaks an unbeatable defense?',
      options: [
        {
          text: 'An absolute anomaly outside mana equations—something their curse cannot even measure.',
          reason: 'you sought an anomaly outside conventional mana laws',
          weights: { anti: 3, dark: 2, dream: 1 }
        },
        {
          text: 'Turn the enemy\'s own momentum back on them using dense, shifting liquid-metal cages.',
          reason: 'you turned an enemy\'s own force into a shifting cage',
          weights: { mercury: 3, spatial: 2, thread: 1 }
        },
        {
          text: 'Wait in the shadows, blind their line of sight, and bind a limb just long enough to escape.',
          reason: 'you prioritized concealment and binding over confrontation',
          weights: { smoke: 3, chain: 3, water: 1 }
        },
        {
          text: 'Attack simultaneously from fixed geometric points across the sky so they cannot guard every angle.',
          reason: 'you fought with multi-angle celestial geometry',
          weights: { star: 3, spatial: 2, wind: 2 }
        }
      ]
    },
    {
      prompt:
        '3. Time Magic belongs strictly to Wizard King Julius. During ten silent years of training (age 5 to 15), what are you willing to sacrifice to rival the top?',
      options: [
        {
          text: 'My anchor to waking consensus—I will live inside an inner realm where imagination rewrites rules.',
          reason: 'you embraced inner imagination beyond waking limits',
          weights: { dream: 3, thread: 2, wind: 1 }
        },
        {
          text: 'Comfort and spotless reputation—I will absorb the kingdom\'s darkest burdens nobody else touches.',
          reason: 'you accepted heavy, thankless burdens in the dark',
          weights: { dark: 3, worldtree: 2, chain: 1 }
        },
        {
          text: 'Every trace of hesitation—I will polish form, steel, and cold precision until emotion never slows me.',
          reason: 'you forged cold, unflinching precision',
          weights: { mercury: 3, star: 2, spatial: 2 }
        },
        {
          text: 'Flashy fame—I will build quiet endurance, feeding and shielding allies who fight beside me.',
          reason: 'you valued quiet endurance and protecting allies',
          weights: { cotton: 3, water: 2, worldtree: 2 }
        }
      ]
    },
    {
      prompt:
        '4. Two captains argue over a leaking border fort: one demands an immediate fiery charge, the other wants total retreat. What is your decisive order?',
      options: [
        {
          text: 'Open a bypass behind the enemy lines—fight where they did not even realize the battlefield moved.',
          reason: 'you reshaped the battlefield coordinates themselves',
          weights: { spatial: 3, wind: 2, star: 1 }
        },
        {
          text: 'Hold the gate personally with an unyielding wall of elemental force until every civilian clears.',
          reason: 'you stood as an elemental bulwark on the front line',
          weights: { fire: 3, water: 3, mercury: 1 }
        },
        {
          text: 'Weave an unseen safety net around the defenders so one fatal mistake never ends the battle.',
          reason: 'you prioritized rewriting fatal mistakes before they land',
          weights: { thread: 3, cotton: 2, dream: 1 }
        },
        {
          text: 'Mask the fort in haze and strike only from the blind spot, accepting a small tactical retreat.',
          reason: 'you favored cautious misdirection over direct clashes',
          weights: { smoke: 3, chain: 2, dark: 1 }
        }
      ]
    },
    {
      prompt:
        '5. You discover your rival was born with ten times your mana pool. How do you bridge an unfair biological gap?',
      options: [
        {
          text: 'Ignore mana quantity completely—train your body and timing until their giant spells hit empty air.',
          reason: 'you overcame raw mana gaps with physical resolve and timing',
          weights: { anti: 3, wind: 2, smoke: 1 }
        },
        {
          text: 'Redirect their oversized spell trajectory into empty space using sudden dimensional shifts.',
          reason: 'you dismantled overwhelming power with precision shifts',
          weights: { spatial: 3, thread: 2, mercury: 1 }
        },
        {
          text: 'Outlast them by drawing from shared roots, allies, or restorative reserves that never run dry.',
          reason: 'you drew strength from deep communal reserves',
          weights: { worldtree: 3, cotton: 3, water: 1 }
        },
        {
          text: 'Strike harder in a single compressed instant—quality and lethality beat wasteful volume.',
          reason: 'you condensed power into single lethal strikes',
          weights: { dark: 3, fire: 2, mercury: 2 }
        }
      ]
    },
    {
      prompt:
        '6. Inside a corrupted dungeon, an illusion whispers your greatest secret to make you hesitate. How do you shatter a mental trap?',
      options: [
        {
          text: 'Laugh and take control of the illusion itself—if this is a dream, then my rules are stronger.',
          reason: 'you seized control inside an impossible dreamscape',
          weights: { dream: 3, star: 2, wind: 1 }
        },
        {
          text: 'Cut straight through the room\'s center without blinking—if it bleeds or vanishes, it was nothing.',
          reason: 'you cut straight through deception with blunt instinct',
          weights: { dark: 3, anti: 2, fire: 2 }
        },
        {
          text: 'Anchor yourself with calm breathing and clear vision until the false mirage washes away.',
          reason: 'you kept calm clarity amid mental chaos',
          weights: { water: 3, wind: 2, mercury: 2 }
        },
        {
          text: 'Follow the faint tether back to whoever cast the trap and pull them down instead.',
          reason: 'you traced hidden threads back to their source',
          weights: { thread: 3, chain: 2, spatial: 1 }
        }
      ]
    },
    {
      prompt:
        '7. You can only carry ONE kind of burden as a future Magic Knight Captain. Which role fits your soul?',
      options: [
        {
          text: 'The vanguard beacon—shining across the whole battlefield so every squad member sees where to rally.',
          reason: 'you chose to stand as a radiant celestial beacon',
          weights: { star: 3, fire: 2, worldtree: 1 }
        },
        {
          text: 'The silent guardian—catching allies mid-fall, feeding their stamina, and never asking for applause.',
          reason: 'you chose the selfless guardian role behind the lines',
          weights: { cotton: 3, thread: 2, water: 2 }
        },
        {
          text: 'The austere strategist—enforcing discipline with razor-sharp precision and zero wasted motion.',
          reason: 'you embraced austere, razor-sharp leadership',
          weights: { mercury: 3, spatial: 2, chain: 1 }
        },
        {
          text: 'The reckless wildcard—breaking impossible stalemates even if nobles despise your methods.',
          reason: 'you broke stalemates as an unpredictable wildcard',
          weights: { anti: 2, dark: 3, smoke: 1 }
        }
      ]
    },
    {
      prompt:
        '8. An enemy prepares a city-wide explosion that detonates in three seconds. You cannot overpower the blast alone. What is your gamble?',
      options: [
        {
          text: 'Teleport the core of the blast out of the city—even if the spatial strain tears at your own body.',
          reason: 'you gambled everything on a split-second spatial warp',
          weights: { spatial: 3, star: 2, wind: 1 }
        },
        {
          text: 'Wrap the city in living roots or dense water barriers to absorb and disperse the shockwave.',
          reason: 'you absorbed catastrophe with wide-scale protection',
          weights: { worldtree: 3, water: 2, cotton: 2 }
        },
        {
          text: 'Pull the blast into a pocket dream-space before a single spark touches the streets.',
          reason: 'you sealed disaster inside a waking dream',
          weights: { dream: 3, thread: 2, mercury: 1 }
        },
        {
          text: 'Leap right onto the bomb and slice the spell core itself in half before it finishes forming.',
          reason: 'you charged straight at the spell core without fear',
          weights: { anti: 3, dark: 2, fire: 1 }
        }
      ]
    },
    {
      prompt:
        '9. A defeated enemy begs for mercy, yet you know their magic could harm innocent villagers next month. What judgment do you pass?',
      options: [
        {
          text: 'Bind them tightly and turn them over to Clover Kingdom law—justice needs iron rules, not impulse.',
          reason: 'you trusted strict binding rules and accountability',
          weights: { chain: 3, mercury: 2, water: 1 }
        },
        {
          text: 'Offer them a chance to rebuild what they broke—even broken weeds can take root in better soil.',
          reason: 'you believed broken roots could still grow anew',
          weights: { worldtree: 3, cotton: 2, wind: 2 }
        },
        {
          text: 'Keep watch from the shadows—warn them once that crossing the line again ends instantly.',
          reason: 'you chose stern vigilance over speeches',
          weights: { dark: 2, smoke: 2, spatial: 1 }
        },
        {
          text: 'Judge purely by action, not birth or past—if they stand back up to fight cleanly, meet them head-on.',
          reason: 'you respected direct, honest resolve above past labels',
          weights: { fire: 3, anti: 2, star: 2 }
        }
      ]
    },
    {
      prompt:
        '10. Final Question: Why do you want to stand beside or surpass Wizard King Julius Novachrono?',
      options: [
        {
          text: 'Because no peasant or zero-mana outcast should ever be told their destiny is already closed.',
          reason: 'you fought to prove outcasts can shatter any limit',
          weights: { anti: 3, wind: 2, smoke: 2, chain: 1 }
        },
        {
          text: 'Because protecting a whole kingdom requires seeing every hidden thread, dream, and possibility.',
          reason: 'you valued foresight across unseen threads and possibilities',
          weights: { thread: 3, dream: 3, spatial: 2 }
        },
        {
          text: 'Because true merit is forged by pushing rare magic past its theoretical ceiling.',
          reason: 'you pursued mastery past theoretical limits',
          weights: { star: 3, mercury: 2, water: 1 }
        },
        {
          text: 'Because someone has to stand in front of the darkest storms so everyone else can sleep in peace.',
          reason: 'you stepped forward to face the darkest storms alone',
          weights: { dark: 3, worldtree: 2, fire: 2, water: 1 }
        }
      ]
    }
  ];

  // Market spells (1 spell slot allowed per grimoire owned)
  var MARKET_SPELLS = [
    { id: 'wind_blade', name: 'Wind Crescent Slash', cost: 110, power: 16, desc: 'Fast sweeping magic blade.' },
    { id: 'crimson_flare', name: 'Crimson Salamander Flame', cost: 180, power: 26, desc: 'Scorches devils inside deep caves.' },
    { id: 'star_shield', name: 'Royal Star Barrier', cost: 240, power: 34, desc: 'A shining Clover spell for Captains.' }
  ];

  // Clover Kingdom people to befriend (and recruit to your squad at Captain rank)
  var KINGDOM_PEOPLE = [
    { id: 'asta', name: 'Asta', title: 'Black Bulls · Anti-Magic', giftCost: 50, bonus: 10 },
    { id: 'yuno', name: 'Yuno Grinberryall', title: 'Golden Dawn · Wind Magic', giftCost: 70, bonus: 12 },
    { id: 'noelle', name: 'Noelle Silva', title: 'Silver Royalty · Water Magic', giftCost: 80, bonus: 12 },
    { id: 'yami', name: 'Yami Sukehiro', title: 'Black Bulls Captain · Dark Magic', giftCost: 130, bonus: 20 },
    { id: 'mimosa', name: 'Mimosa Vermillion', title: 'Golden Dawn · Plant Recovery', giftCost: 90, bonus: 14 },
    { id: 'mereoleona', name: 'Mereoleona Vermillion', title: 'Crimson Lioness · Fire Magic', giftCost: 160, bonus: 24 }
  ];

  // 6 Devil Caves (2 Basic, 2 Intermediate/Strong, 2 Supreme) with 4 devils each
  var CAVES = [
    {
      id: 'cave1',
      name: 'Cave 1: Whispering Hollow',
      tier: 'Basic',
      reqStatus: 'Mage',
      devils: [
        { id: 'd1', name: 'Ash Imp', reqPower: 28, rewardYul: 90, devilMagic: 10, supreme: false },
        { id: 'd2', name: 'Cinder Hound', reqPower: 34, rewardYul: 110, devilMagic: 12, supreme: false },
        { id: 'd3', name: 'Gloom Fiend', reqPower: 40, rewardYul: 130, devilMagic: 14, supreme: false },
        { id: 'd4', name: 'Liebe (Stray Low-Rank)', reqPower: 46, rewardYul: 160, devilMagic: 18, supreme: false }
      ]
    },
    {
      id: 'cave2',
      name: 'Cave 2: Rusted Crypt',
      tier: 'Basic',
      reqStatus: 'Mage',
      devils: [
        { id: 'd5', name: 'Soot Wraith', reqPower: 48, rewardYul: 140, devilMagic: 15, supreme: false },
        { id: 'd6', name: 'Blight Imp', reqPower: 54, rewardYul: 160, devilMagic: 16, supreme: false },
        { id: 'd7', name: 'Fang Demon', reqPower: 60, rewardYul: 180, devilMagic: 18, supreme: false },
        { id: 'd8', name: 'Mire Ghoul', reqPower: 66, rewardYul: 200, devilMagic: 20, supreme: false }
      ]
    },
    {
      id: 'cave3',
      name: 'Cave 3: Shadow Pit',
      tier: 'Intermediate',
      reqStatus: 'Captain',
      devils: [
        { id: 'd9', name: 'Gimodelo (Mid-Rank)', reqPower: 85, rewardYul: 260, devilMagic: 28, supreme: false },
        { id: 'd10', name: 'Plumede (Mid-Rank)', reqPower: 95, rewardYul: 280, devilMagic: 30, supreme: false },
        { id: 'd11', name: 'Slotos (Mid-Rank)', reqPower: 105, rewardYul: 300, devilMagic: 32, supreme: false },
        { id: 'd12', name: 'Walgner (Mid-Rank)', reqPower: 115, rewardYul: 320, devilMagic: 35, supreme: false }
      ]
    },
    {
      id: 'cave4',
      name: 'Cave 4: Abyssal Vault',
      tier: 'Strong',
      reqStatus: 'Captain',
      devils: [
        { id: 'd13', name: 'Crimson Malice (High-Rank)', reqPower: 135, rewardYul: 380, devilMagic: 42, supreme: false },
        { id: 'd14', name: 'Qliphoth Gatekeeper', reqPower: 150, rewardYul: 420, devilMagic: 46, supreme: false },
        { id: 'd15', name: 'Nacht-Bound Shade', reqPower: 165, rewardYul: 460, devilMagic: 50, supreme: false },
        { id: 'd16', name: 'Zagred (Word Soul Devil)', reqPower: 185, rewardYul: 550, devilMagic: 60, supreme: false }
      ]
    },
    {
      id: 'cave5',
      name: 'Cave 5: Qliphoth Gate I',
      tier: 'Supreme',
      reqStatus: 'Captain',
      devils: [
        { id: 'd17', name: 'Lilith (Demon Ice)', reqPower: 220, rewardYul: 700, devilMagic: 85, supreme: true },
        { id: 'd18', name: 'Naamah (Demon Flame)', reqPower: 235, rewardYul: 740, devilMagic: 85, supreme: true },
        { id: 'd19', name: 'Adrammelech', reqPower: 260, rewardYul: 820, devilMagic: 95, supreme: true },
        { id: 'd20', name: 'Megicula (Curse-Warding)', reqPower: 290, rewardYul: 920, devilMagic: 110, supreme: true }
      ]
    },
    {
      id: 'cave6',
      name: 'Cave 6: Qliphoth Throne',
      tier: 'Supreme',
      reqStatus: 'Captain',
      devils: [
        { id: 'd21', name: 'Lucifugus', reqPower: 320, rewardYul: 1000, devilMagic: 120, supreme: true },
        { id: 'd22', name: 'Beelzebub (Spatial)', reqPower: 350, rewardYul: 1150, devilMagic: 135, supreme: true },
        { id: 'd23', name: 'Astaroth (Time Shadow)', reqPower: 380, rewardYul: 1300, devilMagic: 150, supreme: true },
        { id: 'd24', name: 'Lucifero (Gravity King)', reqPower: 420, rewardYul: 1600, devilMagic: 180, supreme: true }
      ]
    }
  ];

  var STATUS_ORDER = ['Beginner', 'Mage', 'Captain', 'Ultra-Strong Mage', 'Wizard King'];
  var state = loadState();
  var quizStep = 0;
  var quizScores = {};
  var quizReasons = [];
  var activeTab = 'game'; // 'game' | 'codex' | 'ctf'

  function defaultState() {
    return {
      magicId: null,
      magicReason: '',
      mirrorUnlocked: false,
      codexDismissed: false,
      age: 5,
      status: 'Beginner',
      grimoires: 1,
      grimoire1Pct: 0,
      grimoire2Pct: 0,
      basePower: 12,
      devilMagic: 0,
      yul: 150,
      boughtSpells: [],
      friends: [],
      crewFormed: false,
      squad: [],
      activeCave: 0,
      defeatedDevils: [],
      contracts: [],
      supremeContracts: 0,
      wizardKingWon: false,
      logs: []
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

  function getMagic() {
    return MAGICS[state.magicId] || MAGICS.fire;
  }

  function addLog(text, type) {
    state.logs.unshift({ text: text, type: type || '' });
    if (state.logs.length > 25) state.logs.pop();
  }

  function hasMinStatus(req) {
    return STATUS_ORDER.indexOf(state.status) >= STATUS_ORDER.indexOf(req);
  }

  function getTotalPower() {
    var mg = getMagic();
    var total = state.basePower + (mg.powerBonus || 0) + Math.round(state.devilMagic * 0.45);
    for (var i = 0; i < MARKET_SPELLS.length; i++) {
      if (state.boughtSpells.indexOf(MARKET_SPELLS[i].id) !== -1) {
        total += MARKET_SPELLS[i].power;
      }
    }
    var fMult = mg.friendMult || 1;
    for (var j = 0; j < KINGDOM_PEOPLE.length; j++) {
      var p = KINGDOM_PEOPLE[j];
      if (state.friends.indexOf(p.id) !== -1) total += Math.round(p.bonus * 0.5 * fMult);
      if (state.squad.indexOf(p.id) !== -1) total += Math.round(p.bonus * fMult);
    }
    return total;
  }

  // Pick the highest-scoring non-exclusive Magic Attribute from all 10 answers
  function resolveAwakenedMagic() {
    var bestId = 'fire';
    var bestScore = -1;
    var keys = Object.keys(MAGICS);
    for (var i = 0; i < keys.length; i++) {
      var id = keys[i];
      if (MAGICS[id].exclusive || MAGICS[id].ctfLocked) continue; // Never award Time or CTF-locked Mirror Magic
      var sc = quizScores[id] || 0;
      if (sc > bestScore) {
        bestScore = sc;
        bestId = id;
      }
    }

    var mg = MAGICS[bestId];
    // Pick up to 3 distinct reasons explaining WHY they got this magic
    var topReasons = [];
    for (var r = 0; r < quizReasons.length; r++) {
      if (quizReasons[r].weights[bestId]) {
        topReasons.push(quizReasons[r].reason);
      }
      if (topReasons.length >= 3) break;
    }
    if (topReasons.length === 0 && quizReasons.length > 0) {
      topReasons.push(quizReasons[0].reason);
    }

    state.magicId = bestId;
    state.magicReason =
      'Why you got ' + mg.name + ': Across your 10 answers, ' +
      topReasons.join(', and ') +
      '. That instinct resonates directly with a ' + mg.magicClass + '-class ' + mg.name + ' grimoire.';
    state.codexDismissed = false;
    activeTab = 'codex';

    addLog('Your Grimoire awakened ' + mg.name + ' [' + mg.magicClass + ' Class]! Born at age 5 with 150 Yul.', 'warn');
    addLog('Innate Trait — ' + mg.trait, 'good');
    saveState();
    render();
  }

  function renderQuiz() {
    var q = QUIZ_QUESTIONS[quizStep];
    document.getElementById('bc-quiz-progress').textContent =
      'Critical Trial ' + (quizStep + 1) + ' of ' + QUIZ_QUESTIONS.length;
    document.getElementById('bc-quiz-question').textContent = q.prompt;
    var optsEl = document.getElementById('bc-quiz-options');
    optsEl.innerHTML = '';

    for (var i = 0; i < q.options.length; i++) {
      (function (opt) {
        var btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'quiz-option';
        btn.textContent = opt.text;
        btn.addEventListener('click', function () {
          var keys = Object.keys(opt.weights);
          for (var k = 0; k < keys.length; k++) {
            var mKey = keys[k];
            quizScores[mKey] = (quizScores[mKey] || 0) + opt.weights[mKey];
          }
          quizReasons.push({ reason: opt.reason, weights: opt.weights });
          quizStep += 1;
          if (quizStep >= QUIZ_QUESTIONS.length) {
            resolveAwakenedMagic();
          } else {
            renderQuiz();
          }
        });
        optsEl.appendChild(btn);
      })(q.options[i]);
    }
  }

  function renderCodex() {
    var verdictCard = document.getElementById('bc-verdict-card');
    if (state.magicId) {
      verdictCard.hidden = false;
      var mg = getMagic();
      var tierBadge = document.getElementById('bc-verdict-tier');
      tierBadge.className = 'tier-badge tier-' + mg.magicClass.toLowerCase();
      tierBadge.textContent = mg.magicClass + ' Class';

      document.getElementById('bc-verdict-title').textContent = 'You Awakened: ' + mg.name;
      document.getElementById('bc-verdict-why').textContent = state.magicReason;
      document.getElementById('bc-verdict-ability').innerHTML = '<strong>Ability:</strong> ' + mg.ability;
      document.getElementById('bc-verdict-weakness').innerHTML = '<strong>Weakness:</strong> ' + mg.weakness;
    } else {
      verdictCard.hidden = true;
    }

    var grid = document.getElementById('bc-codex-grid');
    grid.innerHTML = '';
    var keys = Object.keys(MAGICS);
    for (var t = 0; t < TIER_ORDER.length; t++) {
      var tierName = TIER_ORDER[t];
      for (var k = 0; k < keys.length; k++) {
        var item = MAGICS[keys[k]];
        if (item.magicClass !== tierName) continue;

        var isMirrorLocked = item.ctfLocked && !state.mirrorUnlocked;
        var card = document.createElement('article');
        card.className = 'codex-card' +
          (item.id === state.magicId ? ' is-yours' : '') +
          (item.exclusive || (item.ctfLocked && state.mirrorUnlocked) ? ' is-exclusive' : '');

        var statusLabel = item.id === state.magicId
          ? ' · YOURS'
          : (isMirrorLocked ? ' · LOCKED (ISFCR FLAG)' : (item.ctfLocked ? ' · UNLOCKED' : ''));

        var bodyHtml =
          '<div><span class="tier-badge tier-' + item.magicClass.toLowerCase() + '">' +
          item.magicClass + statusLabel + '</span></div>' +
          '<h3>' + item.name + '</h3>';

        if (isMirrorLocked) {
          bodyHtml +=
            '<p><strong>Unlock Requirement:</strong> Find the Base64 flag enclosed in <code>{...}</code> in the source code, decrypt it, and submit the decrypted flag in the <strong>ISFCR Flag</strong> tab.</p>';
        } else {
          bodyHtml +=
            '<p><strong>Ability:</strong> ' + item.ability + '</p>' +
            '<p><strong>Weakness:</strong> ' + item.weakness + '</p>';
        }
        card.innerHTML = bodyHtml;
        grid.appendChild(card);
      }
    }
  }

  // Train Magic: grows Grimoire I -> Age 15 (Grimoire II & Mage) -> Max Grimoire II (Captain)
  function trainMagic() {
    var mg = getMagic();
    var growAmt = 20 + (mg.trainGrowBonus || 0);
    var yulGain = 35 + (mg.trainYulBonus || 0);

    if (state.grimoires === 1) {
      state.grimoire1Pct = Math.min(100, state.grimoire1Pct + growAmt);
      state.age = Math.min(15, state.age + 2);
      state.basePower += 4;
      state.yul += yulGain;
      addLog('Trained Grimoire I! Now age ' + state.age + ' (+4 Power, +' + yulGain + ' Yul).', 'good');

      if (state.grimoire1Pct >= 100 || state.age >= 15) {
        state.age = 15;
        state.grimoire1Pct = 100;
        state.grimoires = 2;
        state.status = 'Mage';
        addLog('You turned 15 and earned your SECOND GRIMOIRE! Status upgraded to Mage!', 'warn');
      }
    } else if (state.grimoire2Pct < 100) {
      state.grimoire2Pct = Math.min(100, state.grimoire2Pct + growAmt);
      state.age += 1;
      state.basePower += 8;
      state.yul += yulGain + 20;
      addLog('Trained Grimoire II (' + state.grimoire2Pct + '/100)! (+8 Power, +' + (yulGain + 20) + ' Yul).', 'good');

      if (state.grimoire2Pct >= 100) {
        state.status = 'Captain';
        addLog('Grimoire II reached MAX limit! You are now a Magic Knight CAPTAIN! You can form your own crew.', 'warn');
      }
    } else {
      state.basePower += 10;
      state.yul += yulGain + 30;
      addLog('Intense Captain training complete! (+10 Power, +' + (yulGain + 30) + ' Yul).', 'good');
    }

    saveState();
    render();
  }

  function huntDevil(devil, cave) {
    if (!hasMinStatus(cave.reqStatus)) {
      addLog('Reach ' + cave.reqStatus + ' rank before entering ' + cave.name + '!', 'bad');
      render();
      return;
    }
    var mg = getMagic();
    var pwr = getTotalPower();
    if ((cave.tier === 'Strong' || cave.tier === 'Supreme') && mg.devilBonus) {
      pwr += mg.devilBonus;
    }
    var req = Math.max(10, devil.reqPower - (mg.caveDiscount || 0));

    if (pwr < req) {
      addLog(devil.name + ' is too strong! Need ' + req + ' effective Power (you have ' + pwr + ').', 'bad');
      render();
      return;
    }

    var gainedMagic = devil.devilMagic + (mg.huntMagicBonus || 0);
    state.yul += devil.rewardYul;
    state.devilMagic += gainedMagic;
    if (state.defeatedDevils.indexOf(devil.id) === -1) {
      state.defeatedDevils.push(devil.id);
    }
    addLog('Hunted ' + devil.name + '! Gained +' + gainedMagic + ' Devil Magic & +' + devil.rewardYul + ' Yul.', 'good');
    saveState();
    render();
  }

  function makeContract(devil) {
    if (state.contracts.indexOf(devil.id) !== -1) return;
    state.contracts.push(devil.id);
    state.basePower += devil.supreme ? 45 : 14;

    if (devil.supreme) {
      state.supremeContracts += 1;
      if (!state.wizardKingWon && STATUS_ORDER.indexOf(state.status) < STATUS_ORDER.indexOf('Ultra-Strong Mage')) {
        state.status = 'Ultra-Strong Mage';
        addLog('Contract forged with Supreme Devil ' + devil.name + '! Status changed to ULTRA-STRONG MAGE!', 'warn');
      } else {
        addLog('Forged Supreme Contract #' + state.supremeContracts + ' with ' + devil.name + '!', 'warn');
      }
      if (state.supremeContracts >= 2 && !state.wizardKingWon) {
        addLog('You now hold 2 Supreme Devil Contracts! Challenge Wizard King Julius Novachrono!', 'warn');
      }
    } else {
      addLog('Devil Contract formed with ' + devil.name + ' (+14 Power).', 'good');
    }

    saveState();
    render();
  }

  function challengeJulius() {
    if (state.supremeContracts < 2 || state.wizardKingWon) return;
    var pwr = getTotalPower();
    if (pwr < 340) {
      addLog('Wizard King Julius Novachrono halted your spell with Time Magic! Reach 340 Power (you have ' + pwr + ').', 'bad');
      render();
      return;
    }
    state.wizardKingWon = true;
    state.status = 'Wizard King';
    addLog('Your ' + getMagic().name + ' overwhelmed Julius Novachrono\'s Time Magic—you are the new WIZARD KING!', 'good');
    saveState();
    render();
  }

  function updateCharacterAppearance(mg) {
    document.getElementById('bc-char-aura').setAttribute('fill', mg.aura);
    document.getElementById('bc-char-hair').setAttribute('fill', mg.hair);
    document.getElementById('bc-char-robe').setAttribute('fill', mg.robe);
    document.getElementById('bc-char-eye-l').setAttribute('fill', mg.eyes);
    document.getElementById('bc-char-eye-r').setAttribute('fill', mg.eyes);
    document.getElementById('bc-char-sigil').setAttribute('stroke', mg.aura);
    document.getElementById('bc-char-sigil-core').setAttribute('fill', mg.aura);
    document.getElementById('bc-book1-cover').setAttribute('fill', mg.robe);
    document.getElementById('bc-book1-cover').setAttribute('stroke', mg.aura);

    var isCaptainOrHigher = hasMinStatus('Captain');
    var isDevilTier = hasMinStatus('Ultra-Strong Mage');
    var isWK = state.wizardKingWon;

    document.getElementById('bc-char-mantle').hidden = !isCaptainOrHigher;
    document.getElementById('bc-char-horns').hidden = !isDevilTier;
    document.getElementById('bc-char-wing').hidden = !isDevilTier;
    document.getElementById('bc-char-crown').hidden = !isWK;

    document.getElementById('bc-char-title').textContent = mg.name + ' Mage';
    document.getElementById('bc-char-badge').textContent = state.status + ' · ' + mg.magicClass + ' Class';
    document.getElementById('bc-char-look-desc').textContent = isWK
      ? 'Crowned Wizard King with Devil Union wing & horns channeling ' + mg.name + '!'
      : (isDevilTier
        ? 'Devil-contract horns and shadow wing amplify your ' + mg.name + '!'
        : (isCaptainOrHigher
          ? 'Dressed in a gold-trimmed Magic Knight Captain mantle (' + mg.name + ').'
          : mg.trait));
  }

  function render() {
    var quizPanel = document.getElementById('bc-quiz-panel');
    var codexPanel = document.getElementById('bc-codex-panel');
    var ctfPanel = document.getElementById('bc-ctf-panel');
    var board = document.getElementById('bc-game-board');

    var tabGame = document.getElementById('bc-tab-game');
    var tabCodex = document.getElementById('bc-tab-codex');
    var tabCtf = document.getElementById('bc-tab-ctf');
    tabGame.classList.toggle('is-active', activeTab === 'game');
    tabCodex.classList.toggle('is-active', activeTab === 'codex');
    tabCtf.classList.toggle('is-active', activeTab === 'ctf');

    // Update Mirror equip button visibility inside ISFCR Flag tab
    var equipWrap = document.getElementById('bc-mirror-equip-wrap');
    if (equipWrap) equipWrap.hidden = !state.mirrorUnlocked;

    if (activeTab === 'ctf') {
      quizPanel.hidden = true;
      codexPanel.hidden = true;
      board.hidden = true;
      ctfPanel.hidden = false;
      return;
    }

    if (activeTab === 'codex' || (state.magicId && !state.codexDismissed)) {
      activeTab = 'codex';
      tabGame.classList.remove('is-active');
      tabCodex.classList.add('is-active');
      quizPanel.hidden = true;
      ctfPanel.hidden = true;
      board.hidden = true;
      codexPanel.hidden = false;
      renderCodex();
      return;
    }

    ctfPanel.hidden = true;
    codexPanel.hidden = true;

    if (!state.magicId) {
      quizPanel.hidden = false;
      board.hidden = true;
      renderQuiz();
      return;
    }

    quizPanel.hidden = true;
    board.hidden = false;

    var mg = getMagic();
    updateCharacterAppearance(mg);

    document.getElementById('bc-magic-name').textContent = mg.name + ' (' + mg.magicClass + ')';
    document.getElementById('bc-age').textContent = state.age + ' yrs';
    document.getElementById('bc-status').textContent = state.status;
    document.getElementById('bc-grimoires').textContent = String(state.grimoires);
    document.getElementById('bc-power').textContent = String(getTotalPower());
    document.getElementById('bc-devil-magic').textContent = String(state.devilMagic);
    document.getElementById('bc-yul').textContent = state.yul + ' Yul';

    document.getElementById('bc-book-2').hidden = state.grimoires < 2;
    document.getElementById('bc-book2-locked').style.display = state.grimoires < 2 ? 'block' : 'none';

    if (state.grimoires === 1) {
      document.getElementById('bc-train-label').textContent = 'Grimoire I Growth (2nd at Age 15)';
      document.getElementById('bc-train-pct').textContent = state.grimoire1Pct + ' / 100';
      document.getElementById('bc-train-bar').style.width = state.grimoire1Pct + '%';
    } else {
      document.getElementById('bc-train-label').textContent = 'Grimoire II Mastery (Captain at 100)';
      document.getElementById('bc-train-pct').textContent = state.grimoire2Pct + ' / 100';
      document.getElementById('bc-train-bar').style.width = state.grimoire2Pct + '%';
    }

    document.getElementById('bc-captain-crew-btn').hidden = !(hasMinStatus('Captain') && !state.crewFormed);
    document.getElementById('bc-julius-btn').hidden = !(state.supremeContracts >= 2 && !state.wizardKingWon);

    var endBanner = document.getElementById('bc-ending-banner');
    if (state.wizardKingWon) {
      endBanner.hidden = false;
      endBanner.innerHTML =
        '<strong>All Hail the New Wizard King!</strong> Wielding ' + mg.name +
        ' and 2 Supreme Devil Contracts, you defeated Julius Novachrono and earned Time Magic mastery! ' +
        '<a href="timespace.html" style="color:#5eead4; font-weight:700;">Visit Time Space &rarr;</a>';
    } else {
      endBanner.hidden = true;
    }

    // Spell Market
    document.getElementById('bc-spell-slots').textContent = state.boughtSpells.length + ' / ' + state.grimoires;
    var marketList = document.getElementById('bc-market-list');
    marketList.innerHTML = '';
    for (var m = 0; m < MARKET_SPELLS.length; m++) {
      (function (sp) {
        var owned = state.boughtSpells.indexOf(sp.id) !== -1;
        var slotsFull = state.boughtSpells.length >= state.grimoires;
        var row = document.createElement('div');
        row.className = 'item-row';
        row.innerHTML =
          '<div class="item-info"><strong>' + sp.name + ' (+' + sp.power + ' Power)</strong>' +
          '<span>' + sp.desc + ' · ' + sp.cost + ' Yul</span></div>';
        var btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'game-btn is-violet';
        if (owned) {
          btn.textContent = 'Learned ✓';
          btn.disabled = true;
        } else {
          btn.textContent = slotsFull ? 'Slot Full' : 'Buy (' + sp.cost + ' Yul)';
          btn.disabled = slotsFull || state.yul < sp.cost;
          btn.addEventListener('click', function () {
            state.yul -= sp.cost;
            state.boughtSpells.push(sp.id);
            addLog('Bought ' + sp.name + ' from the Clover Market!', 'good');
            saveState();
            render();
          });
        }
        row.appendChild(btn);
        marketList.appendChild(row);
      })(MARKET_SPELLS[m]);
    }

    // 6 Devil Caves
    document.getElementById('bc-contracts-summary').textContent =
      'Total Devil Contracts: ' + state.contracts.length +
      ' · Supreme Contracts: ' + state.supremeContracts + ' / 2 (needed for Julius)';

    var cavesTabs = document.getElementById('bc-caves-tabs');
    cavesTabs.innerHTML = '';
    for (var c = 0; c < CAVES.length; c++) {
      (function (idx, cave) {
        var btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'game-btn' + (state.activeCave === idx ? ' is-active' : '');
        btn.textContent = 'Cave ' + (idx + 1) + ' (' + cave.tier + ')';
        btn.addEventListener('click', function () {
          state.activeCave = idx;
          saveState();
          render();
        });
        cavesTabs.appendChild(btn);
      })(c, CAVES[c]);
    }

    var cave = CAVES[state.activeCave];
    var cavesList = document.getElementById('bc-caves-list');
    cavesList.innerHTML = '';
    for (var d = 0; d < cave.devils.length; d++) {
      (function (devil) {
        var beaten = state.defeatedDevils.indexOf(devil.id) !== -1;
        var contracted = state.contracts.indexOf(devil.id) !== -1;
        var req = Math.max(10, devil.reqPower - (mg.caveDiscount || 0));
        var row = document.createElement('div');
        row.className = 'item-row';
        row.innerHTML =
          '<div class="item-info"><strong>' + devil.name + (contracted ? ' ★ Contracted' : '') + '</strong>' +
          '<span>' + cave.tier + ' Devil · Needs ' + req + ' Power (Rank: ' + cave.reqStatus + ') · +' + devil.devilMagic + ' Devil Magic</span></div>';

        var actions = document.createElement('div');
        actions.className = 'btn-row';

        var huntBtn = document.createElement('button');
        huntBtn.type = 'button';
        huntBtn.className = 'game-btn is-danger';
        huntBtn.textContent = beaten ? 'Hunt Again' : 'Hunt';
        huntBtn.addEventListener('click', function () {
          huntDevil(devil, cave);
        });
        actions.appendChild(huntBtn);

        if (beaten && !contracted) {
          var contractBtn = document.createElement('button');
          contractBtn.type = 'button';
          contractBtn.className = 'game-btn is-gold';
          contractBtn.textContent = 'Make Contract';
          contractBtn.addEventListener('click', function () {
            makeContract(devil);
          });
          actions.appendChild(contractBtn);
        }

        row.appendChild(actions);
        cavesList.appendChild(row);
      })(cave.devils[d]);
    }

    // Clover Kingdom Friends & Squad
    var friendsList = document.getElementById('bc-friends-list');
    friendsList.innerHTML = '';
    for (var f = 0; f < KINGDOM_PEOPLE.length; f++) {
      (function (person) {
        var isFriend = state.friends.indexOf(person.id) !== -1;
        var inSquad = state.squad.indexOf(person.id) !== -1;
        var row = document.createElement('div');
        row.className = 'item-row';
        row.innerHTML =
          '<div class="item-info"><strong>' + person.name + (inSquad ? ' (In Squad)' : '') + '</strong>' +
          '<span>' + person.title + ' · +' + person.bonus + ' Squad Power</span></div>';

        var btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'game-btn';
        if (!isFriend) {
          btn.textContent = 'Befriend (' + person.giftCost + ' Yul)';
          btn.disabled = state.yul < person.giftCost;
          btn.addEventListener('click', function () {
            state.yul -= person.giftCost;
            state.friends.push(person.id);
            addLog('Became friends with ' + person.name + '!', 'good');
            saveState();
            render();
          });
        } else if (state.crewFormed && !inSquad) {
          btn.className = 'game-btn is-gold';
          btn.textContent = 'Recruit to Squad';
          btn.addEventListener('click', function () {
            state.squad.push(person.id);
            addLog(person.name + ' joined your Magic Knight squad!', 'good');
            saveState();
            render();
          });
        } else if (inSquad) {
          btn.textContent = 'Squadmate ✓';
          btn.disabled = true;
        } else {
          btn.textContent = 'Friend ✓';
          btn.disabled = true;
        }
        row.appendChild(btn);
        friendsList.appendChild(row);
      })(KINGDOM_PEOPLE[f]);
    }

    // Logs
    var logEl = document.getElementById('bc-log');
    logEl.innerHTML = '';
    for (var l = 0; l < state.logs.length; l++) {
      var entry = document.createElement('div');
      entry.className = 'log-entry' + (state.logs[l].type ? ' is-' + state.logs[l].type : '');
      entry.textContent = state.logs[l].text;
      logEl.appendChild(entry);
    }
  }

  document.getElementById('bc-tab-game').addEventListener('click', function () {
    activeTab = 'game';
    if (state.magicId) state.codexDismissed = true;
    saveState();
    render();
  });
  document.getElementById('bc-tab-codex').addEventListener('click', function () {
    activeTab = 'codex';
    render();
  });
  document.getElementById('bc-tab-ctf').addEventListener('click', function () {
    activeTab = 'ctf';
    render();
  });

  // Verify decrypted ISFCR CTF flag by Base64-encoding user input and comparing
  document.getElementById('bc-ctf-submit').addEventListener('click', function () {
    var inputEl = document.getElementById('bc-ctf-input');
    var feedbackEl = document.getElementById('bc-ctf-feedback');
    var raw = (inputEl.value || '').trim();

    var valid = false;
    try {
      valid = btoa(raw) === 'SVNGQ1J7bWlycm9yX21hZ2ljX3VubG9ja2VkfQ==';
    } catch (e) {
      valid = false;
    }

    if (valid) {
      state.mirrorUnlocked = true;
      feedbackEl.style.color = '#6ee79c';
      feedbackEl.textContent = 'Flag decrypted and accepted! Mirror Magic is now unlocked.';
      addLog('ISFCR Capture Flag verified! Mirror Magic unlocked.', 'warn');
      saveState();
      render();
    } else {
      feedbackEl.style.color = '#ff8585';
      feedbackEl.textContent = 'Not quite! Find the Base64 string inside {...} in the HTML source, decode it, and enter the decrypted flag.';
    }
  });

  document.getElementById('bc-equip-mirror-btn').addEventListener('click', function () {
    if (!state.mirrorUnlocked) return;
    state.magicId = 'mirror';
    state.magicReason = 'Unlocked by finding and submitting the hidden ISFCR Base64 Capture Flag!';
    state.codexDismissed = true;
    activeTab = 'game';
    addLog('Equipped Mirror Magic [Intermediate Class]! Trait: ' + MAGICS.mirror.trait, 'warn');
    saveState();
    render();
  });

  document.getElementById('bc-start-adventure-btn').addEventListener('click', function () {
    state.codexDismissed = true;
    activeTab = 'game';
    saveState();
    render();
  });
  document.getElementById('bc-train-btn').addEventListener('click', trainMagic);
  document.getElementById('bc-errand-btn').addEventListener('click', function () {
    var gain = 60 + (getMagic().errandBonus || 0);
    state.yul += gain;
    addLog('Helped Clover citizens with a magic errand (+' + gain + ' Yul).', 'good');
    saveState();
    render();
  });
  document.getElementById('bc-captain-crew-btn').addEventListener('click', function () {
    state.crewFormed = true;
    addLog('You founded your own Clover Magic Knight Squad! Recruit your friends on the right.', 'warn');
    saveState();
    render();
  });
  document.getElementById('bc-julius-btn').addEventListener('click', challengeJulius);
  document.getElementById('bc-reset-btn').addEventListener('click', function () {
    quizStep = 0;
    quizScores = {};
    quizReasons = [];
    activeTab = 'game';
    state = defaultState();
    saveState();
    render();
  });

  render();
})();
