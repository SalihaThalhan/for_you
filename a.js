// ==========================================
// 1. MATRIX BINARY RAIN CANVAS ANIMATION
// ==========================================
const canvas = document.getElementById("matrix-canvas");
const ctx = canvas.getContext("2d");

function resizeCanvas() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}
resizeCanvas();
window.addEventListener("resize", resizeCanvas);

const chars = "01❤️CS<>/{}[]";
const fontSize = 14;
let columns = Math.floor(canvas.width / fontSize);
let drops = Array(columns).fill(1);

function drawMatrix() {
  ctx.fillStyle = "rgba(6, 9, 19, 0.08)";
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  ctx.fillStyle = "#38bdf8";
  ctx.font = `${fontSize}px monospace`;

  for (let i = 0; i < drops.length; i++) {
    const text = chars[Math.floor(Math.random() * chars.length)];
    ctx.fillText(text, i * fontSize, drops[i] * fontSize);

    if (drops[i] * fontSize > canvas.height && Math.random() > 0.975) {
      drops[i] = 0;
    }
    drops[i]++;
  }
}
setInterval(drawMatrix, 45);

// ==========================================
// 2. WEB AUDIO SYNTHESIZER (NO MP3 NEEDED)
// ==========================================
const audioCtx = new (window.AudioContext || window.webkitAudioContext)();

function playBeep(freq = 520, duration = 0.08, type = "sine") {
  if (audioCtx.state === "suspended") audioCtx.resume();
  const osc = audioCtx.createOscillator();
  const gain = audioCtx.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, audioCtx.currentTime);
  gain.gain.setValueAtTime(0.08, audioCtx.currentTime);
  gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + duration);

  osc.connect(gain);
  gain.connect(audioCtx.destination);
  osc.start();
  osc.stop(audioCtx.currentTime + duration);
}

function playSuccessChord() {
  [523.25, 659.25, 783.99, 1046.5].forEach((freq, idx) => {
    setTimeout(() => playBeep(freq, 0.3, "triangle"), idx * 110);
  });
}

// ==========================================
// 3. DYNAMIC TERMINAL DIAGNOSTIC SEQUENCE
// ==========================================
const startScreen = document.getElementById("start-screen");
const scanScreen = document.getElementById("scan-screen");
const surpriseScreen = document.getElementById("surprise-screen");
const terminalOutput = document.getElementById("terminal-output");
const progressFill = document.getElementById("progress-fill");
const scanPercent = document.getElementById("scan-percent");
const scanStatus = document.getElementById("scan-status");

// Detect real device info for an extra CS flex!
const platform = navigator.platform || "Mobile Device";

const diagnosticSteps = [
  { text: `> Handshake established with [${platform}]...`, status: "Connecting..." },
  { text: "> Bypassing standard firewall protocols...", status: "Decrypting..." },
  { text: "> Scanning subject biometrics & charm levels...", status: "Analyzing..." },
  { text: "> ALERT: Off-the-charts handsomeness detected!", status: "Warning..." },
  { text: "> Running future happiness simulation...", status: "Computing..." },
  { text: "> Verification complete: Best Husband Confirmed.", status: "Finalizing..." }
];

document.getElementById("start-btn").addEventListener("click", () => {
  playBeep(600, 0.1);
  startScreen.classList.remove("active");
  scanScreen.classList.add("active");
  runDiagnostics(0);
});

function runDiagnostics(stepIndex) {
  if (stepIndex < diagnosticSteps.length) {
    const step = diagnosticSteps[stepIndex];
    const line = document.createElement("div");
    line.textContent = step.text;
    terminalOutput.appendChild(line);

    playBeep(400 + stepIndex * 60, 0.06, "square");

    const percent = Math.round(((stepIndex + 1) / diagnosticSteps.length) * 100);
    progressFill.style.width = `${percent}%`;
    scanPercent.textContent = `${percent}%`;
    scanStatus.textContent = step.status;

    setTimeout(() => runDiagnostics(stepIndex + 1), 950);
  } else {
    setTimeout(() => {
      playSuccessChord();
      scanScreen.classList.remove("active");
      surpriseScreen.classList.add("active");
    }, 800);
  }
}

// ==========================================
// 4. INTERACTIVE REWARD ROULETTE
// ==========================================
const rewards = [
  "☕ Coffee or Tea Date (My Treat!)",
  "🍕 Your Choice of Dinner Tonight",
  "🎬 Movie Night + Your Pick of Film",
  "💆‍♂️ 15-Minute Shoulder & Head Massage",
  "🍨 Late-Night Dessert Run Together",
  "👑 'Yes' Day: Whatever You Want to Do!"
];

const rewardDisplay = document.getElementById("reward-display");
const spinBtn = document.getElementById("spin-btn");

spinBtn.addEventListener("click", () => {
  spinBtn.disabled = true;
  let spins = 0;
  const maxSpins = 18;

  const interval = setInterval(() => {
    const randomReward = rewards[Math.floor(Math.random() * rewards.length)];
    rewardDisplay.textContent = randomReward;
    playBeep(500 + spins * 15, 0.04);
    spins++;

    if (spins >= maxSpins) {
      clearInterval(interval);
      playSuccessChord();
      rewardDisplay.style.borderColor = "#22c55e";
      rewardDisplay.style.background = "rgba(34, 197, 94, 0.15)";
      spinBtn.textContent = "Screenshot This to Claim! 📸";
    }
  }, 80);
});
