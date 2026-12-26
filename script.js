// Easy-to-customize details for your girlfriend
const GIFT_CONFIG = {
  recipientName: 'Jess',
  senderSignature: 'Yours always',
  letterParagraphs: [
    'Merry Christmas, my love. Out of every gift I could ever wrap up or put under a tree, getting to spend another season with you is still my favorite thing in the world.',
    'Thank you for every laugh we have shared, every cozy moment, every silly conversation, and the way you somehow make ordinary days feel warm and bright just by being you.',
    'So today I wanted to give you a whole bunch of hugs, way too many kisses, and little promises you can redeem whenever you want. No expiration date, no catch — just me loving you.',
    'Here is to twinkling lights, warm cocoa, cold hands held tight, and making even sweeter memories together.'
  ]
};

const STORAGE_KEY = 'christmas-gift-for-jess-v2';

const LOVE_NOTES = [
  'If I could give you one thing in life, I would give you the ability to see yourself through my eyes.',
  'Reminder: you are the cutest thing under any Christmas tree.',
  'Sending you a giant invisible squeeze right now. Feel it?',
  'You are my favorite notification, my favorite hug, and my favorite person.',
  'No amount of fairy lights could ever outshine your smile.',
  'I am saving a forehead kiss with your name on it.',
  'You deserve soft blankets, warm drinks, and all the gentle love in the world.',
  'Every winter feels a whole lot warmer with you by my side.'
];

const HUG_LINES = [
  'Wrapping my arms around you real tight...',
  'One giant, cozy bear hug delivered!',
  'Squeezing you until you giggle!',
  'Holding you close — not letting go yet.',
  'Warm hug straight from my heart to yours!'
];

const KISS_LINES = [
  'Muah! A sweet kiss right on your forehead.',
  'Stole a quick cheek kiss under the lights!',
  'One soft nose boop + one big kiss!',
  'Mistletoe kiss redeemed successfully.',
  'Sending a whole flurry of little kisses!'
];

const COUPONS = [
  {
    id: 'movie-pick',
    type: 'Cozy Night',
    code: 'No. 01',
    title: 'Your Choice Movie Night',
    desc: 'You pick the film, I handle the snacks, blankets, and cuddles without falling asleep first (I promise).'
  },
  {
    id: 'hot-cocoa',
    type: 'Sweet Treat',
    code: 'No. 02',
    title: 'Coffee or Hot Cocoa Date',
    desc: 'One cozy cafe run or homemade hot cocoa bar with whipped cream and extra marshmallows.'
  },
  {
    id: 'cuddle-pass',
    type: 'Unlimited Love',
    code: 'No. 03',
    title: 'Extra-Long Cuddle Session',
    desc: 'Redeemable on lazy mornings, rainy afternoons, or anytime you just want to be held close.'
  },
  {
    id: 'snack-run',
    type: 'VIP Service',
    code: 'No. 04',
    title: 'Late-Night Snack Run',
    desc: 'Craving something sweet or salty? Say the word and I will go grab it for you.'
  },
  {
    id: 'lights-walk',
    type: 'Winter Date',
    code: 'No. 05',
    title: 'Christmas Lights Stroll',
    desc: 'Holding hands, warm drinks, admiring the prettiest twinkling lights together.'
  },
  {
    id: 'always-right',
    type: 'Playful Pass',
    code: 'No. 06',
    title: 'One Free “You Were Right”',
    desc: 'Redeem once to instantly win a playful debate — comes with a bonus hug and a grin.'
  }
];

const defaultState = () => ({
  hugs: 0,
  kisses: 0,
  claimedCoupons: [],
  letterOpen: false
});

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return defaultState();
    const parsed = JSON.parse(raw);
    return {
      hugs: Number(parsed.hugs) || 0,
      kisses: Number(parsed.kisses) || 0,
      claimedCoupons: Array.isArray(parsed.claimedCoupons) ? parsed.claimedCoupons : [],
      letterOpen: Boolean(parsed.letterOpen)
    };
  } catch {
    return defaultState();
  }
}

let state = loadState();
let snowEnabled = !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
let soundEnabled = false;
let audioCtx = null;
let lastNoteIdx = -1;
let toastTimer = null;

// Scroll-driven camera state
let targetP = 0;
let smoothP = 0;
let autoBlooming = false;
let autoBloomDir = 1;
let lastChimeStage = 0;

function saveState() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Ignore storage errors
  }
}

// Math helpers
const clamp = (v, min = 0, max = 1) => Math.max(min, Math.min(max, v));
const range = (p, a, b) => clamp((p - a) / (b - a), 0, 1);
const easeOutCubic = (t) => 1 - Math.pow(1 - t, 3);
const easeInOutCubic = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

// Music-box chimes via Web Audio API
function playChime(type = 'sparkle') {
  if (!soundEnabled) return;
  const AudioContextClass = window.AudioContext || window.webkitAudioContext;
  if (!AudioContextClass) return;
  if (!audioCtx) audioCtx = new AudioContextClass();
  if (audioCtx.state === 'suspended') audioCtx.resume();

  const patterns = {
    sparkle: [523.25, 659.25, 783.99, 1046.5],
    hug: [392.0, 493.88, 587.33],
    kiss: [659.25, 783.99, 987.77],
    bloom: [523.25, 659.25, 783.99],
    letter: [440, 554.37, 659.25, 880]
  };
  const notes = patterns[type] || patterns.sparkle;
  const now = audioCtx.currentTime;

  notes.forEach((freq, i) => {
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, now + i * 0.085);
    gain.gain.setValueAtTime(0.0001, now + i * 0.085);
    gain.gain.exponentialRampToValueAtTime(0.08, now + i * 0.085 + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + i * 0.085 + 0.55);
    osc.connect(gain);
    gain.connect(audioCtx.destination);
    osc.start(now + i * 0.085);
    osc.stop(now + i * 0.085 + 0.6);
  });
}

function showToast(msg) {
  const toast = document.getElementById('toast');
  toast.textContent = msg;
  toast.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('show'), 2500);
}

function updateCounters(bumpId) {
  document.getElementById('hugCount').textContent = state.hugs;
  document.getElementById('kissCount').textContent = state.kisses;
  if (bumpId) {
    const el = document.getElementById(bumpId);
    if (el) {
      el.classList.remove('bump');
      void el.offsetWidth;
      el.classList.add('bump');
    }
  }
}

function grantHug(x, y) {
  state.hugs += 1;
  saveState();
  updateCounters('hugPill');
  const line = HUG_LINES[Math.floor(Math.random() * HUG_LINES.length)];
  triggerOrb(line, `Total hugs collected: ${state.hugs}`);
  spawnBurst(x, y, 'hearts', 26);
  playChime('hug');
  showToast(line);
}

function grantKiss(x, y) {
  state.kisses += 1;
  saveState();
  updateCounters('kissPill');
  const line = KISS_LINES[Math.floor(Math.random() * KISS_LINES.length)];
  triggerOrb(line, `Total kisses collected: ${state.kisses}`);
  spawnBurst(x, y, 'kisses', 26);
  playChime('kiss');
  showToast(line);
}

// =========================================================
// 3D ROSE-BOX UNFOLDING & FORWARD CAMERA DIVE ENGINE
// =========================================================
const diveTrack = document.getElementById('diveTrack');
const depthGlow = document.getElementById('depthGlow');
const stageCaption = document.getElementById('stageCaption');
const boxCrown = document.getElementById('boxCrown');
const diveProgressFill = document.getElementById('diveProgressFill');
const diveHint = document.getElementById('diveHint');
const chapterRail = document.getElementById('chapterRail');
const chapterDots = Array.from(document.querySelectorAll('.chapter-dot'));

const layerEls = [0, 1, 2, 3, 4].map((i) => document.getElementById(`layer${i}`));
const flapHinges = [0, 1, 2, 3].map((i) => ({
  top: layerEls[i].querySelector('.hinge-top'),
  right: layerEls[i].querySelector('.hinge-right'),
  bottom: layerEls[i].querySelector('.hinge-bottom'),
  left: layerEls[i].querySelector('.hinge-left')
}));

const outerRosePivots = Array.from(document.querySelectorAll('.ring-outer .rose-petal-pivot'));
const innerRosePivots = Array.from(document.querySelectorAll('.ring-inner .rose-petal-pivot'));
const outerRosePetals = Array.from(document.querySelectorAll('.rp-outer'));
const innerRosePetals = Array.from(document.querySelectorAll('.rp-inner'));
const chamberContents = [1, 2, 3, 4].map((i) => document.getElementById(`chamber${i}`));

const STAGE_STOPS = [0, 0.26, 0.50, 0.74, 0.99];
const STAGE_HINTS = [
  'Scroll down to untie & unfold',
  'Layer 1 open — keep zooming in ↓',
  'Layer 2 blooming — deeper still ↓',
  'Almost to the heart of the rose ↓',
  'You reached the rose core — scroll for your letter'
];

function applyFlapAngles(hinges, openAmt, maxAngle = 148) {
  const eased = easeInOutCubic(openAmt);
  // Stagger subtly so flaps peel open sequentially like petals
  const aTop = easeOutCubic(clamp(eased * 1.15)) * maxAngle;
  const aRight = easeOutCubic(clamp((eased - 0.06) * 1.15)) * maxAngle;
  const aBottom = easeOutCubic(clamp((eased - 0.12) * 1.15)) * maxAngle;
  const aLeft = easeOutCubic(clamp((eased - 0.18) * 1.15)) * maxAngle;

  hinges.top.style.transform = `rotateX(${aTop}deg)`;
  hinges.right.style.transform = `rotateY(${aRight}deg)`;
  hinges.bottom.style.transform = `rotateX(${-aBottom}deg)`;
  hinges.left.style.transform = `rotateY(${-aLeft}deg)`;
}

function renderCamera(p) {
  // Brighten warm golden core glow as we zoom deeper
  depthGlow.style.setProperty('--dive', p.toFixed(3));
  diveProgressFill.style.width = `${(p * 100).toFixed(1)}%`;

  // Opening title gently fades back as the camera dives into Layer 0
  const captionFade = 1 - range(p, 0.05, 0.2);
  stageCaption.style.opacity = captionFade.toFixed(3);
  stageCaption.style.transform = `translateX(-50%) translateY(${(-range(p, 0.05, 0.22) * 28).toFixed(1)}px) scale(${(1 - range(p, 0.05, 0.22) * 0.08).toFixed(3)})`;

  // Ribbon bow rises toward camera & dissolves into the air
  const crownLift = range(p, 0.0, 0.12);
  boxCrown.style.opacity = (1 - crownLift).toFixed(3);
  boxCrown.style.transform = `scale(${(1 + crownLift * 0.45).toFixed(3)}) rotate(${(crownLift * 22).toFixed(1)}deg)`;

  // Subtle organic spiral rotation as camera dives deeper (rose bloom feel)
  const twist0 = p * 8;

  // LAYER 0: Outer Box (zooms past the camera from 0.12 -> 0.28)
  const open0 = range(p, 0.03, 0.18);
  const zoom0 = range(p, 0.12, 0.3);
  const s0 = 0.94 + open0 * 0.16 + Math.pow(zoom0, 1.8) * 2.15;
  const op0 = 1 - range(p, 0.22, 0.31);
  layerEls[0].style.transform = `scale(${s0.toFixed(3)}) rotate(${twist0.toFixed(2)}deg)`;
  layerEls[0].style.opacity = op0.toFixed(3);
  layerEls[0].style.pointerEvents = op0 > 0.05 && open0 < 0.7 ? 'auto' : 'none';
  applyFlapAngles(flapHinges[0], open0, 152);

  // LAYER 1: Hug Chamber
  const open1 = range(p, 0.19, 0.38);
  const pass1 = range(p, 0.34, 0.56);
  const s1 = 0.58 + range(p, 0.0, 0.28) * 0.48 + Math.pow(pass1, 1.8) * 2.25;
  const rot1 = -16 + range(p, 0.08, 0.48) * 16 + pass1 * 10;
  const op1 = range(p, 0.06, 0.18) * (1 - range(p, 0.47, 0.56));
  layerEls[1].style.transform = `scale(${s1.toFixed(3)}) rotate(${rot1.toFixed(2)}deg)`;
  layerEls[1].style.opacity = op1.toFixed(3);
  const active1 = p >= 0.16 && p <= 0.42;
  layerEls[1].style.pointerEvents = active1 ? 'auto' : 'none';
  chamberContents[0].style.opacity = clamp((open1 - 0.12) * 1.4).toFixed(3);
  applyFlapAngles(flapHinges[1], open1, 148);

  // LAYER 2: Kiss Chamber
  const open2 = range(p, 0.42, 0.62);
  const pass2 = range(p, 0.58, 0.8);
  const s2 = 0.52 + range(p, 0.24, 0.54) * 0.52 + Math.pow(pass2, 1.8) * 2.25;
  const rot2 = -22 + range(p, 0.28, 0.72) * 22 + pass2 * 10;
  const op2 = range(p, 0.26, 0.4) * (1 - range(p, 0.71, 0.8));
  layerEls[2].style.transform = `scale(${s2.toFixed(3)}) rotate(${rot2.toFixed(2)}deg)`;
  layerEls[2].style.opacity = op2.toFixed(3);
  const active2 = p >= 0.40 && p <= 0.66;
  layerEls[2].style.pointerEvents = active2 ? 'auto' : 'none';
  chamberContents[1].style.opacity = clamp((open2 - 0.12) * 1.4).toFixed(3);
  applyFlapAngles(flapHinges[2], open2, 148);

  // LAYER 3: Cozy Chamber
  const open3 = range(p, 0.65, 0.84);
  const pass3 = range(p, 0.79, 0.96);
  const s3 = 0.52 + range(p, 0.48, 0.76) * 0.52 + Math.pow(pass3, 1.8) * 2.25;
  const rot3 = -26 + range(p, 0.52, 0.88) * 26 + pass3 * 12;
  const op3 = range(p, 0.5, 0.64) * (1 - range(p, 0.88, 0.96));
  layerEls[3].style.transform = `scale(${s3.toFixed(3)}) rotate(${rot3.toFixed(2)}deg)`;
  layerEls[3].style.opacity = op3.toFixed(3);
  const active3 = p >= 0.62 && p <= 0.86;
  layerEls[3].style.pointerEvents = active3 ? 'auto' : 'none';
  chamberContents[2].style.opacity = clamp((open3 - 0.12) * 1.4).toFixed(3);
  applyFlapAngles(flapHinges[3], open3, 148);

  // LAYER 4: 8-Petal Blooming Crimson Rose Core
  const enter4 = range(p, 0.72, 0.95);
  const bloomOuter = easeOutCubic(range(p, 0.76, 0.95));
  const bloomInner = easeOutCubic(range(p, 0.81, 0.99));
  const s4 = 0.55 + enter4 * 0.50;
  const rot4 = -36 + enter4 * 36;
  const op4 = range(p, 0.72, 0.83);
  layerEls[4].style.transform = `scale(${s4.toFixed(3)}) rotate(${rot4.toFixed(2)}deg)`;
  layerEls[4].style.opacity = op4.toFixed(3);
  layerEls[4].style.pointerEvents = p >= 0.84 ? 'auto' : 'none';

  // Open the outer & inner rose petals radially upward & outward in 3D space like a blooming rose
  outerRosePetals.forEach((petal, idx) => {
    const stagger = easeOutCubic(clamp((bloomOuter - idx * 0.04) * 1.15));
    const tilt = -(10 + stagger * 62);
    const push = stagger * 84;
    petal.style.transform = `translateY(${-push}px) rotateX(${tilt}deg) scale(${(0.92 + stagger * 0.22).toFixed(3)})`;
    petal.style.opacity = (1 - stagger * 0.28).toFixed(3);
  });

  innerRosePetals.forEach((petal, idx) => {
    const stagger = easeOutCubic(clamp((bloomInner - idx * 0.05) * 1.2));
    const tilt = -(6 + stagger * 70);
    const push = stagger * 102;
    petal.style.transform = `translateY(${-push}px) rotateX(${tilt}deg) scale(${(0.88 + stagger * 0.26).toFixed(3)})`;
    petal.style.opacity = (1 - stagger * 0.45).toFixed(3);
  });

  // Reveal the glowing heart card inside the blooming rose
  const coreCardReveal = easeOutCubic(range(p, 0.84, 0.97));
  chamberContents[3].style.opacity = coreCardReveal.toFixed(3);
  chamberContents[3].style.transform = `scale(${(0.82 + coreCardReveal * 0.18).toFixed(3)})`;

  // Update active chapter dot & hint caption
  let stageIdx = 0;
  if (p >= 0.85) stageIdx = 4;
  else if (p >= 0.62) stageIdx = 3;
  else if (p >= 0.38) stageIdx = 2;
  else if (p >= 0.14) stageIdx = 1;

  if (stageIdx !== lastChimeStage) {
    if (stageIdx > lastChimeStage && soundEnabled) {
      playChime('bloom');
    }
    lastChimeStage = stageIdx;
  }

  chapterDots.forEach((dot, i) => dot.classList.toggle('active', i === stageIdx));
  diveHint.textContent = STAGE_HINTS[stageIdx];
  document.getElementById('nextLayerBtn').textContent =
    stageIdx === 4 ? 'Read Letter ↓' : 'Unfold Next →';
}

function updateScrollTarget() {
  const maxScroll = Math.max(1, diveTrack.offsetHeight - window.innerHeight);
  const scrolled = window.scrollY - diveTrack.offsetTop;
  targetP = clamp(scrolled / maxScroll, 0, 1);

  // Hide side rail cleanly once user scrolls past the rose dive into the letter/coupons
  const pastDive = scrolled > maxScroll + window.innerHeight * 0.35;
  chapterRail.classList.toggle('hidden-rail', pastDive);
}

function scrollToProgress(p) {
  const maxScroll = Math.max(1, diveTrack.offsetHeight - window.innerHeight);
  const y = diveTrack.offsetTop + clamp(p, 0, 1) * maxScroll;
  window.scrollTo({ top: y, behavior: 'smooth' });
}

function tickCamera() {
  if (autoBlooming) {
    const maxScroll = Math.max(1, diveTrack.offsetHeight - window.innerHeight);
    const nextY = window.scrollY + autoBloomDir * (maxScroll * 0.0028);
    window.scrollTo({ top: nextY, behavior: 'instant' });
    if (targetP >= 0.995) {
      autoBlooming = false;
      const btn = document.getElementById('autoBloomBtn');
      btn.setAttribute('aria-pressed', 'false');
      btn.textContent = 'Auto-Bloom';
      spawnBurst(window.innerWidth / 2, window.innerHeight / 2, 'mixed', 52);
      playChime('sparkle');
    }
  }

  // Smooth exponential damping for silky cinematic motion
  smoothP += (targetP - smoothP) * 0.14;
  if (Math.abs(targetP - smoothP) < 0.0005) smoothP = targetP;
  renderCamera(smoothP);

  requestAnimationFrame(tickCamera);
}

// =========================================================
// COUPONS, LOVE JAR & WAX-SEALED LETTER
// =========================================================
function renderCoupons() {
  const grid = document.getElementById('couponsGrid');
  grid.innerHTML = '';

  COUPONS.forEach((coupon) => {
    const claimed = state.claimedCoupons.includes(coupon.id);
    const el = document.createElement('button');
    el.type = 'button';
    el.className = `coupon${claimed ? ' claimed' : ''}`;
    el.innerHTML = `
      <div class="coupon-top">
        <span class="coupon-type">${coupon.type}</span>
        <span class="coupon-code">${coupon.code}</span>
      </div>
      <h3>${coupon.title}</h3>
      <p>${coupon.desc}</p>
      <span class="coupon-action">${claimed ? 'Saved in your pocket (tap to undo)' : 'Tap to claim this coupon'}</span>
      ${claimed ? '<span class="stamp">CLAIMED</span>' : ''}
    `;

    el.addEventListener('click', (ev) => {
      if (state.claimedCoupons.includes(coupon.id)) {
        state.claimedCoupons = state.claimedCoupons.filter((id) => id !== coupon.id);
        showToast('Coupon tucked back for later.');
      } else {
        state.claimedCoupons.push(coupon.id);
        spawnBurst(ev.clientX, ev.clientY, 'hearts', 22);
        playChime('sparkle');
        showToast(`Claimed "${coupon.title}"!`);
      }
      saveState();
      renderCoupons();
    });

    grid.appendChild(el);
  });
}

function triggerOrb(title, sub) {
  const orb = document.getElementById('cozyOrb');
  document.getElementById('orbMessage').textContent = title;
  document.getElementById('orbSub').textContent = sub;
  orb.classList.remove('pulse');
  void orb.offsetWidth;
  orb.classList.add('pulse');
}

function renderLetter() {
  document.getElementById('recipientName').textContent = GIFT_CONFIG.recipientName;
  document.getElementById('footerName').textContent = GIFT_CONFIG.recipientName;
  document.getElementById('coreTitle').textContent = `It’s Always You, ${GIFT_CONFIG.recipientName}`;
  document.getElementById('letterSalutation').textContent = `My dearest ${GIFT_CONFIG.recipientName},`;
  document.getElementById('senderSignature').textContent = GIFT_CONFIG.senderSignature;

  document.getElementById('letterBody').innerHTML = GIFT_CONFIG.letterParagraphs
    .map((p) => `<p>${p}</p>`)
    .join('');

  const env = document.getElementById('envelope');
  env.classList.toggle('open', state.letterOpen);
  env.setAttribute('aria-expanded', String(state.letterOpen));
  document.getElementById('envelopeHint').textContent = state.letterOpen
    ? 'Tap to fold it back up'
    : 'Tap the wax seal to open';
}

function toggleEnvelope(ev) {
  state.letterOpen = !state.letterOpen;
  saveState();
  renderLetter();
  if (state.letterOpen) {
    const rect = document.getElementById('envelope').getBoundingClientRect();
    spawnBurst(ev?.clientX || rect.left + rect.width / 2, ev?.clientY || rect.top + 120, 'mixed', 36);
    playChime('letter');
  }
}

// =========================================================
// SNOWFALL & HEART/PETAL PARTICLE BURSTS
// =========================================================
const snowCanvas = document.getElementById('snowCanvas');
const snowCtx = snowCanvas.getContext('2d');
const burstCanvas = document.getElementById('burstCanvas');
const burstCtx = burstCanvas.getContext('2d');
let snowflakes = [];
let particles = [];

function resizeCanvases() {
  snowCanvas.width = window.innerWidth;
  snowCanvas.height = window.innerHeight;
  burstCanvas.width = window.innerWidth;
  burstCanvas.height = window.innerHeight;
}

function initSnow() {
  const count = Math.min(80, Math.floor(window.innerWidth / 17));
  snowflakes = Array.from({ length: count }, () => ({
    x: Math.random() * window.innerWidth,
    y: Math.random() * window.innerHeight,
    r: 1 + Math.random() * 2.5,
    speedY: 0.4 + Math.random() * 0.9,
    speedX: (Math.random() - 0.5) * 0.4,
    alpha: 0.28 + Math.random() * 0.52,
    wobble: Math.random() * Math.PI * 2,
    gold: Math.random() < 0.24
  }));
}

function drawSnow() {
  snowCtx.clearRect(0, 0, snowCanvas.width, snowCanvas.height);
  if (snowEnabled) {
    const depthBoost = 1 + smoothP * 0.9;
    for (const f of snowflakes) {
      f.wobble += 0.015;
      f.x += f.speedX + Math.sin(f.wobble) * 0.25;
      f.y += f.speedY * depthBoost;

      if (f.y > snowCanvas.height + 6) {
        f.y = -6;
        f.x = Math.random() * snowCanvas.width;
      }
      if (f.x > snowCanvas.width + 6) f.x = -6;
      if (f.x < -6) f.x = snowCanvas.width + 6;

      snowCtx.beginPath();
      snowCtx.arc(f.x, f.y, f.r * (1 + smoothP * 0.18), 0, Math.PI * 2);
      snowCtx.fillStyle = f.gold
        ? `rgba(244, 217, 150, ${f.alpha})`
        : `rgba(255, 250, 242, ${f.alpha})`;
      snowCtx.fill();
    }
  }
  requestAnimationFrame(drawSnow);
}

function spawnBurst(x, y, mode = 'mixed', count = 28) {
  const palette =
    mode === 'kisses'
      ? ['#ff7e95', '#cf4551', '#ffb8c4', '#ffe5a3']
      : mode === 'hearts'
        ? ['#e05c66', '#b9333e', '#f5b7bd', '#f4d996']
        : ['#f4d996', '#d14456', '#f5b7bd', '#92d1ad', '#fff8eb'];

  for (let i = 0; i < count; i++) {
    const angle = Math.random() * Math.PI * 2;
    const speed = 2.2 + Math.random() * 6.2;
    const shapes = mode === 'mixed' ? ['heart', 'circle', 'petal'] : ['heart', 'circle'];
    particles.push({
      x,
      y,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed - 2.4,
      size: 5 + Math.random() * 6,
      color: palette[Math.floor(Math.random() * palette.length)],
      alpha: 1,
      rot: Math.random() * Math.PI * 2,
      vrot: (Math.random() - 0.5) * 0.18,
      shape: shapes[Math.floor(Math.random() * shapes.length)],
      life: 0,
      maxLife: 48 + Math.random() * 34
    });
  }
}

function drawHeart(ctx, size) {
  const s = size * 0.55;
  ctx.beginPath();
  ctx.moveTo(0, s * 0.45);
  ctx.bezierCurveTo(-s * 1.4, -s * 0.6, -s * 0.7, -s * 1.6, 0, -s * 0.55);
  ctx.bezierCurveTo(s * 0.7, -s * 1.6, s * 1.4, -s * 0.6, 0, s * 0.45);
  ctx.fill();
}

function drawBursts() {
  burstCtx.clearRect(0, 0, burstCanvas.width, burstCanvas.height);
  particles = particles.filter((p) => p.life < p.maxLife);

  for (const p of particles) {
    p.life += 1;
    p.x += p.vx;
    p.y += p.vy;
    p.vy += 0.13;
    p.vx *= 0.985;
    p.rot += p.vrot;
    p.alpha = Math.max(0, 1 - p.life / p.maxLife);

    burstCtx.save();
    burstCtx.translate(p.x, p.y);
    burstCtx.rotate(p.rot);
    burstCtx.globalAlpha = p.alpha;
    burstCtx.fillStyle = p.color;

    if (p.shape === 'heart') {
      drawHeart(burstCtx, p.size);
    } else if (p.shape === 'petal') {
      burstCtx.beginPath();
      burstCtx.ellipse(0, 0, p.size * 0.75, p.size * 0.42, 0, 0, Math.PI * 2);
      burstCtx.fill();
    } else {
      burstCtx.beginPath();
      burstCtx.arc(0, 0, p.size * 0.38, 0, Math.PI * 2);
      burstCtx.fill();
    }
    burstCtx.restore();
  }

  requestAnimationFrame(drawBursts);
}

// =========================================================
// EVENTS
// =========================================================
function bindEvents() {
  window.addEventListener('scroll', updateScrollTarget, { passive: true });
  window.addEventListener('resize', () => {
    resizeCanvases();
    initSnow();
    updateScrollTarget();
  });

  // Cancel auto-bloom when user manually scrolls with wheel/touch
  ['wheel', 'touchstart'].forEach((evt) => {
    window.addEventListener(evt, () => {
      if (autoBlooming) {
        autoBlooming = false;
        const btn = document.getElementById('autoBloomBtn');
        btn.setAttribute('aria-pressed', 'false');
        btn.textContent = 'Auto-Bloom';
      }
    }, { passive: true });
  });

  // Top controls
  const snowBtn = document.getElementById('snowToggle');
  const snowLabel = document.getElementById('snowLabel');
  snowLabel.textContent = snowEnabled ? 'Snow On' : 'Snow Off';
  snowBtn.setAttribute('aria-pressed', String(snowEnabled));
  snowBtn.addEventListener('click', () => {
    snowEnabled = !snowEnabled;
    snowBtn.setAttribute('aria-pressed', String(snowEnabled));
    snowLabel.textContent = snowEnabled ? 'Snow On' : 'Snow Off';
  });

  const soundBtn = document.getElementById('soundToggle');
  const soundLabel = document.getElementById('soundLabel');
  soundBtn.addEventListener('click', () => {
    soundEnabled = !soundEnabled;
    soundBtn.setAttribute('aria-pressed', String(soundEnabled));
    soundLabel.textContent = soundEnabled ? 'Chimes On' : 'Chimes Off';
    if (soundEnabled) playChime('sparkle');
  });

  // Chapter rail navigation
  chapterDots.forEach((dot) => {
    dot.addEventListener('click', () => {
      autoBlooming = false;
      scrollToProgress(Number(dot.dataset.target));
    });
  });

  // Auto-bloom button
  const autoBtn = document.getElementById('autoBloomBtn');
  autoBtn.addEventListener('click', () => {
    if (targetP >= 0.96) {
      scrollToProgress(0);
      return;
    }
    autoBlooming = !autoBlooming;
    autoBtn.setAttribute('aria-pressed', String(autoBlooming));
    autoBtn.textContent = autoBlooming ? 'Pause' : 'Auto-Bloom';
    if (autoBlooming && soundEnabled) playChime('bloom');
  });

  // Next layer tap button
  document.getElementById('nextLayerBtn').addEventListener('click', () => {
    autoBlooming = false;
    autoBtn.setAttribute('aria-pressed', 'false');
    autoBtn.textContent = 'Auto-Bloom';

    const next = STAGE_STOPS.find((s) => s > targetP + 0.04);
    if (next !== undefined) {
      scrollToProgress(next);
    } else {
      document.getElementById('extras').scrollIntoView({ behavior: 'smooth' });
    }
  });

  // Re-wrap button inside the blooming rose core
  document.getElementById('rewrapTopBtn').addEventListener('click', () => {
    scrollToProgress(0);
  });

  // Interactive buttons inside each unfolded chamber
  document.querySelectorAll('.chamber-btn[data-action]').forEach((btn) => {
    btn.addEventListener('click', (e) => {
      const action = btn.dataset.action;
      if (action === 'hug') grantHug(e.clientX, e.clientY);
      else if (action === 'kiss') grantKiss(e.clientX, e.clientY);
      else {
        state.hugs += 1;
        state.kisses += 1;
        saveState();
        updateCounters('hugPill');
        spawnBurst(e.clientX, e.clientY, 'mixed', 34);
        playChime('sparkle');
        showToast('Cozy hug + mistletoe kiss collected!');
      }
    });
  });

  // Also allow clicking the closed outer box to begin unfolding smoothly
  layerEls[0].addEventListener('click', () => {
    if (targetP < 0.1) scrollToProgress(0.26);
  });

  // Love Jar buttons below
  document.getElementById('sendHugBtn').addEventListener('click', (e) => grantHug(e.clientX, e.clientY));
  document.getElementById('sendKissBtn').addEventListener('click', (e) => grantKiss(e.clientX, e.clientY));

  document.getElementById('sweetNoteBtn').addEventListener('click', (e) => {
    let idx = Math.floor(Math.random() * LOVE_NOTES.length);
    if (idx === lastNoteIdx) idx = (idx + 1) % LOVE_NOTES.length;
    lastNoteIdx = idx;

    const slip = document.getElementById('noteSlip');
    document.getElementById('noteSlipText').textContent = `“${LOVE_NOTES[idx]}”`;
    slip.hidden = false;
    triggerOrb('Just so you know...', 'A little note from my heart.');
    spawnBurst(e.clientX, e.clientY, 'mixed', 18);
    playChime('sparkle');
  });

  // Wax seal envelope
  document.getElementById('envelope').addEventListener('click', toggleEnvelope);
  document.getElementById('envelope').addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      toggleEnvelope(e);
    }
  });

  // Reset
  document.getElementById('resetBtn').addEventListener('click', () => {
    state = defaultState();
    saveState();
    renderCoupons();
    renderLetter();
    updateCounters();
    document.getElementById('noteSlip').hidden = true;
    showToast('All folded back up & ready to unfold again!');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

// Initialize
renderCoupons();
renderLetter();
updateCounters();
resizeCanvases();
initSnow();
updateScrollTarget();
renderCamera(smoothP);
tickCamera();
drawSnow();
drawBursts();
bindEvents();
