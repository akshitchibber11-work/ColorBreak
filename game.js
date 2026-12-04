// ============================================================================
// COLOR BREAK v4.0 - Strict 20s Timer, Red Alarm Flash, Cop Taser & XX Knockout
// ============================================================================

const LESSON_TEMPLATES = [
  {
    concept: "PRIMARY COLORS",
    title: "PURE PRIMARY RED",
    desc: "Primary colors (Red, Yellow, Blue) cannot be made by mixing other colors. Connect 1 RED node through 3 WHITE dots to charge the lock without diluting the hue.",
    targetColor: "#ff2a2a",
    targetName: "PURE PRIMARY RED",
    targetHint: "1x RED + 3x WHITE DOTS",
    req: { R: 1, Y: 0, B: 0, W: 3 },
    grid: [
      ["R", "W", "W", "W", "B"],
      ["#", "#", "#", "W", "#"],
      ["Y", "W", "W", "W", "W"],
      ["W", "#", "W", "#", "W"],
      ["B", "W", "W", "W", "Y"]
    ]
  },
  {
    concept: "SECONDARY COLORS",
    title: "SECONDARY GREEN",
    desc: "Secondary colors come from mixing two equal Primary colors. Bridge 1 YELLOW and 1 BLUE across 2 WHITE dots to create vibrant GREEN!",
    targetColor: "#22dd55",
    targetName: "SECONDARY GREEN",
    targetHint: "1x YELLOW + 1x BLUE + 2x WHITE",
    req: { R: 0, Y: 1, B: 1, W: 2 },
    grid: [
      ["R", "W", "Y", "W", "R"],
      ["W", "#", "W", "#", "W"],
      ["W", "W", "W", "W", "B"],
      ["#", "W", "#", "W", "#"],
      ["Y", "W", "B", "W", "R"]
    ]
  },
  {
    concept: "MONOCHROMATIC TINTS",
    title: "PASTEL SKY TINT",
    desc: "A Monochromatic Tint adds WHITE to a single hue to raise its lightness (value). Connect 1 BLUE node through 4 WHITE dots!",
    targetColor: "#8cd3ff",
    targetName: "SKY BLUE TINT",
    targetHint: "1x BLUE + 4x WHITE DOTS",
    req: { R: 0, Y: 0, B: 1, W: 4 },
    grid: [
      ["B", "W", "W", "#", "R"],
      ["#", "#", "W", "#", "W"],
      ["Y", "W", "W", "W", "W"],
      ["W", "#", "#", "W", "#"],
      ["W", "W", "W", "W", "Y"]
    ]
  },
  {
    concept: "ANALOGOUS HARMONY",
    title: "WARM RED-ORANGE",
    desc: "Analogous colors sit next to each other on the color wheel. Mix 2 REDS + 1 YELLOW + 2 WHITE dots for a warm RED-ORANGE glow!",
    targetColor: "#ff6b1a",
    targetName: "WARM RED-ORANGE",
    targetHint: "2x RED + 1x YELLOW + 2x WHITE",
    req: { R: 2, Y: 1, B: 0, W: 2 },
    grid: [
      ["R", "W", "R", "#", "B"],
      ["W", "#", "W", "W", "W"],
      ["Y", "W", "W", "#", "B"],
      ["#", "W", "#", "W", "W"],
      ["B", "W", "Y", "W", "R"]
    ]
  },
  {
    concept: "COMPLEMENTARY COLORS",
    title: "COMPLEMENTARY NEUTRALIZATION",
    desc: "Opposite colors—VIOLET (Red+Blue) and YELLOW—cancel out into a rich EARTH UMBER when mixed together. Combine 1R + 1B + 1Y + 2W!",
    targetColor: "#7c5e42",
    targetName: "NEUTRALIZED UMBER",
    targetHint: "1x RED + 1x BLUE + 1x YELLOW + 2x WHITE",
    req: { R: 1, Y: 1, B: 1, W: 2 },
    grid: [
      ["R", "W", "B", "#", "Y"],
      ["#", "W", "#", "W", "W"],
      ["W", "W", "Y", "W", "#"],
      ["W", "#", "#", "W", "B"],
      ["R", "W", "W", "W", "R"]
    ]
  },
  {
    concept: "SECONDARY VIOLET",
    title: "ROYAL VIOLET",
    desc: "Mixing cool BLUE and warm RED creates Secondary VIOLET. Link 1 RED + 1 BLUE + 3 WHITE dots to overload the laser barrier!",
    targetColor: "#b455f5",
    targetName: "SECONDARY VIOLET",
    targetHint: "1x RED + 1x BLUE + 3x WHITE",
    req: { R: 1, Y: 0, B: 1, W: 3 },
    grid: [
      ["R", "W", "W", "#", "Y"],
      ["#", "#", "W", "#", "W"],
      ["W", "W", "B", "W", "W"],
      ["W", "#", "#", "W", "#"],
      ["Y", "W", "W", "W", "R"]
    ]
  }
];

function findValidSolutionPath(grid, req) {
  const targetLen = req.R + req.Y + req.B + req.W;
  const dirs = [
    [-1, 0],
    [1, 0],
    [0, -1],
    [0, 1]
  ];

  function dfs(r, c, visited, counts, currentPath) {
    if (currentPath.length === targetLen) {
      if (
        counts.R === req.R &&
        counts.Y === req.Y &&
        counts.B === req.B &&
        counts.W === req.W
      ) {
        return [...currentPath];
      }
      return null;
    }

    for (const [dr, dc] of dirs) {
      const nr = r + dr;
      const nc = c + dc;
      if (nr >= 0 && nr < 5 && nc >= 0 && nc < 5) {
        const key = `${nr},${nc}`;
        const cell = grid[nr][nc];
        if (!visited.has(key) && cell !== "#" && counts[cell] + 1 <= req[cell]) {
          visited.add(key);
          counts[cell]++;
          currentPath.push({ r: nr, c: nc });

          const found = dfs(nr, nc, visited, counts, currentPath);
          if (found) return found;

          currentPath.pop();
          counts[cell]--;
          visited.delete(key);
        }
      }
    }
    return null;
  }

  for (let r = 0; r < 5; r++) {
    for (let c = 0; c < 5; c++) {
      const cell = grid[r][c];
      if (cell !== "#" && req[cell] > 0) {
        const counts = { R: 0, Y: 0, B: 0, W: 0 };
        counts[cell] = 1;
        const visited = new Set([`${r},${c}`]);
        const sol = dfs(r, c, visited, counts, [{ r, c }]);
        if (sol) return sol;
      }
    }
  }
  return null;
}

LESSON_TEMPLATES.forEach((tpl) => {
  tpl.verifiedPath = findValidSolutionPath(tpl.grid, tpl.req);
});

class ArcadeAudio {
  constructor() {
    this.enabled = true;
    this.ctx = null;
  }

  init() {
    if (!this.ctx) {
      this.ctx = new (window.AudioContext || window.webkitAudioContext)();
    }
    if (this.ctx.state === "suspended") {
      this.ctx.resume();
    }
  }

  tone(freq, type = "square", dur = 0.09, slide = null, vol = 0.12) {
    if (!this.enabled) return;
    this.init();
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, this.ctx.currentTime);
    if (slide) {
      osc.frequency.exponentialRampToValueAtTime(slide, this.ctx.currentTime + dur);
    }
    gain.gain.setValueAtTime(vol, this.ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + dur);
    osc.connect(gain);
    gain.connect(this.ctx.destination);
    osc.start();
    osc.stop(this.ctx.currentTime + dur);
  }

  blip(n) {
    this.tone(330 + n * 55, "square", 0.07);
  }

  undo() {
    this.tone(260, "triangle", 0.08, 150);
  }

  shock() {
    this.tone(140, "sawtooth", 0.25, 65, 0.15);
  }

  warningSiren() {
    for (let i = 0; i < 4; i++) {
      setTimeout(() => {
        this.tone(920, "sawtooth", 0.22, 520, 0.18);
      }, i * 240);
    }
  }

  taserBlast() {
    this.tone(240, "sawtooth", 0.55, 55, 0.18);
    setTimeout(() => this.tone(190, "square", 0.45, 48, 0.16), 140);
  }

  unlock() {
    [523.25, 659.25, 783.99, 1046.5].forEach((f, i) => {
      setTimeout(() => this.tone(f, "square", 0.14), i * 85);
    });
  }
}

const sfx = new ArcadeAudio();

let gameMode = "TITLE";
let score = 0;
let animFrame = 0;

let prisonerX = 140;
let prisonerFacing = 1;
let prisonerFallen = false;
let shockTimer = 0;
let shockCooldown = 0;
let sparks = [];

let guards = [];
let arrestTimer = 0;

let attractDir = 1;
let attractGateX = 680;
let attractLeftWallX = 180;

const GATE_SPACING = 620;
let gates = [];
let activeGate = null;

let path = [];
let hintOverlayPath = [];
let isDragging = false;
let puzzleSolved = false;
const PUZZLE_TIME_LIMIT = 20.0;
let puzzleStartTimestamp = 0;
let puzzleTimeLeft = PUZZLE_TIME_LIMIT;
let timeoutTriggered = false;

const keys = { a: false, d: false };

const tunnelCanvas = document.getElementById("tunnelCanvas");
const tCtx = tunnelCanvas.getContext("2d");
const gridCanvas = document.getElementById("gridCanvas");
const gCtx = gridCanvas.getContext("2d");

const titleScreen = document.getElementById("title-screen");
const howtoScreen = document.getElementById("howto-screen");
const puzzleModal = document.getElementById("puzzle-modal");
const puzzleCard = document.getElementById("puzzle-card");
const timerBox = document.getElementById("timer-box");
const unlockToast = document.getElementById("unlock-toast");
const unlockLessonSummary = document.getElementById("unlock-lesson-summary");
const bustedModal = document.getElementById("busted-modal");

const hudGateBadge = document.getElementById("hud-gate-badge");
const hudConceptLabel = document.getElementById("hud-concept-label");
const hudScore = document.getElementById("hud-score");
const bottomPrompt = document.getElementById("bottom-prompt");

const puzLessonTag = document.getElementById("puz-lesson-tag");
const puzTitle = document.getElementById("puz-title");
const puzDesc = document.getElementById("puz-desc");
const targetSwatch = document.getElementById("target-swatch");
const targetName = document.getElementById("target-name");
const targetFormula = document.getElementById("target-formula");
const currentSwatch = document.getElementById("current-swatch");
const currentName = document.getElementById("current-name");
const currentFormula = document.getElementById("current-formula");
const puzStatus = document.getElementById("puz-status");

function ensureGatesUpTo(maxX) {
  while (gates.length === 0 || gates[gates.length - 1].x < maxX + 1200) {
    const idx = gates.length;
    const template = LESSON_TEMPLATES[idx % LESSON_TEMPLATES.length];
    gates.push({
      index: idx + 1,
      x: 680 + idx * GATE_SPACING,
      unlocked: false,
      unlockAnim: 0,
      lesson: template
    });
  }
}

function spawnElectricSparks(x, y, count = 24) {
  for (let i = 0; i < count; i++) {
    const angle = Math.random() * Math.PI * 2;
    const speed = 2 + Math.random() * 5.5;
    sparks.push({
      x,
      y,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed - 1.5,
      life: 18 + Math.floor(Math.random() * 14),
      color: i % 2 === 0 ? "#00f0ff" : "#ffde00"
    });
  }
}

document.getElementById("btn-play").addEventListener("click", () => {
  sfx.blip(3);
  titleScreen.classList.add("hidden");
  howtoScreen.classList.remove("hidden");
  gameMode = "HOWTO";
  bottomPrompt.textContent = "READ BRIEFING & START ESCAPE";
});

document.getElementById("btn-start-run").addEventListener("click", () => {
  sfx.blip(5);
  howtoScreen.classList.add("hidden");
  startFreshGame(true);
});

function startFreshGame(autoIntro = true) {
  bustedModal.classList.add("hidden");
  puzzleModal.classList.add("hidden");
  unlockToast.classList.add("hidden");
  howtoScreen.classList.add("hidden");
  titleScreen.classList.add("hidden");

  gates = [];
  ensureGatesUpTo(2000);
  prisonerX = 140;
  prisonerFacing = 1;
  prisonerFallen = false;
  shockTimer = 0;
  shockCooldown = 0;
  guards = [];
  sparks = [];
  score = 0;
  hudScore.textContent = "SCORE: 0000";

  if (autoIntro) {
    gameMode = "AUTO_INTRO";
    bottomPrompt.textContent = "RUNNING TO GATE 01...";
  } else {
    gameMode = "PLAYING";
    bottomPrompt.textContent = "USE [A] & [D] TO MOVE";
  }
}

function returnToHomeScreen() {
  sfx.blip(2);
  bustedModal.classList.add("hidden");
  puzzleModal.classList.add("hidden");
  unlockToast.classList.add("hidden");
  howtoScreen.classList.add("hidden");

  gates = [];
  guards = [];
  sparks = [];
  prisonerX = 180;
  prisonerFacing = 1;
  prisonerFallen = false;
  shockTimer = 0;
  score = 0;
  hudScore.textContent = "SCORE: 0000";
  hudGateBadge.textContent = "GATE 01";
  hudConceptLabel.textContent = "PRIMARY COLORS";

  gameMode = "TITLE";
  titleScreen.classList.remove("hidden");
  bottomPrompt.textContent = "PRESS PLAY TO BEGIN";
}

document.getElementById("btn-restart-game").addEventListener("click", () => {
  sfx.blip(3);
  startFreshGame(true);
});

document.getElementById("btn-restart-stage").addEventListener("click", () => {
  sfx.blip(4);
  bustedModal.classList.add("hidden");
  prisonerFallen = false;
  guards = [];
  shockTimer = 0;

  if (activeGate) {
    prisonerX = activeGate.x - 42;
    prisonerFacing = 1;
    openPuzzleForGate(activeGate);
  } else {
    startFreshGame(true);
  }
});

document.getElementById("btn-exit-home").addEventListener("click", () => {
  returnToHomeScreen();
});

document.getElementById("btn-close-puzzle").addEventListener("click", () => {
  if (gameMode !== "PUZZLE" || timeoutTriggered) return;
  puzzleModal.classList.add("hidden");
  gameMode = "PLAYING";
  prisonerX -= 36;
  shockCooldown = 35;
  bottomPrompt.textContent = "USE [A] & [D] TO MOVE — WALK INTO GATE TO OPEN LOCK";
});

document.getElementById("btn-sfx").addEventListener("click", (e) => {
  sfx.enabled = !sfx.enabled;
  e.target.textContent = sfx.enabled ? "SFX: ON" : "SFX: OFF";
});

window.addEventListener("keydown", (e) => {
  const k = e.key.toLowerCase();
  if (k === "a" || e.key === "ArrowLeft") keys.a = true;
  if (k === "d" || e.key === "ArrowRight") keys.d = true;

  if (gameMode === "PUZZLE" && !puzzleSolved && !timeoutTriggered) {
    if (k === "c") {
      path = [];
      sfx.undo();
      updateMixUI();
    } else if (k === "z" && path.length > 0) {
      path.pop();
      sfx.undo();
      updateMixUI();
    } else if (k === "h" && activeGate && activeGate.lesson.verifiedPath) {
      hintOverlayPath = activeGate.lesson.verifiedPath;
      sfx.blip(6);
    }
  }
});

window.addEventListener("keyup", (e) => {
  const k = e.key.toLowerCase();
  if (k === "a" || e.key === "ArrowLeft") keys.a = false;
  if (k === "d" || e.key === "ArrowRight") keys.d = false;
});

function triggerGateShockAndPuzzle(gate) {
  activeGate = gate;
  gameMode = "SHOCK_PAUSE";
  shockTimer = 38;
  sfx.shock();
  spawnElectricSparks(gate.x - 16, 330);

  hudGateBadge.textContent = `GATE ${String(gate.index).padStart(2, "0")}`;
  hudConceptLabel.textContent = gate.lesson.concept;
  bottomPrompt.textContent = "ELECTRIC SHOCK! SOLVE THE COLOR LOCK IN 20 SECONDS!";

  setTimeout(() => {
    openPuzzleForGate(gate);
  }, 650);
}

function openPuzzleForGate(gate) {
  gameMode = "PUZZLE";
  path = [];
  hintOverlayPath = [];
  puzzleSolved = false;
  timeoutTriggered = false;
  isDragging = false;
  keys.a = false;
  keys.d = false;

  puzzleStartTimestamp = performance.now();
  puzzleTimeLeft = PUZZLE_TIME_LIMIT;

  puzzleCard.classList.remove("alarm-red");
  puzzleModal.classList.remove("alarm-flash");
  timerBox.classList.remove("urgent");
  timerBox.textContent = "⏱ 20.0s";

  const l = gate.lesson;
  puzLessonTag.textContent = `GATE ${String(gate.index).padStart(2, "0")} • ${l.concept}`;
  puzTitle.textContent = `UNLOCK: ${l.title}`;
  puzDesc.textContent = l.desc;

  targetSwatch.style.backgroundColor = l.targetColor;
  targetName.textContent = l.targetName;
  targetFormula.textContent = l.targetHint;

  updateMixUI();
  puzzleModal.classList.remove("hidden");
  bottomPrompt.textContent = "STRICT 20 SECONDS! MATCH THE COLOR BEFORE TIME RUNS OUT!";
}

function triggerTimeoutAlarmAndGuards() {
  if (timeoutTriggered) return;
  timeoutTriggered = true;
  gameMode = "ALARM_FAIL";
  isDragging = false;

  sfx.warningSiren();

  puzzleModal.classList.add("alarm-flash");
  puzzleCard.classList.add("alarm-red");
  timerBox.textContent = "⏱ 0.0s!";
  puzStatus.className = "puz-status-bar alarm";
  puzStatus.textContent = "🚨 WARNING ALARM! TIME EXPIRED! 🚨";
  bottomPrompt.textContent = "WARNING ALARM! TWO COPS INBOUND!";

  setTimeout(() => {
    puzzleModal.classList.add("hidden");
    puzzleModal.classList.remove("alarm-flash");
    puzzleCard.classList.remove("alarm-red");

    gameMode = "GUARD_ARREST";
    arrestTimer = 0;
    prisonerFallen = false;

    guards = [
      {
        x: prisonerX - 230,
        targetX: prisonerX - 95,
        facing: 1,
        uniform: "BLUE",
        firing: false
      },
      {
        x: prisonerX + 250,
        targetX: prisonerX + 95,
        facing: -1,
        uniform: "YELLOW",
        firing: false
      }
    ];
  }, 1000);
}

function computeMixStats(selectedPath, grid) {
  let R = 0,
    Y = 0,
    B = 0,
    W = 0;
  for (const pt of selectedPath) {
    const cell = grid[pt.r][pt.c];
    if (cell === "R") R++;
    else if (cell === "Y") Y++;
    else if (cell === "B") B++;
    else if (cell === "W") W++;
  }
  return { R, Y, B, W, total: selectedPath.length };
}

function computeMixedVisual(stats) {
  if (stats.total === 0) {
    return { hex: "#111122", label: "EMPTY BEAM", formula: "Drag across grid dots" };
  }

  let r = 0,
    g = 0,
    b = 0;
  const pigmentCount = stats.R + stats.Y + stats.B;

  if (pigmentCount === 0) {
    return {
      hex: "#ffffff",
      label: "PURE WHITE",
      formula: `${stats.W}x WHITE (Add a Primary)`
    };
  }

  r += stats.R * 255 + stats.Y * 245;
  g += stats.Y * 225 + stats.B * 60;
  b += stats.B * 255;

  if (stats.Y > 0 && stats.B > 0 && stats.R === 0) {
    r = 34;
    g = 221;
    b = 85;
  } else if (stats.R > 0 && stats.Y > 0 && stats.B === 0) {
    const ratio = stats.R / (stats.R + stats.Y);
    r = 255;
    g = Math.round(210 * (1 - ratio) + 60 * ratio);
    b = 20;
  } else if (stats.R > 0 && stats.B > 0 && stats.Y === 0) {
    r = 180;
    g = 85;
    b = 245;
  } else if (stats.R > 0 && stats.Y > 0 && stats.B > 0) {
    r = 124;
    g = 94;
    b = 66;
  } else {
    r = Math.min(255, Math.round(r / pigmentCount));
    g = Math.min(255, Math.round(g / pigmentCount));
    b = Math.min(255, Math.round(b / pigmentCount));
  }

  const tintFactor = Math.min(0.62, stats.W * 0.11);
  r = Math.round(r + (255 - r) * tintFactor);
  g = Math.round(g + (255 - g) * tintFactor);
  b = Math.round(b + (255 - b) * tintFactor);

  const hex = "#" + [r, g, b].map((v) => v.toString(16).padStart(2, "0")).join("");

  const parts = [];
  if (stats.R) parts.push(`${stats.R}R`);
  if (stats.Y) parts.push(`${stats.Y}Y`);
  if (stats.B) parts.push(`${stats.B}B`);
  if (stats.W) parts.push(`${stats.W}W`);

  return {
    hex,
    label: `MIX (${parts.join("+")})`,
    formula: `R:${stats.R} | Y:${stats.Y} | B:${stats.B} | W:${stats.W}`
  };
}

function isExactMatch(stats, req) {
  return (
    stats.R === req.R &&
    stats.Y === req.Y &&
    stats.B === req.B &&
    stats.W === req.W
  );
}

function updateMixUI() {
  if (!activeGate) return;
  const lesson = activeGate.lesson;
  const stats = computeMixStats(path, lesson.grid);
  const mix = computeMixedVisual(stats);

  currentSwatch.style.backgroundColor = mix.hex;
  currentName.textContent = mix.label;
  currentFormula.textContent = mix.formula;

  if (puzzleSolved || timeoutTriggered || gameMode !== "PUZZLE") return;

  if (stats.total === 0) {
    puzStatus.className = "puz-status-bar";
    puzStatus.textContent = "CONNECT DOTS TO MATCH TARGET COLOR";
  } else if (isExactMatch(stats, lesson.req)) {
    puzzleSolved = true;
    isDragging = false;
    const timeBonus = Math.ceil(puzzleTimeLeft) * 15;
    score += 250 + timeBonus;
    hudScore.textContent = `SCORE: ${String(score).padStart(4, "0")}`;
    puzStatus.className = "puz-status-bar solved";
    puzStatus.textContent = `MATCH! (+${timeBonus} SPEED BONUS) UNLOCKING GATE...`;
    sfx.unlock();

    setTimeout(() => {
      puzzleModal.classList.add("hidden");
      activeGate.unlocked = true;
      gameMode = "PLAYING";
      spawnElectricSparks(activeGate.x, 310);

      unlockLessonSummary.textContent = `${lesson.concept} Unlocked! Press [D] to run through the open pathway!`;
      unlockToast.classList.remove("hidden");
      bottomPrompt.textContent = "GATE UNLOCKED! PRESS [D] TO RUN RIGHT TO NEXT GATE >>";

      setTimeout(() => {
        unlockToast.classList.add("hidden");
      }, 3600);
    }, 700);
  } else {
    puzStatus.className = "puz-status-bar";
    puzStatus.textContent = `LINKED ${stats.total} DOTS... KEEP MIXING`;
  }
}

const GRID_SIZE = 5;
const CELL_SIZE = 62;
const GRID_OFFSET = 15;

function drawGrid() {
  if ((gameMode !== "PUZZLE" && gameMode !== "ALARM_FAIL") || !activeGate) return;
  gCtx.clearRect(0, 0, gridCanvas.width, gridCanvas.height);
  const grid = activeGate.lesson.grid;

  gCtx.strokeStyle = "#16164a";
  gCtx.lineWidth = 2;
  for (let i = 0; i <= GRID_SIZE; i++) {
    const pos = GRID_OFFSET + i * CELL_SIZE;
    gCtx.beginPath();
    gCtx.moveTo(pos, GRID_OFFSET);
    gCtx.lineTo(pos, GRID_OFFSET + GRID_SIZE * CELL_SIZE);
    gCtx.stroke();

    gCtx.beginPath();
    gCtx.moveTo(GRID_OFFSET, pos);
    gCtx.lineTo(GRID_OFFSET + GRID_SIZE * CELL_SIZE, pos);
    gCtx.stroke();
  }

  if (hintOverlayPath.length > 1) {
    gCtx.save();
    gCtx.strokeStyle = "rgba(0, 240, 255, 0.45)";
    gCtx.setLineDash([6, 6]);
    gCtx.lineWidth = 6;
    gCtx.beginPath();
    hintOverlayPath.forEach((pt, idx) => {
      const cx = GRID_OFFSET + pt.c * CELL_SIZE + CELL_SIZE / 2;
      const cy = GRID_OFFSET + pt.r * CELL_SIZE + CELL_SIZE / 2;
      if (idx === 0) gCtx.moveTo(cx, cy);
      else gCtx.lineTo(cx, cy);
    });
    gCtx.stroke();
    gCtx.restore();
  }

  if (path.length > 0) {
    const stats = computeMixStats(path, grid);
    const mix = computeMixedVisual(stats);

    gCtx.save();
    gCtx.strokeStyle = mix.hex;
    gCtx.shadowColor = mix.hex;
    gCtx.shadowBlur = 12;
    gCtx.lineWidth = 10;
    gCtx.lineCap = "round";
    gCtx.lineJoin = "round";

    gCtx.beginPath();
    path.forEach((pt, idx) => {
      const cx = GRID_OFFSET + pt.c * CELL_SIZE + CELL_SIZE / 2;
      const cy = GRID_OFFSET + pt.r * CELL_SIZE + CELL_SIZE / 2;
      if (idx === 0) gCtx.moveTo(cx, cy);
      else gCtx.lineTo(cx, cy);
    });
    gCtx.stroke();
    gCtx.restore();
  }

  for (let r = 0; r < GRID_SIZE; r++) {
    for (let c = 0; c < GRID_SIZE; c++) {
      const cell = grid[r][c];
      const cx = GRID_OFFSET + c * CELL_SIZE + CELL_SIZE / 2;
      const cy = GRID_OFFSET + r * CELL_SIZE + CELL_SIZE / 2;
      const isSelected = path.some((p) => p.r === r && p.c === c);

      if (cell === "#") {
        gCtx.fillStyle = "#1919a6";
        gCtx.fillRect(cx - 19, cy - 19, 38, 38);
        gCtx.strokeStyle = "#4d4dff";
        gCtx.lineWidth = 2;
        gCtx.strokeRect(cx - 19, cy - 19, 38, 38);
        continue;
      }

      let color = "#ffffff";
      let radius = 8;
      let label = "";

      if (cell === "R") {
        color = "#ff2a2a";
        radius = 16;
        label = "R";
      } else if (cell === "Y") {
        color = "#ffe600";
        radius = 16;
        label = "Y";
      } else if (cell === "B") {
        color = "#2979ff";
        radius = 16;
        label = "B";
      }

      if (isSelected) {
        gCtx.beginPath();
        gCtx.arc(cx, cy, radius + 6, 0, Math.PI * 2);
        gCtx.strokeStyle = "#00f0ff";
        gCtx.lineWidth = 2.5;
        gCtx.stroke();
      }

      gCtx.fillStyle = color;
      gCtx.beginPath();
      gCtx.arc(cx, cy, radius, 0, Math.PI * 2);
      gCtx.fill();

      if (label) {
        gCtx.fillStyle = cell === "Y" ? "#000" : "#fff";
        gCtx.font = "bold 13px Courier New";
        gCtx.textAlign = "center";
        gCtx.textBaseline = "middle";
        gCtx.fillText(label, cx, cy + 1);
      }
    }
  }
}

function getCellFromMouse(evt) {
  const rect = gridCanvas.getBoundingClientRect();
  const scaleX = gridCanvas.width / rect.width;
  const scaleY = gridCanvas.height / rect.height;
  const mx = (evt.clientX - rect.left) * scaleX;
  const my = (evt.clientY - rect.top) * scaleY;

  const c = Math.floor((mx - GRID_OFFSET) / CELL_SIZE);
  const r = Math.floor((my - GRID_OFFSET) / CELL_SIZE);
  if (r < 0 || r >= GRID_SIZE || c < 0 || c >= GRID_SIZE) return null;

  const cx = GRID_OFFSET + c * CELL_SIZE + CELL_SIZE / 2;
  const cy = GRID_OFFSET + r * CELL_SIZE + CELL_SIZE / 2;
  if (Math.hypot(mx - cx, my - cy) > 28) return null;
  return { r, c };
}

function tryAddNode(cellPos) {
  if (!cellPos || puzzleSolved || timeoutTriggered || gameMode !== "PUZZLE" || !activeGate) return;
  const grid = activeGate.lesson.grid;
  if (grid[cellPos.r][cellPos.c] === "#") return;

  if (path.length >= 2) {
    const prev = path[path.length - 2];
    if (prev.r === cellPos.r && prev.c === cellPos.c) {
      path.pop();
      sfx.undo();
      updateMixUI();
      return;
    }
  }

  if (path.some((p) => p.r === cellPos.r && p.c === cellPos.c)) return;

  if (path.length > 0) {
    const last = path[path.length - 1];
    if (Math.abs(last.r - cellPos.r) + Math.abs(last.c - cellPos.c) !== 1) return;
  }

  path.push(cellPos);
  sfx.blip(path.length);
  updateMixUI();
}

gridCanvas.addEventListener("mousedown", (e) => {
  if (puzzleSolved || timeoutTriggered || gameMode !== "PUZZLE") return;
  const cell = getCellFromMouse(e);
  if (!cell) return;

  if (path.length > 0) {
    const last = path[path.length - 1];
    if (Math.abs(last.r - cell.r) + Math.abs(last.c - cell.c) === 1) {
      isDragging = true;
      tryAddNode(cell);
      return;
    }
  }

  path = [];
  isDragging = true;
  tryAddNode(cell);
});

gridCanvas.addEventListener("mousemove", (e) => {
  if (!isDragging || puzzleSolved || timeoutTriggered || gameMode !== "PUZZLE") return;
  tryAddNode(getCellFromMouse(e));
});

window.addEventListener("mouseup", () => {
  isDragging = false;
});

document.getElementById("btn-clear").addEventListener("click", () => {
  if (puzzleSolved || timeoutTriggered || gameMode !== "PUZZLE") return;
  path = [];
  sfx.undo();
  updateMixUI();
});

document.getElementById("btn-undo").addEventListener("click", () => {
  if (puzzleSolved || timeoutTriggered || gameMode !== "PUZZLE" || path.length === 0) return;
  path.pop();
  sfx.undo();
  updateMixUI();
});

document.getElementById("btn-hint").addEventListener("click", () => {
  if (puzzleSolved || timeoutTriggered || gameMode !== "PUZZLE" || !activeGate) return;
  if (activeGate.lesson.verifiedPath) {
    hintOverlayPath = activeGate.lesson.verifiedPath;
    sfx.blip(6);
  }
});

function drawPixelPrisoner(screenX, y, frame, facing, isShocked, isFallen) {
  const p = 6;
  const step = Math.floor(frame / 6) % 2;

  tCtx.save();

  if (isFallen) {
    const groundY = y + 6;
    for (let col = 0; col < 7; col++) {
      tCtx.fillStyle = col % 2 === 0 ? "#ffffff" : "#1e293b";
      tCtx.fillRect(screenX - 46 + col * p, groundY - 4 * p, p, 4 * p);
    }
    const headX = screenX - 4;
    const headY = groundY - 5 * p;
    tCtx.fillStyle = "#ffcc99";
    tCtx.fillRect(headX, headY, 6 * p, 5 * p);

    tCtx.strokeStyle = "#dc2626";
    tCtx.lineWidth = 3;
    tCtx.beginPath();
    tCtx.moveTo(headX + 6, headY + 8);
    tCtx.lineTo(headX + 14, headY + 16);
    tCtx.moveTo(headX + 14, headY + 8);
    tCtx.lineTo(headX + 6, headY + 16);
    tCtx.moveTo(headX + 20, headY + 8);
    tCtx.lineTo(headX + 28, headY + 16);
    tCtx.moveTo(headX + 28, headY + 8);
    tCtx.lineTo(headX + 20, headY + 16);
    tCtx.stroke();

    tCtx.fillStyle = "#ffde00";
    tCtx.font = "bold 16px Courier New";
    tCtx.textAlign = "center";
    tCtx.fillText("XX", headX + 18, headY - 10);

    tCtx.restore();
    return;
  }

  let drawX = screenX;
  let drawY = y;
  if (isShocked) {
    drawX += (Math.random() - 0.5) * 16;
    drawY += (Math.random() - 0.5) * 8;

    tCtx.strokeStyle = animFrame % 4 < 2 ? "#00f0ff" : "#ffde00";
    tCtx.lineWidth = 3;
    tCtx.beginPath();
    tCtx.arc(drawX, drawY - 34, 46, 0, Math.PI * 2);
    tCtx.stroke();
  }

  const flashInvert = isShocked && animFrame % 4 < 2;

  tCtx.fillStyle = flashInvert ? "#00f0ff" : "#ffcc99";
  tCtx.fillRect(drawX - 3 * p, drawY - 10 * p, 6 * p, 4 * p);

  tCtx.fillStyle = flashInvert ? "#ffde00" : "#f8fafc";
  tCtx.fillRect(drawX - 3 * p, drawY - 12 * p, 6 * p, 2 * p);
  tCtx.fillStyle = "#0f172a";
  tCtx.fillRect(drawX - 3 * p, drawY - 11 * p, 6 * p, p);

  tCtx.fillStyle = "#000";
  const eyeX = facing === 1 ? drawX + p : drawX - 2 * p;
  tCtx.fillRect(eyeX, drawY - 9 * p, p, 2 * p);

  for (let row = 0; row < 6; row++) {
    if (flashInvert) {
      tCtx.fillStyle = row % 2 === 0 ? "#00f0ff" : "#050510";
    } else {
      tCtx.fillStyle = row % 2 === 0 ? "#ffffff" : "#1e293b";
    }
    tCtx.fillRect(drawX - 4 * p, drawY - (6 - row) * p, 8 * p, p);
  }

  tCtx.fillStyle = flashInvert ? "#ffde00" : "#ffffff";
  if (step === 0) {
    tCtx.fillRect(drawX - 3 * p, drawY, 2 * p, 3 * p);
    tCtx.fillRect(drawX + p, drawY, 2 * p, 2 * p);
  } else {
    tCtx.fillRect(drawX - 3 * p, drawY, 2 * p, 2 * p);
    tCtx.fillRect(drawX + p, drawY, 2 * p, 3 * p);
  }

  if (isShocked) {
    tCtx.fillStyle = "#ffde00";
    tCtx.font = "bold 16px Courier New";
    tCtx.textAlign = "center";
    tCtx.fillText("⚡ ZAP! ⚡", drawX, drawY - 82);
  }

  tCtx.restore();
}

function drawPixelGuard(screenX, y, frame, guard, targetPrisonerScreenX) {
  const p = 6;
  const isBlue = guard.uniform === "BLUE";
  const primaryColor = isBlue ? "#2563eb" : "#eab308";
  const darkTrim = isBlue ? "#1e3a8a" : "#854d0e";
  const badgeColor = isBlue ? "#fde047" : "#38bdf8";
  const step = guard.firing ? 0 : Math.floor(frame / 6) % 2;

  tCtx.save();

  tCtx.fillStyle = "#ffcc99";
  tCtx.fillRect(screenX - 3 * p, y - 10 * p, 6 * p, 4 * p);

  tCtx.fillStyle = primaryColor;
  tCtx.fillRect(screenX - 4 * p, y - 12 * p, 8 * p, 2 * p);
  tCtx.fillStyle = "#0f172a";
  const visorX = guard.facing === 1 ? screenX : screenX - 4 * p;
  tCtx.fillRect(visorX, y - 10.5 * p, 4 * p, p);
  tCtx.fillStyle = badgeColor;
  tCtx.fillRect(screenX - p, y - 11.5 * p, 2 * p, p);

  tCtx.fillStyle = "#000";
  const eyeX = guard.facing === 1 ? screenX + p : screenX - 2 * p;
  tCtx.fillRect(eyeX, y - 9 * p, p, 2 * p);

  tCtx.fillStyle = primaryColor;
  tCtx.fillRect(screenX - 4 * p, y - 6 * p, 8 * p, 6 * p);
  tCtx.fillStyle = darkTrim;
  tCtx.fillRect(screenX - 4 * p, y - 2 * p, 8 * p, p);
  tCtx.fillStyle = badgeColor;
  tCtx.fillRect(screenX + (guard.facing === 1 ? p : -2 * p), y - 5 * p, p, p);

  tCtx.fillStyle = darkTrim;
  if (step === 0) {
    tCtx.fillRect(screenX - 3 * p, y, 2 * p, 3 * p);
    tCtx.fillRect(screenX + p, y, 2 * p, 2 * p);
  } else {
    tCtx.fillRect(screenX - 3 * p, y, 2 * p, 2 * p);
    tCtx.fillRect(screenX + p, y, 2 * p, 3 * p);
  }

  const gunX = guard.facing === 1 ? screenX + 4 * p : screenX - 7 * p;
  const gunY = y - 5 * p;
  tCtx.fillStyle = "#111827";
  tCtx.fillRect(gunX, gunY, 3 * p, 2 * p);
  tCtx.fillStyle = "#ffde00";
  tCtx.fillRect(guard.facing === 1 ? gunX + 2 * p : gunX, gunY, p, p);

  if (guard.firing) {
    const muzzleX = guard.facing === 1 ? gunX + 3 * p : gunX;
    const muzzleY = gunY + 4;
    const hitY = y - 30;

    tCtx.strokeStyle = animFrame % 2 === 0 ? "#00f0ff" : "#ffde00";
    tCtx.shadowColor = "#00f0ff";
    tCtx.shadowBlur = 14;
    tCtx.lineWidth = 4;

    tCtx.beginPath();
    tCtx.moveTo(muzzleX, muzzleY);
    const segments = 5;
    for (let s = 1; s < segments; s++) {
      const t = s / segments;
      const lx = muzzleX + (targetPrisonerScreenX - muzzleX) * t;
      const ly = muzzleY + (hitY - muzzleY) * t + (Math.random() - 0.5) * 18;
      tCtx.lineTo(lx, ly);
    }
    tCtx.lineTo(targetPrisonerScreenX, hitY);
    tCtx.stroke();
  }

  tCtx.restore();
}

function drawLaserGate(screenX, gate) {
  if (gate.unlocked && gate.unlockAnim < 1) {
    gate.unlockAnim = Math.min(1, gate.unlockAnim + 0.04);
  }

  tCtx.fillStyle = "#334155";
  tCtx.fillRect(screenX - 18, 70, 36, 22);
  tCtx.fillRect(screenX - 18, 418, 36, 22);

  tCtx.strokeStyle = "#94a3b8";
  tCtx.lineWidth = 2;
  tCtx.strokeRect(screenX - 18, 70, 36, 22);
  tCtx.strokeRect(screenX - 18, 418, 36, 22);

  tCtx.fillStyle = gate.unlocked ? "#4ade80" : "#ffde00";
  tCtx.font = "bold 14px Courier New";
  tCtx.textAlign = "center";
  tCtx.fillText(`GATE ${String(gate.index).padStart(2, "0")}`, screenX, 56);

  if (gate.unlockAnim < 1) {
    const halfGap = gate.unlockAnim * 163;
    const topEnd = 255 - halfGap;
    const botStart = 255 + halfGap;

    tCtx.save();
    tCtx.strokeStyle = gate.lesson.targetColor;
    tCtx.shadowColor = gate.lesson.targetColor;
    tCtx.shadowBlur = 18;
    tCtx.lineWidth = 8;

    const jitter = Math.sin(animFrame * 0.3 + gate.index) * 2;
    tCtx.beginPath();
    tCtx.moveTo(screenX - 4, 92);
    tCtx.lineTo(screenX - 4, topEnd);
    tCtx.moveTo(screenX + 4 + jitter, 92);
    tCtx.lineTo(screenX + 4 + jitter, topEnd);

    tCtx.moveTo(screenX - 4, botStart);
    tCtx.lineTo(screenX - 4, 418);
    tCtx.moveTo(screenX + 4 + jitter, botStart);
    tCtx.lineTo(screenX + 4 + jitter, 418);
    tCtx.stroke();
    tCtx.restore();
  } else {
    tCtx.fillStyle = "rgba(74, 222, 128, 0.25)";
    tCtx.fillRect(screenX - 24, 412, 48, 6);
  }
}

function updateAndDrawTunnel(now) {
  animFrame++;
  tCtx.clearRect(0, 0, tunnelCanvas.width, tunnelCanvas.height);

  if (gameMode === "PUZZLE" && !puzzleSolved && !timeoutTriggered) {
    const elapsedSec = (now - puzzleStartTimestamp) / 1000;
    puzzleTimeLeft = Math.max(0, PUZZLE_TIME_LIMIT - elapsedSec);
    timerBox.textContent = `⏱ ${puzzleTimeLeft.toFixed(1)}s`;

    if (puzzleTimeLeft <= 6.0) {
      timerBox.classList.add("urgent");
    }
    if (puzzleTimeLeft <= 0) {
      triggerTimeoutAlarmAndGuards();
    }
  }

  if (gameMode === "TITLE" || gameMode === "HOWTO") {
    drawCorridorWalls(0);

    tCtx.fillStyle = "#475569";
    for (let bx = 70; bx <= 150; bx += 20) {
      tCtx.fillRect(bx, 70, 6, 350);
    }

    const demoGate = {
      index: 1,
      unlocked: false,
      unlockAnim: 0,
      lesson: LESSON_TEMPLATES[0]
    };
    drawLaserGate(attractGateX, demoGate);

    if (shockTimer > 0) {
      shockTimer--;
      if (shockTimer === 0) attractDir = -1;
    } else {
      if (Math.random() < 0.025 && prisonerX < attractGateX - 120) {
        attractDir *= -1;
      }
      prisonerX += attractDir * 3.8;
      prisonerFacing = attractDir;

      if (prisonerX <= attractLeftWallX) {
        prisonerX = attractLeftWallX;
        attractDir = 1;
      }
      if (prisonerX >= attractGateX - 34) {
        prisonerX = attractGateX - 34;
        shockTimer = 28;
        spawnElectricSparks(attractGateX - 14, 340);
      }
    }

    drawPixelPrisoner(Math.round(prisonerX), 400, animFrame, prisonerFacing, shockTimer > 0, false);
    drawSparks(0);
    return;
  }

  ensureGatesUpTo(prisonerX + 1200);

  if (shockTimer > 0) shockTimer--;
  if (shockCooldown > 0) shockCooldown--;

  if (gameMode === "AUTO_INTRO") {
    prisonerFacing = 1;
    prisonerX += 5.2;
    const firstGate = gates[0];
    if (prisonerX >= firstGate.x - 36) {
      prisonerX = firstGate.x - 36;
      triggerGateShockAndPuzzle(firstGate);
    }
  } else if (gameMode === "PLAYING") {
    const speed = 5.0;
    if (keys.a) {
      prisonerX -= speed;
      prisonerFacing = -1;
      if (prisonerX < 90) prisonerX = 90;
    }
    if (keys.d) {
      prisonerX += speed;
      prisonerFacing = 1;
    }

    for (const gate of gates) {
      if (!gate.unlocked && Math.abs(prisonerX - (gate.x - 34)) < 14) {
        prisonerX = gate.x - 36;
        if (shockCooldown === 0) {
          triggerGateShockAndPuzzle(gate);
        }
        break;
      }
    }

    const nextLocked = gates.find((g) => !g.unlocked);
    if (nextLocked) {
      hudGateBadge.textContent = `GATE ${String(nextLocked.index).padStart(2, "0")}`;
      hudConceptLabel.textContent = nextLocked.lesson.concept;
    }
  } else if (gameMode === "GUARD_ARREST") {
    arrestTimer++;
    let allInPosition = true;

    for (const g of guards) {
      if (Math.abs(g.x - g.targetX) > 5) {
        g.x += (g.targetX > g.x ? 1 : -1) * 5.8;
        allInPosition = false;
      } else {
        g.x = g.targetX;
      }
    }

    if (allInPosition) {
      if (!guards[0].firing) {
        guards[0].firing = true;
        guards[1].firing = true;
        sfx.taserBlast();
        shockTimer = 50;
        spawnElectricSparks(prisonerX, 365, 38);
      }

      if (arrestTimer > 80 && !prisonerFallen) {
        prisonerFallen = true;
        guards[0].firing = false;
        guards[1].firing = false;
      }

      if (arrestTimer > 125) {
        gameMode = "BUSTED";
        bustedModal.classList.remove("hidden");
        bottomPrompt.textContent = "BUSTED! CHOOSE RESTART GAME, RESTART STAGE, OR EXIT TO HOME SCREEN";
      }
    }
  }

  const cameraX = Math.max(0, prisonerX - 320);
  drawCorridorWalls(cameraX);

  const cellScreenX = 40 - cameraX;
  if (cellScreenX > -120) {
    tCtx.fillStyle = "#475569";
    for (let bx = 0; bx <= 40; bx += 16) {
      tCtx.fillRect(cellScreenX + bx, 70, 6, 350);
    }
  }

  const firstLockedX = (gates.find((g) => !g.unlocked) || { x: prisonerX + 1000 }).x;
  const startPellet = Math.floor(cameraX / 45) * 45;
  for (let wx = startPellet; wx < cameraX + tunnelCanvas.width; wx += 45) {
    if (wx > prisonerX + 26 && wx < firstLockedX - 24) {
      tCtx.fillStyle = "#ffb897";
      tCtx.fillRect(wx - cameraX, 270, 6, 6);
    }
  }

  for (const gate of gates) {
    const sx = gate.x - cameraX;
    if (sx > -80 && sx < tunnelCanvas.width + 80) {
      drawLaserGate(sx, gate);
    }
  }

  const prisonerScreenX = Math.round(prisonerX - cameraX);
  const isWalking =
    gameMode === "AUTO_INTRO" || (gameMode === "PLAYING" && (keys.a || keys.d));

  drawPixelPrisoner(
    prisonerScreenX,
    400,
    isWalking ? animFrame : 0,
    prisonerFacing,
    shockTimer > 0 && !prisonerFallen,
    prisonerFallen
  );

  for (const g of guards) {
    drawPixelGuard(Math.round(g.x - cameraX), 400, animFrame, g, prisonerScreenX);
  }

  drawSparks(cameraX);
}

function drawCorridorWalls(cameraX) {
  tCtx.fillStyle = "#080824";
  tCtx.fillRect(0, 0, tunnelCanvas.width, 70);
  tCtx.fillRect(0, 420, tunnelCanvas.width, 100);

  tCtx.strokeStyle = "#2121ff";
  tCtx.lineWidth = 4;
  tCtx.strokeRect(2, 6, tunnelCanvas.width - 4, 60);
  tCtx.strokeRect(2, 424, tunnelCanvas.width - 4, 90);

  tCtx.strokeStyle = "#141452";
  tCtx.lineWidth = 2;
  const offset = -(cameraX % 80);
  for (let x = offset; x < tunnelCanvas.width; x += 80) {
    tCtx.beginPath();
    tCtx.moveTo(x, 6);
    tCtx.lineTo(x, 66);
    tCtx.moveTo(x + 40, 424);
    tCtx.lineTo(x + 40, 514);
    tCtx.stroke();
  }
}

function drawSparks(cameraX) {
  for (let i = sparks.length - 1; i >= 0; i--) {
    const sp = sparks[i];
    sp.x += sp.vx;
    sp.y += sp.vy;
    sp.vy += 0.25;
    sp.life--;

    tCtx.fillStyle = sp.color;
    tCtx.fillRect(sp.x - cameraX, sp.y, 5, 5);

    if (sp.life <= 0) sparks.splice(i, 1);
  }
}

function mainLoop(now) {
  updateAndDrawTunnel(now);
  drawGrid();
  requestAnimationFrame(mainLoop);
}

requestAnimationFrame(mainLoop);