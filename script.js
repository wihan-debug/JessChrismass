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

const STORAGE_KEY = 'christmas-gift-for-jess-v1';

const ICONS = {
  hug: `<svg viewBox="0 0 64 64" fill="none">
    <circle cx="32" cy="32" r="28" fill="#fce8e6"/>
    <path d="M32 50S13 38 13 24.5C13 18 18 13.5 23.5 13.5c3.5 0 6.5 2 8.5 5 2-3 5-5 8.5-5C46 13.5 51 18 51 24.5 51 38 32 50 32 50Z" fill="#c73c48"/>
    <path d="M22 22c-3 0-4.5 2.4-4.5 4.5" stroke="#ffd8d8" stroke-width="3" stroke-linecap="round"/>
  </svg>`,
  kiss: `<svg viewBox="0 0 64 64" fill="none">
    <circle cx="32" cy="32" r="28" fill="#fdecef"/>
    <path d="M32 22c-5 0-8 4.2-13 5.8-4 1.3-7.5 1-9.5 4.2 3.3 2.5 7 3.8 11.4 3.8 4.7 0 8.2-1.4 11.1-4.1 2.9 2.7 6.4 4.1 11.1 4.1 4.4 0 8.1-1.3 11.4-3.8-2-3.2-5.5-2.9-9.5-4.2C40 26.2 37 22 32 22Z" fill="#d94558"/>
    <path d="M12.5 34.5C16.2 42.5 23.4 48 32 48s15.8-5.5 19.5-13.5c-3 1.6-6 2.3-9.5 2.3-4.3 0-7.5-1.1-10-3.1-2.5 2-5.7 3.1-10 3.1-3.5 0-6.5-.7-9.5-2.3Z" fill="#b9333e"/>
  </svg>`,
  cocoa: `<svg viewBox="0 0 64 64" fill="none">
    <rect x="14" y="24" width="30" height="28" rx="7" fill="#b9333e"/>
    <path d="M44 29h4a7 7 0 0 1 0 14h-4" stroke="#b9333e" stroke-width="5" stroke-linecap="round"/>
    <rect x="19" y="22" width="20" height="6" rx="3" fill="#fff7ea"/>
    <path d="M23 16c0-3 3-3 3-6M32 16c0-3 3-3 3-6" stroke="#d9b264" stroke-width="3" stroke-linecap="round"/>
    <circle cx="29" cy="38" r="5" fill="#f2d48c"/>
  </svg>`,
  hands: `<svg viewBox="0 0 64 64" fill="none">
    <path d="M14 35c0-6 5-10 10-10 3 0 6 1.6 8 4 2-2.4 5-4 8-4 5 0 10 4 10 10 0 11-18 20-18 20S14 46 14 35Z" fill="#3f6c50"/>
    <path d="M32 14l2.2 5.2 5.6.5-4.3 3.7 1.3 5.5L32 26l-4.8 2.9 1.3-5.5-4.3-3.7 5.6-.5L32 14Z" fill="#f2d48c"/>
  </svg>`,
  mistletoe: `<svg viewBox="0 0 64 64" fill="none">
    <path d="M32 16C24 6 10 12 8 28c10 4 18-1 24-12Z" fill="#4e8065"/>
    <path d="M32 16c8-10 22-4 24 12-10 4-18-1-24-12Z" fill="#355e47"/>
    <path d="M32 16c-5 12-9 22-14 30 9 2 15-8 14-30Z" fill="#639678"/>
    <path d="M32 16c5 12 9 22 14 30-9 2-15-8-14-30Z" fill="#467559"/>
    <circle cx="32" cy="24" r="5" fill="#cf4551"/>
    <circle cx="24" cy="31" r="4.5" fill="#b9333e"/>
    <circle cx="40" cy="31" r="4.5" fill="#e05c66"/>
  </svg>`,
  sparkle: `<svg viewBox="0 0 64 64" fill="none">
    <path d="M32 8l5.8 16.2L54 30l-16.2 5.8L32 52l-5.8-16.2L10 30l16.2-5.8L32 8Z" fill="#d9b264"/>
    <path d="M48 10l2.2 6.2L56 18.4l-5.8 2.2L48 26.8l-2.2-6.2L40 18.4l5.8-2.2L48 10Z" fill="#cf4551"/>
  </svg>`
};

const GIFTS = [
  {
    id: 'bear-hug',
    tag: 'Extra Cozy',
    title: 'One Giant Bear Hug',
    sub: 'Hold tight & never let go',
    wrap: '#b9333e',
    wrapLid: '#cf4551',
    ribbon: '#f2d48c',
    pattern: 'pattern-stripes',
    icon: ICONS.hug,
    modalTitle: 'One Giant, Never-Ending Bear Hug',
    modalText: 'The kind of warm, wrap-around squeeze that makes the whole world quiet down for a minute. You can collect as many as you want right now — and redeem them in person anytime.',
    reward: '+5 hugs added to your cozy stash',
    actionLabel: 'Squeeze Tighter!',
    hugs: 5,
    kisses: 0
  },
  {
    id: 'hundred-kisses',
    tag: 'Sweetest',
    title: 'A Jar of Kisses',
    sub: 'Forehead, cheek & nose boops',
    wrap: '#38634c',
    wrapLid: '#4a7d62',
    ribbon: '#f6d8c3',
    pattern: 'pattern-dots',
    icon: ICONS.kiss,
    modalTitle: '100 Soft Kisses (and Counting)',
    modalText: 'Forehead kisses when you are sleepy, cheek kisses just because, and a sneaky kiss under the mistletoe whenever you smile at me.',
    reward: '+10 kisses tucked in your pocket',
    actionLabel: 'Send More Kisses',
    hugs: 0,
    kisses: 10
  },
  {
    id: 'cocoa-night',
    tag: 'Open Me!',
    title: 'Cozy Blanket Fort Night',
    sub: 'Warm mugs & fairy lights',
    wrap: '#8f4f4c',
    wrapLid: '#a6625f',
    ribbon: '#f2d48c',
    pattern: 'pattern-plaid',
    icon: ICONS.cocoa,
    modalTitle: 'One Cozy Blanket & Cocoa Night',
    modalText: 'Your choice of Christmas movie, fluffy blankets, fairy lights on, warm hot cocoa with way too many marshmallows, and my arms right around you the whole time.',
    reward: '+2 hugs & +2 kisses included',
    actionLabel: 'Claim Cozy Night',
    hugs: 2,
    kisses: 2
  },
  {
    id: 'hand-hold',
    tag: 'All Winter',
    title: 'Warm Hands & Back Rub',
    sub: 'Guaranteed pocket-warming service',
    wrap: '#b88a44',
    wrapLid: '#cca058',
    ribbon: '#fff5e4',
    pattern: 'pattern-stripes',
    icon: ICONS.hands,
    modalTitle: 'Official Hand-Warmer & Back Rub Pass',
    modalText: 'Whenever your hands get chilly, you get instant hand-holding rights in my coat pocket — plus one full, uninterrupted back rub with zero complaining.',
    reward: '+3 hugs saved just for you',
    actionLabel: 'Redeem Warmth',
    hugs: 3,
    kisses: 1
  },
  {
    id: 'mistletoe',
    tag: 'Under Mistletoe',
    title: 'Year-Round Mistletoe Pass',
    sub: 'Valid well past December 25th',
    wrap: '#7f2f3b',
    wrapLid: '#963b49',
    ribbon: '#f5d2b8',
    pattern: 'pattern-dots',
    icon: ICONS.mistletoe,
    modalTitle: 'The Year-Round Mistletoe Pass',
    modalText: 'This pass does not expire on December 26th. Anywhere we stand — the kitchen, a hallway, a cold sidewalk — counts as under the mistletoe.',
    reward: '+5 mistletoe kisses collected',
    actionLabel: 'Claim a Mistletoe Kiss',
    hugs: 1,
    kisses: 5
  },
  {
    id: 'reasons',
    tag: 'Last One',
    title: 'Reasons It’s Always You',
    sub: 'A tiny stack of sweet notes',
    wrap: '#2e5144',
    wrapLid: '#3d6958',
    ribbon: '#e8b982',
    pattern: 'pattern-plaid',
    icon: ICONS.sparkle,
    modalTitle: 'Little Reasons I Adore You',
    modalText: 'Flip through this tiny stack whenever you need a reminder of how loved you are.',
    reward: 'All my heart, wrapped with a bow',
    actionLabel: 'Shower With Hearts',
    hugs: 2,
    kisses: 2,
    reasons: [
      'Your laugh is genuinely my favorite sound in the entire world.',
      'You make even the simplest moments feel cozy, safe, and special.',
      'The way your eyes light up when you talk about things you love.',
      'How effortlessly you make me smile on my busiest days.',
      'Being held by you feels like instant home.',
      'You are kind, gorgeous, funny, and my favorite person to do life with.'
    ]
  }
];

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
  openedGifts: [],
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
      openedGifts: Array.isArray(parsed.openedGifts) ? parsed.openedGifts : [],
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
let currentGift = null;
let reasonIdx = 0;
let toastTimer = null;

function saveState() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Ignore storage errors in restricted browsing modes
  }
}

// Gentle music-box chimes via Web Audio API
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
    unwrap: [523.25, 587.33, 659.25, 783.99, 1046.5],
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
    gain.gain.exponentialRampToValueAtTime(0.09, now + i * 0.085 + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + i * 0.085 + 0.55);
    osc.connect(gain);
    gain.connect(audioCtx.destination);
    osc.start(now + i * 0.085);
    osc.stop(now + i * 0.085 + 0.6);
  });
}

// Fairy lights generator
function renderFairyBulbs() {
  const container = document.getElementById('fairyBulbs');
  const count = 18;
  const colors = ['gold', 'red', 'mint', 'gold'];
  container.innerHTML = '';

  for (let i = 0; i < count; i++) {
    const t = (i + 0.5) / count;
    const x = t * 100;
    // Gentle scallop wave matching the wire
    const wave = Math.abs(Math.sin(t * Math.PI * 4)) * 22 + 16;
    const bulb = document.createElement('span');
    bulb.className = `bulb ${colors[i % colors.length]}`;
    bulb.style.left = `${x}%`;
    bulb.style.top = `${wave}px`;
    bulb.style.setProperty('--dur', `${2.4 + (i % 4) * 0.55}s`);
    bulb.style.setProperty('--delay', `${(i * 0.27).toFixed(2)}s`);
    container.appendChild(bulb);
  }
}

// Toast feedback
function showToast(msg) {
  const toast = document.getElementById('toast');
  toast.textContent = msg;
  toast.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('show'), 2600);
}

// Counters & Progress
function updateCounters(bumpSelector) {
  document.getElementById('hugCount').textContent = state.hugs;
  document.getElementById('kissCount').textContent = state.kisses;
  document.getElementById('unwrappedCount').textContent = state.openedGifts.length;
  document.getElementById('totalGifts').textContent = GIFTS.length;

  const pct = (state.openedGifts.length / GIFTS.length) * 100;
  document.getElementById('progressFill').style.width = `${pct}%`;
  document.getElementById('progressCaption').textContent =
    state.openedGifts.length === GIFTS.length
      ? 'All 6 unwrapped — Merry Christmas!'
      : `${state.openedGifts.length} of ${GIFTS.length} unwrapped`;

  const bonus = document.getElementById('bonusBanner');
  bonus.hidden = state.openedGifts.length < GIFTS.length;

  if (bumpSelector) {
    const el = document.querySelector(bumpSelector);
    if (el) {
      el.classList.remove('bump');
      void el.offsetWidth;
      el.classList.add('bump');
    }
  }
}

// Render Gift Boxes
function renderGifts() {
  const grid = document.getElementById('giftsGrid');
  grid.innerHTML = '';

  GIFTS.forEach((gift) => {
    const opened = state.openedGifts.includes(gift.id);
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = `gift-tile${opened ? ' opened' : ''}`;
    btn.setAttribute('aria-label', `${opened ? 'Re-open' : 'Unwrap'} ${gift.title}`);
    btn.style.setProperty('--wrap', gift.wrap);
    btn.style.setProperty('--wrap-lid', gift.wrapLid);
    btn.style.setProperty('--ribbon', gift.ribbon);

    btn.innerHTML = `
      <span class="gift-tag">${opened ? 'Opened!' : gift.tag}</span>
      <div class="box-stage" aria-hidden="true">
        <div class="box-shadow"></div>
        <div class="box-glow"></div>
        <div class="gift-lid">
          <div class="gift-bow">
            <span class="bow-loop left"></span>
            <span class="bow-loop right"></span>
            <span class="bow-knot"></span>
          </div>
        </div>
        <div class="gift-box ${gift.pattern}">
          <span class="ribbon-v"></span>
          <span class="ribbon-h"></span>
        </div>
      </div>
      <h3 class="gift-label-title">${opened ? gift.title : `Gift #${GIFTS.indexOf(gift) + 1}`}</h3>
      <p class="gift-label-sub">${opened ? 'Tap to peek again' : gift.sub}</p>
    `;

    btn.addEventListener('click', (e) => {
      const rect = btn.getBoundingClientRect();
      openGiftModal(gift, rect.left + rect.width / 2, rect.top + rect.height / 2);
    });

    grid.appendChild(btn);
  });
}

// Render Coupons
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
        spawnBurst(ev.clientX, ev.clientY, 'hearts', 20);
        playChime('sparkle');
        showToast(`Claimed "${coupon.title}"!`);
      }
      saveState();
      renderCoupons();
    });

    grid.appendChild(el);
  });
}

// Gift Modal
function openGiftModal(gift, x, y) {
  currentGift = gift;
  const isFirstOpen = !state.openedGifts.includes(gift.id);

  if (isFirstOpen) {
    state.openedGifts.push(gift.id);
    state.hugs += gift.hugs;
    state.kisses += gift.kisses;
    saveState();
    renderGifts();
    updateCounters(gift.hugs >= gift.kisses ? '.stat-pill' : '.kiss-pill');
    spawnBurst(x, y, 'mixed', 38);
    playChime('unwrap');

    if (state.openedGifts.length === GIFTS.length) {
      setTimeout(() => {
        spawnBurst(window.innerWidth / 2, window.innerHeight * 0.38, 'mixed', 60);
        showToast('You unwrapped every present! Bonus surprise unlocked!');
      }, 650);
    }
  } else {
    spawnBurst(x, y, 'hearts', 16);
    playChime('sparkle');
  }

  document.getElementById('modalTag').textContent = `For ${GIFT_CONFIG.recipientName}`;
  document.getElementById('modalArt').innerHTML = gift.icon;
  document.getElementById('modalTitle').textContent = gift.modalTitle;
  document.getElementById('modalText').textContent = gift.modalText;
  document.getElementById('modalReward').textContent = gift.reward;
  document.getElementById('modalActionBtn').textContent = gift.actionLabel;

  const deck = document.getElementById('reasonsDeck');
  if (gift.reasons && gift.reasons.length) {
    reasonIdx = 0;
    deck.hidden = false;
    updateReasonCard(gift);
  } else {
    deck.hidden = true;
  }

  document.getElementById('giftModal').hidden = false;
}

function updateReasonCard(gift) {
  document.getElementById('reasonCardText').textContent = `“${gift.reasons[reasonIdx]}”`;
  document.getElementById('reasonCount').textContent = `${reasonIdx + 1} / ${gift.reasons.length}`;
}

function closeGiftModal() {
  document.getElementById('giftModal').hidden = true;
  currentGift = null;
}

// Hug / Kiss / Note Orb Actions
function triggerOrb(title, sub) {
  const orb = document.getElementById('cozyOrb');
  document.getElementById('orbMessage').textContent = title;
  document.getElementById('orbSub').textContent = sub;
  orb.classList.remove('pulse');
  void orb.offsetWidth;
  orb.classList.add('pulse');
}

function pickRandom(list) {
  return list[Math.floor(Math.random() * list.length)];
}

// Envelope Letter
function renderLetter() {
  document.getElementById('recipientName').textContent = GIFT_CONFIG.recipientName;
  document.getElementById('footerName').textContent = GIFT_CONFIG.recipientName;
  document.getElementById('letterSalutation').textContent = `My dearest ${GIFT_CONFIG.recipientName},`;
  document.getElementById('senderSignature').textContent = GIFT_CONFIG.senderSignature;

  const body = document.getElementById('letterBody');
  body.innerHTML = GIFT_CONFIG.letterParagraphs.map((p) => `<p>${p}</p>`).join('');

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
    spawnBurst(ev?.clientX || rect.left + rect.width / 2, ev?.clientY || rect.top + 120, 'mixed', 34);
    playChime('letter');
  }
}

// Snowfall Canvas
const snowCanvas = document.getElementById('snowCanvas');
const snowCtx = snowCanvas.getContext('2d');
let snowflakes = [];

function resizeCanvases() {
  snowCanvas.width = window.innerWidth;
  snowCanvas.height = window.innerHeight;
  burstCanvas.width = window.innerWidth;
  burstCanvas.height = window.innerHeight;
}

function initSnow() {
  const count = Math.min(85, Math.floor(window.innerWidth / 16));
  snowflakes = Array.from({ length: count }, () => ({
    x: Math.random() * window.innerWidth,
    y: Math.random() * window.innerHeight,
    r: 1.2 + Math.random() * 2.8,
    speedY: 0.45 + Math.random() * 0.95,
    speedX: (Math.random() - 0.5) * 0.45,
    alpha: 0.35 + Math.random() * 0.55,
    wobble: Math.random() * Math.PI * 2
  }));
}

function drawSnow() {
  snowCtx.clearRect(0, 0, snowCanvas.width, snowCanvas.height);
  if (snowEnabled) {
    for (const f of snowflakes) {
      f.wobble += 0.015;
      f.x += f.speedX + Math.sin(f.wobble) * 0.25;
      f.y += f.speedY;

      if (f.y > snowCanvas.height + 6) {
        f.y = -6;
        f.x = Math.random() * snowCanvas.width;
      }
      if (f.x > snowCanvas.width + 6) f.x = -6;
      if (f.x < -6) f.x = snowCanvas.width + 6;

      snowCtx.beginPath();
      snowCtx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
      snowCtx.fillStyle = `rgba(255, 250, 240, ${f.alpha})`;
      snowCtx.fill();
    }
  }
  requestAnimationFrame(drawSnow);
}

// Particle Burst Canvas (hearts, stars, confetti ribbons)
const burstCanvas = document.getElementById('burstCanvas');
const burstCtx = burstCanvas.getContext('2d');
let particles = [];

function spawnBurst(x, y, mode = 'mixed', count = 28) {
  const palette =
    mode === 'kisses'
      ? ['#ff7e95', '#cf4551', '#ffb8c4', '#ffe5a3']
      : mode === 'hearts'
        ? ['#e05c66', '#b9333e', '#f5b7bd', '#f2d48c']
        : ['#f2d48c', '#cf4551', '#f5b7bd', '#92d1ad', '#fff8eb'];

  for (let i = 0; i < count; i++) {
    const angle = Math.random() * Math.PI * 2;
    const speed = 2.2 + Math.random() * 6.2;
    const shapes = mode === 'mixed' ? ['heart', 'circle', 'ribbon'] : ['heart', 'circle'];
    particles.push({
      x,
      y,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed - 2.6,
      size: 5 + Math.random() * 6,
      color: palette[Math.floor(Math.random() * palette.length)],
      alpha: 1,
      rot: Math.random() * Math.PI * 2,
      vrot: (Math.random() - 0.5) * 0.2,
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
    p.vy += 0.14;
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
    } else if (p.shape === 'ribbon') {
      burstCtx.fillRect(-p.size / 2, -p.size / 4, p.size * 1.2, p.size * 0.48);
    } else {
      burstCtx.beginPath();
      burstCtx.arc(0, 0, p.size * 0.4, 0, Math.PI * 2);
      burstCtx.fill();
    }
    burstCtx.restore();
  }

  requestAnimationFrame(drawBursts);
}

// Wire up interactions
function bindEvents() {
  window.addEventListener('resize', () => {
    resizeCanvases();
    initSnow();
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

  // Modal controls
  document.getElementById('modalClose').addEventListener('click', closeGiftModal);
  document.getElementById('modalDoneBtn').addEventListener('click', closeGiftModal);
  document.getElementById('giftModal').addEventListener('click', (e) => {
    if (e.target.id === 'giftModal') closeGiftModal();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !document.getElementById('giftModal').hidden) {
      closeGiftModal();
    }
  });

  document.getElementById('nextReasonBtn').addEventListener('click', (e) => {
    if (!currentGift || !currentGift.reasons) return;
    reasonIdx = (reasonIdx + 1) % currentGift.reasons.length;
    updateReasonCard(currentGift);
    spawnBurst(e.clientX, e.clientY, 'hearts', 12);
    playChime('sparkle');
  });

  document.getElementById('modalActionBtn').addEventListener('click', (e) => {
    if (!currentGift) return;
    state.hugs += 1;
    state.kisses += 1;
    saveState();
    updateCounters('.stat-pill');
    spawnBurst(e.clientX, e.clientY, 'mixed', 30);
    playChime(currentGift.id.includes('kiss') ? 'kiss' : 'hug');
    showToast(`Sending you extra love from "${currentGift.title}"!`);
  });

  // Bonus shower
  document.getElementById('claimBonusBtn').addEventListener('click', (e) => {
    state.hugs += 5;
    state.kisses += 5;
    saveState();
    updateCounters('.stat-pill');
    spawnBurst(e.clientX, e.clientY, 'mixed', 55);
    playChime('unwrap');
    showToast('+5 bonus hugs and +5 bonus kisses!');
  });

  // Love Jar buttons
  document.getElementById('sendHugBtn').addEventListener('click', (e) => {
    state.hugs += 1;
    saveState();
    updateCounters('.stat-pill');
    triggerOrb(pickRandom(HUG_LINES), `Total hugs collected: ${state.hugs}`);
    spawnBurst(e.clientX, e.clientY, 'hearts', 26);
    playChime('hug');
  });

  document.getElementById('sendKissBtn').addEventListener('click', (e) => {
    state.kisses += 1;
    saveState();
    updateCounters('.kiss-pill');
    triggerOrb(pickRandom(KISS_LINES), `Total kisses collected: ${state.kisses}`);
    spawnBurst(e.clientX, e.clientY, 'kisses', 26);
    playChime('kiss');
  });

  document.getElementById('sweetNoteBtn').addEventListener('click', (e) => {
    let idx = Math.floor(Math.random() * LOVE_NOTES.length);
    if (idx === lastNoteIdx) idx = (idx + 1) % LOVE_NOTES.length;
    lastNoteIdx = idx;

    const slip = document.getElementById('noteSlip');
    document.getElementById('noteSlipText').textContent = `“${LOVE_NOTES[idx]}”`;
    slip.hidden = false;
    slip.style.animation = 'none';
    void slip.offsetWidth;
    slip.style.animation = '';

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

  // Reset experience
  document.getElementById('resetBtn').addEventListener('click', () => {
    state = defaultState();
    saveState();
    renderGifts();
    renderCoupons();
    renderLetter();
    updateCounters();
    document.getElementById('noteSlip').hidden = true;
    showToast('All presents re-wrapped and ready again!');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

// Initialize
renderFairyBulbs();
renderGifts();
renderCoupons();
renderLetter();
updateCounters();
resizeCanvases();
initSnow();
drawSnow();
drawBursts();
bindEvents();
