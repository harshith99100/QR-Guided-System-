/* ════════════════════════════════════════════════════════════
   ReCover · QR-Guided Recovery System
   Client-side logic: QR generation, modal routing, voice
   guidance, scroll reveals, emergency support.
   ──────────────────────────────────────────────────────────── */

// ─── 1. INJURY DATA ──────────────────────────────────────────
//
// Every QR code on the page encodes a URL of the form
//   <site-origin>/<path>#guide/<slug>
// When a phone visits that URL, the hash-router below opens
// the corresponding modal with the right tutorial.

const GUIDES = {
  'hip-fracture': {
    icon: 'hip',
    eyebrow: 'Theme A · Loss of Independence',
    title: 'Hip Fracture · <em>Safe Shower Routine</em>',
    sub: 'Designed for elderly patients post-hip-fracture or post-hip-replacement. Based on interviews with Kashinath (71), Balakrishnan (78), and clinical guidance from Sister Jyothi (Ward Nurse).',
    voicePreview: 'Hip fracture · Safe shower routine.',
    voiceScript: [
      'Welcome to your guided shower routine for hip recovery.',
      'Step one. Before you enter the bathroom, make sure the floor is dry. Place your shower chair within reach.',
      'Step two. Use both hands on the grab bar or support. Slowly lower yourself onto the chair using your non-operated leg.',
      'Step three. Do not bend your operated hip past ninety degrees. Keep your back straight.',
      'Step four. Use a hand-held shower head. Begin with your upper body, then move to your legs.',
      'Step five. Use a long-handled sponge for your feet. Do not lean forward.',
      'Step six. When you are done, dry yourself while still seated. Rise only when you are completely ready.',
      'Take your time. Recovery is a gradual return to independence.'
    ],
    steps: [
      'Make sure the floor is fully dry before entering. Place your shower chair within easy reach.',
      'Hold the grab bar (or wall) with both hands. Lower yourself onto the chair using your non-operated leg first.',
      'Do not bend the operated hip past 90°. Keep your back straight at all times.',
      'Use a hand-held shower head and start with the upper body. Move slowly to the lower body.',
      'Use a long-handled sponge or brush for the feet — never lean forward beyond your safe range.',
      'Dry yourself thoroughly while still seated. Only stand up once completely ready and steady.'
    ],
    tips: [
      { title: 'Safety', body: 'Do not pivot on the operated leg. Always step with the non-operated leg first.' },
      { title: 'Skin Check', body: 'After bathing, check the surgical site for redness, swelling, or unusual smell.' },
      { title: 'Caregiver', body: 'Caregivers should stand behind, never in front. This protects both you and them.' }
    ]
  },

  'wrist-cast': {
    icon: 'wrist',
    eyebrow: 'Theme C · Specific Movements',
    title: 'Wrist Cast · <em>One-Hand Routine</em>',
    sub: 'For temporary wrist fractures or post-surgical wrist immobilization. Based on interviews with Chandan (20, badminton injury), Suresh (52, road accident), and Rekha (55, rotator cuff).',
    voicePreview: 'Wrist cast · One-hand bathing routine.',
    voiceScript: [
      'Welcome to your one-hand bathing routine.',
      'Step one. Wrap your cast in a waterproof cover. Make sure it is sealed above the edge of the cast.',
      'Step two. Use a wall-mounted soap dispenser. Press it with your good hand or your forearm.',
      'Step three. Use a long-handled scrubber for your back. Hook it on the wall first, then lean against it.',
      'Step four. For your hair, use a one-step shampoo or a no-rinse cleansing cap.',
      'Step five. Dry your body by pressing against a hanging towel. Avoid twisting your wrist.',
      'You can do this. One step at a time.'
    ],
    steps: [
      'Wrap the cast in a waterproof cover. Ensure the seal is above the cast edge — water seeping in causes itching, rash, and odor.',
      'Use a wall-mounted soap dispenser. Press the lever with your forearm or good hand — never grip a soap bar.',
      'Use a long-handled scrubber. Hook it on the wall or bucket, then lean against it for back-washing.',
      'For your hair, use one-step shampoo or a no-rinse cleansing cap — both are widely available in India under ₹250.',
      'Press against a hanging towel to dry. Do not twist the injured wrist while toweling.',
      'For the toilet, pre-position toilet paper within reach of your good hand before sitting down.'
    ],
    tips: [
      { title: 'Cast Care', body: 'If the cast smells, itches uncontrollably, or feels wet inside, call your doctor — do not try to remove or adjust it.' },
      { title: 'Skin Edge', body: 'The skin at the cast edge is most prone to rash. Clean and dry it gently after each bath.' },
      { title: 'Privacy', body: 'A wall-mounted soap dispenser lets you avoid asking for help just to handle a slippery bar of soap.' }
    ]
  },

  'knee-surgery': {
    icon: 'knee',
    eyebrow: 'Theme B · Fear of Slipping',
    title: 'Knee Replacement · <em>Recovery Bathing</em>',
    sub: 'For post-ACL surgery or total knee replacement recovery. Based on Ravi (28, ACL post-op) and Laxmi (caregiver for husband after TKR).',
    voicePreview: 'Knee replacement · Recovery bathing.',
    voiceScript: [
      'Welcome to your knee recovery bathing guide.',
      'Step one. Keep the operated knee dry for the duration your doctor specified.',
      'Step two. Use a plastic cover or sealed bag over the bandage area.',
      'Step three. Sit on a shower stool that fits the corner of your bathroom.',
      'Step four. Wash the upper body and the non-operated leg fully.',
      'Step five. For the operated leg, wipe gently with a damp cloth above and below the bandage area.',
      'Step six. Dry yourself completely while still seated.',
      'You are making progress every day.'
    ],
    steps: [
      'Keep the operated knee dry for the period your doctor specified (usually 10–14 days).',
      'Wrap the bandage area in a waterproof cover or sealed plastic. Tape the top edge against dry skin.',
      'Sit on a shower stool sized for your bathroom corner. A ₹1,800 stool from a major e-commerce site fits most layouts.',
      'Wash upper body and the non-operated leg fully using a handheld shower.',
      'For the operated leg, gently wipe above and below the bandage with a damp cloth — never directly over the wound.',
      'Dry yourself completely while seated. Air-dry the bandage area before standing.'
    ],
    tips: [
      { title: 'Wound Check', body: 'Watch for redness, swelling, warmth, or pus — these are signs of SSI (surgical site infection).' },
      { title: 'No Squatting', body: 'Do not squat or sit on the floor for at least 6 weeks unless cleared by your surgeon.' },
      { title: 'Skin Folds', body: 'Sweating around the bandage causes intertrigo. Pat dry; do not rub.' }
    ]
  },

  'abdominal-surgery': {
    icon: 'abdomen',
    eyebrow: 'Theme G · Emotional Impact',
    title: 'Post-Abdominal Surgery · <em>Gentle Hygiene</em>',
    sub: 'For appendectomy, c-section, or other abdominal procedures with active incision sites. Based on Nandini (41, post-appendectomy) and Annapurna (60, post-lumbar surgery).',
    voicePreview: 'Post-abdominal surgery · Gentle hygiene.',
    voiceScript: [
      'Welcome to your post-abdominal surgery hygiene guide.',
      'Step one. Do not bend forward at the waist. Do not lift anything heavier than a glass of water.',
      'Step two. Use a hand-held shower head while seated. Keep the water pressure low.',
      'Step three. Let water flow gently over the incision area. Do not scrub or rub.',
      'Step four. Pat dry with a soft towel. Do not press.',
      'Step five. For hair washing, lean back over a basin, not forward. Or ask for help.',
      'Step six. Apply any prescribed antiseptic only after the area is fully dry.',
      'Healing is happening even when you cannot see it.'
    ],
    steps: [
      'Do not bend forward at the waist. Do not lift anything heavier than a glass of water — this strains the incision.',
      'Sit on a stool with a hand-held shower head. Keep water pressure low and warm — never hot.',
      'Let water flow gently over the incision area. Do not scrub, rub, or apply soap directly to the wound.',
      'Pat the incision dry with a clean soft towel — never reuse the same towel without washing.',
      'For hair washing, lean back over a basin (not forward). Or ask for assistance — this is the moment caregivers help most.',
      'Apply any prescribed antiseptic ointment only after the area is completely dry.'
    ],
    tips: [
      { title: 'No Bath Tubs', body: 'Avoid soaking in a bath tub or bucket bath where the incision is submerged. Showers only.' },
      { title: 'Red Flags', body: 'Pus, foul smell, fever, or sharp pain at the incision — contact your doctor the same day.' },
      { title: 'Pace', body: 'A full bathing routine may take 30 minutes instead of 10. That is normal during the first 3 weeks.' }
    ]
  },

  'rib-injury': {
    icon: 'rib',
    eyebrow: 'Theme K · Affordability Gap',
    title: 'Rib Fracture · <em>Minimal-Effort Routine</em>',
    sub: 'For fractured or bruised ribs where lateral movement and deep breathing are painful. Based on Mohammed Farhan (35, workplace accident), who could not afford specialized aids.',
    voicePreview: 'Rib fracture · Minimal-effort routine.',
    voiceScript: [
      'Welcome to your rib injury bathing guide. This routine is designed to be fast, free, and as painless as possible.',
      'Step one. Use lukewarm water. Hot water increases swelling and discomfort.',
      'Step two. Wash one half of your body at a time. Do not twist your torso.',
      'Step three. Do not raise your arms above your head. To wash your hair, lean your head down to your hand — not your hand up to your head.',
      'Step four. Dry yourself by wearing a soft cotton robe instead of toweling.',
      'Step five. Breathe slowly and steadily throughout. Hold your chest with a folded towel for support if needed.',
      'You are healing faster than you think.'
    ],
    steps: [
      'Use lukewarm water — never hot. Hot water increases inflammation and pain.',
      'Wash one half of the body at a time. Do not twist your torso. Move slowly and minimize lateral motion.',
      'Do not raise your arms above your head. To wash your hair, lean your head down toward your hand — not your hand up.',
      'Skip the towel rub. Instead, wear a soft cotton robe straight out of the shower — it dries you with no effort.',
      'Breathe slowly. Use a folded towel held against the injured side to brace your chest if you need to cough.',
      'Total routine target: under 10 minutes. Speed and minimal motion matter more than thorough scrubbing right now.'
    ],
    tips: [
      { title: 'Cost-Free Aids', body: 'A bathroom chair, a soft cotton robe, and a hand-held shower head are the only requirements. Total cost: under ₹2,500.' },
      { title: 'Pain Cue', body: 'If breathing becomes sharply painful, stop. Sit. Wait until your breathing settles before resuming.' },
      { title: 'Time First', body: 'For working users with no leave, hygiene speed matters as much as thoroughness. Prioritize face, underarms, and groin daily; do a full routine 2–3 times a week.' }
    ]
  },

  'foot-cast': {
    icon: 'foot',
    eyebrow: 'Theme J · Cast & Wound Hygiene',
    title: 'Foot Cast · <em>Cast Hygiene Protocol</em>',
    sub: 'For tibia fractures, ankle sprains, and metatarsal injuries in a cast. Based on Tarun (22, state-level athlete) and Keerthi (19, hostel student with stress fracture).',
    voicePreview: 'Foot cast · Cast hygiene protocol.',
    voiceScript: [
      'Welcome to your foot cast hygiene routine.',
      'Step one. Before bathing, slide a waterproof cast sleeve over the leg. Ensure the seal sits above the cast edge.',
      'Step two. Sit on a stool. Keep the casted leg extended outside the spray zone if possible.',
      'Step three. Wash the uncasted leg, the upper body, and intimate areas first.',
      'Step four. Use a cool damp cloth to wipe the skin around the edge of the cast. This skin is prone to rash.',
      'Step five. Never insert anything into the cast to scratch. Use a hair dryer on cool to relieve itching.',
      'Step six. After bathing, prop the foot up and air-dry the cast edges for ten minutes.',
      'One leg at a time. You will get there.'
    ],
    steps: [
      'Slide a waterproof cast sleeve over the leg before bathing. Most are under ₹600 online. Seal must sit above the cast edge.',
      'Sit on a stool. Keep the casted leg extended outside the main spray zone whenever possible.',
      'Wash the uncasted leg, upper body, and intimate areas first — this is the most important hygiene zone.',
      'Use a cool damp cloth to wipe around the cast edge. Skin there is the most prone to rash, itching, and irritation.',
      'NEVER insert anything (rulers, knitting needles, pens) into the cast to scratch — this is the #1 cause of skin infection inside casts.',
      'Air-dry the cast edges by elevating the foot for 10 minutes after bathing. Use a hair dryer on the cool setting only — never hot.'
    ],
    tips: [
      { title: 'Itch Relief', body: 'A hair dryer on the cool setting blowing into the top of the cast brings significant relief. Hot setting is dangerous.' },
      { title: 'Smell = Warning', body: 'Foul smell from inside the cast is the early warning sign of skin breakdown or infection. See your doctor.' },
      { title: 'Hostel Setting', body: 'A simple plastic stool from any hardware shop costs under ₹400 and works in shared bathrooms with no installation.' }
    ]
  }
};

// ─── 2. CARD METADATA (for the grid UI) ──────────────────────

const QR_CARDS = [
  { slug: 'hip-fracture',       num: 'A.01', label: 'Hip fracture',          desc: 'Post-hip surgery or fracture · Elderly users' },
  { slug: 'wrist-cast',          num: 'A.02', label: 'Wrist cast',             desc: 'Wrist fracture or one-hand routines' },
  { slug: 'knee-surgery',        num: 'A.03', label: 'Knee replacement',       desc: 'Post-ACL, TKR, or ligament surgery' },
  { slug: 'abdominal-surgery',   num: 'A.04', label: 'Abdominal surgery',      desc: 'Appendectomy · c-section · lumbar surgery' },
  { slug: 'rib-injury',           num: 'A.05', label: 'Rib injury',             desc: 'Fast, minimal-effort hygiene routine' },
  { slug: 'foot-cast',            num: 'A.06', label: 'Foot cast',              desc: 'Cast hygiene · skin care · ankle / tibia' }
];

const ICONS = {
  hip:    '<svg viewBox="0 0 24 24" fill="none"><circle cx="12" cy="6" r="3" stroke="currentColor" stroke-width="1.6"/><path d="M8 22l1-10h6l1 10M9 12h6" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  wrist:  '<svg viewBox="0 0 24 24" fill="none"><path d="M7 4l5 5 5-5M12 9v6M9 18l3 3 3-3" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/><rect x="9" y="14" width="6" height="3" rx="1" stroke="currentColor" stroke-width="1.6"/></svg>',
  knee:   '<svg viewBox="0 0 24 24" fill="none"><path d="M9 3v6l-3 4 3 4v4M15 3v6l3 4-3 4v4" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/><circle cx="12" cy="13" r="2" stroke="currentColor" stroke-width="1.6"/></svg>',
  abdomen:'<svg viewBox="0 0 24 24" fill="none"><ellipse cx="12" cy="12" rx="7" ry="9" stroke="currentColor" stroke-width="1.6"/><path d="M9 10l3 4 3-4M9 14h6" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>',
  rib:    '<svg viewBox="0 0 24 24" fill="none"><path d="M12 3v18M6 6c2 1 2 3 2 6s0 5-2 6M18 6c-2 1-2 3-2 6s0 5 2 6M6 10h12M6 14h12" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>',
  foot:   '<svg viewBox="0 0 24 24" fill="none"><path d="M8 4c2 0 3 1 3 3v6c0 3 2 5 5 5h1c1 0 2-1 2-2v-3c0-4-3-7-7-7M8 4c-1 0-2 1-2 2v2c0 1 1 2 2 2" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>'
};

// ─── 3. URL helpers ──────────────────────────────────────────

function baseURL() {
  // Strips any existing hash so the QR encodes a clean canonical URL.
  return window.location.origin + window.location.pathname;
}

function guideURL(slug) {
  return baseURL() + '#guide/' + slug;
}

// ─── 4. QR generation ────────────────────────────────────────
//
// Uses Kazuhiko Arase's qrcode-generator (MIT, bundled locally
// as qrcode.js). Produces a pure SVG — crisp at any size, no
// network calls, no CDN dependency, works offline and over
// file://. Error-correction level H tolerates ~30% damage so
// codes still scan even with the rounded mask overlay.

function buildQRSVG(text, size, dark) {
  if (typeof qrcode === 'undefined') {
    console.error('qrcode library not loaded');
    return null;
  }

  // typeNumber 0 = auto-size; ECL 'H' = highest error correction
  const qr = qrcode(0, 'H');
  qr.addData(text);
  qr.make();

  const count = qr.getModuleCount();
  // Use a small quiet zone (margin) of 2 modules — visually tighter
  // while still meeting the QR spec minimum for reliable scanning.
  const margin = 2;
  const total = count + margin * 2;

  // Build a single SVG path that covers all dark modules. This is
  // far smaller in the DOM than one rect per module (~1200 rects
  // for a typical code) and renders faster.
  let path = '';
  for (let r = 0; r < count; r++) {
    for (let c = 0; c < count; c++) {
      if (qr.isDark(r, c)) {
        path += `M${c + margin},${r + margin}h1v1h-1z`;
      }
    }
  }

  const svg =
    `<svg xmlns="http://www.w3.org/2000/svg" ` +
      `viewBox="0 0 ${total} ${total}" ` +
      `width="${size}" height="${size}" ` +
      `shape-rendering="crispEdges" ` +
      `role="img" aria-label="QR code">` +
      `<rect width="${total}" height="${total}" fill="#ffffff"/>` +
      `<path d="${path}" fill="${dark}"/>` +
    `</svg>`;

  return svg;
}

function renderQR(el, text, size, dark) {
  el.innerHTML = '';
  size = size || 240;
  dark = dark || '#1F3A2E';

  const svg = buildQRSVG(text, size, dark);
  if (svg) {
    el.innerHTML = svg;
    return;
  }

  // Hard fallback if the library somehow failed: show the URL as
  // text so the page is still usable for keyboard navigation.
  const fallback = document.createElement('div');
  fallback.className = 'qr-fallback';
  fallback.textContent = text;
  el.appendChild(fallback);
}

// ─── 5. Build the scan-library grid ──────────────────────────

function buildQRGrid() {
  const grid = document.getElementById('qr-grid');
  if (!grid) return;

  QR_CARDS.forEach((card) => {
    const guide = GUIDES[card.slug];
    const wrap = document.createElement('a');
    wrap.className = 'qr-card';
    wrap.href = '#guide/' + card.slug;
    wrap.setAttribute('data-slug', card.slug);

    wrap.innerHTML = `
      <div class="qr-card-head">
        <span class="qr-card-num">${card.num}</span>
        <span class="qr-card-icon">${ICONS[guide.icon]}</span>
      </div>
      <div class="qr-canvas" data-qr></div>
      <div class="qr-card-body">
        <h3>${card.label}</h3>
        <p>${card.desc}</p>
      </div>
      <div class="qr-card-foot">
        <span>Scan or tap to open</span>
        <svg viewBox="0 0 16 16" fill="none"><path d="M3 8h10m0 0L8 3m5 5l-5 5" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>
      </div>`;

    grid.appendChild(wrap);
    const qrEl = wrap.querySelector('[data-qr]');
    renderQR(qrEl, guideURL(card.slug), 200);
  });
}

// ─── 6. Hero featured QR ─────────────────────────────────────

function buildHeroQR() {
  const heroQR = document.getElementById('hero-qr');
  if (heroQR) {
    renderQR(heroQR, guideURL('hip-fracture'), 260);
  }
}

// ─── 7. Modal · open / close / route ─────────────────────────

const modal = document.getElementById('modal');
const modalContent = document.getElementById('modal-content');
let activeUtterance = null;

function openGuide(slug) {
  const g = GUIDES[slug];
  if (!g) return;

  modalContent.innerHTML = `
    <span class="modal-eyebrow">${g.eyebrow}</span>
    <h2 class="modal-title" id="modal-title">${g.title}</h2>
    <p class="modal-sub">${g.sub}</p>

    <div class="modal-actions">
      <button class="modal-voice-btn" id="modal-voice">
        <svg viewBox="0 0 24 24" fill="none"><path d="M7 5l13 7-13 7V5z" fill="currentColor" class="modal-play"/><path d="M7 5h4v14H7zM13 5h4v14h-4z" fill="currentColor" class="modal-pause" style="display:none"/></svg>
        <span class="modal-voice-label">Play voice guidance</span>
      </button>
      <a href="tel:108" class="modal-emergency-btn">
        <svg viewBox="0 0 16 16" fill="none"><path d="M14.5 11.3v2a1.3 1.3 0 01-1.4 1.3 13.2 13.2 0 01-5.8-2.05A13 13 0 013.3 8.7 13.2 13.2 0 011.2 2.9 1.3 1.3 0 012.5 1.5h2A1.3 1.3 0 015.8 2.6c.08.64.24 1.27.48 1.87a1.3 1.3 0 01-.3 1.4l-.85.86a10.7 10.7 0 004 4l.85-.85a1.3 1.3 0 011.4-.3c.6.24 1.23.4 1.87.48a1.3 1.3 0 011.1 1.3z" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"/></svg>
        Call 108 (Ambulance)
      </a>
    </div>

    <div class="modal-section">
      <h3>Step-by-step routine</h3>
      <ol class="modal-steps">
        ${g.steps.map(s => `<li><span>${s}</span></li>`).join('')}
      </ol>
    </div>

    <div class="modal-section">
      <h3>Safety tips</h3>
      <div class="modal-tips">
        ${g.tips.map(t => `
          <div class="modal-tip">
            <strong>${t.title}</strong>
            <span>${t.body}</span>
          </div>`).join('')}
      </div>
    </div>
  `;

  modal.classList.add('open');
  modal.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';

  // Voice control inside the modal
  const voiceBtn = document.getElementById('modal-voice');
  voiceBtn.addEventListener('click', () => toggleGuideVoice(g, voiceBtn));
}

function closeModal() {
  modal.classList.remove('open');
  modal.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';
  stopSpeaking();
  // remove the hash so the modal does not re-open on refresh
  if (location.hash.startsWith('#guide/')) {
    history.replaceState(null, '', baseURL());
  }
}

modal.addEventListener('click', (e) => {
  if (e.target.matches('[data-close]')) closeModal();
});

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && modal.classList.contains('open')) closeModal();
});

// ─── 8. Voice synthesis (Web Speech API) ─────────────────────

function stopSpeaking() {
  if ('speechSynthesis' in window) {
    window.speechSynthesis.cancel();
  }
  activeUtterance = null;
  // reset any UI states
  document.querySelectorAll('.modal-voice-btn').forEach(b => {
    b.classList.remove('playing');
    const lbl = b.querySelector('.modal-voice-label');
    if (lbl) lbl.textContent = 'Play voice guidance';
    const play = b.querySelector('.modal-play');
    const pause = b.querySelector('.modal-pause');
    if (play) play.style.display = '';
    if (pause) pause.style.display = 'none';
  });
  const heroBtn = document.getElementById('voice-play');
  if (heroBtn) heroBtn.classList.remove('playing');
  const phoneWave = document.getElementById('phone-wave');
  if (phoneWave) phoneWave.classList.remove('active');
}

function speakScript(lines, opts) {
  if (!('speechSynthesis' in window)) {
    alert('Voice guidance requires a modern browser (Chrome, Edge, Safari, Firefox). Please update your browser.');
    return null;
  }
  stopSpeaking();

  opts = opts || {};
  const rate = opts.rate || 1;
  const onEnd = opts.onEnd || function () {};

  // Build a queue of utterances so we can pause / cancel cleanly
  let i = 0;
  function speakNext() {
    if (i >= lines.length) {
      onEnd();
      return;
    }
    const u = new SpeechSynthesisUtterance(lines[i]);
    u.rate = rate;
    u.pitch = 1.0;
    u.volume = 1.0;
    // Try to find a pleasant English voice
    const voices = window.speechSynthesis.getVoices();
    const preferred = voices.find(v => /en-(IN|GB|US)/i.test(v.lang) && /female|samantha|google|natural/i.test(v.name))
                  || voices.find(v => /en/i.test(v.lang));
    if (preferred) u.voice = preferred;
    u.onend = () => { i++; speakNext(); };
    u.onerror = () => { onEnd(); };
    activeUtterance = u;
    window.speechSynthesis.speak(u);
  }
  speakNext();
  return true;
}

function toggleGuideVoice(guide, btn) {
  const isPlaying = btn.classList.contains('playing');
  if (isPlaying) {
    stopSpeaking();
    return;
  }
  btn.classList.add('playing');
  const lbl = btn.querySelector('.modal-voice-label');
  const play = btn.querySelector('.modal-play');
  const pause = btn.querySelector('.modal-pause');
  if (lbl) lbl.textContent = 'Stop voice guidance';
  if (play) play.style.display = 'none';
  if (pause) pause.style.display = '';

  speakScript(guide.voiceScript, {
    rate: 1,
    onEnd: () => {
      btn.classList.remove('playing');
      if (lbl) lbl.textContent = 'Play voice guidance';
      if (play) play.style.display = '';
      if (pause) pause.style.display = 'none';
    }
  });
}

// ─── 9. Hero voice player ────────────────────────────────────

const VOICE_DEMO = {
  hip:       { title: 'Hip Fracture · Safe Shower',     slug: 'hip-fracture' },
  wrist:     { title: 'Wrist Cast · One-Hand',          slug: 'wrist-cast' },
  abdominal: { title: 'Post-Abdominal · Wound Care',     slug: 'abdominal-surgery' },
  elderly:   { title: 'Elderly · Slip Prevention',       slug: 'hip-fracture' }
};

function setupVoicePlayer() {
  const playBtn   = document.getElementById('voice-play');
  const scriptSel = document.getElementById('voice-script');
  const rateSel   = document.getElementById('voice-rate');
  const title     = document.getElementById('voice-title');
  const sub       = document.getElementById('voice-sub');
  const phoneWave = document.getElementById('phone-wave');
  if (!playBtn) return;

  function updateLabel() {
    const key = scriptSel.value;
    const demo = VOICE_DEMO[key];
    if (demo) title.textContent = demo.title;
    sub.textContent = 'Tap play to hear a 30-second sample.';
  }
  scriptSel.addEventListener('change', updateLabel);
  updateLabel();

  playBtn.addEventListener('click', () => {
    if (playBtn.classList.contains('playing')) {
      stopSpeaking();
      return;
    }
    const key = scriptSel.value;
    const guide = GUIDES[VOICE_DEMO[key].slug];
    const rate = parseFloat(rateSel.value);
    playBtn.classList.add('playing');
    phoneWave && phoneWave.classList.add('active');
    sub.textContent = 'Playing… tap again to stop.';

    speakScript(guide.voiceScript.slice(0, 3), {
      rate,
      onEnd: () => {
        playBtn.classList.remove('playing');
        phoneWave && phoneWave.classList.remove('active');
        sub.textContent = 'Sample finished. Try a different injury.';
      }
    });
  });

  // Pre-load voices (some browsers populate lazily)
  if ('speechSynthesis' in window) {
    window.speechSynthesis.onvoiceschanged = () => window.speechSynthesis.getVoices();
  }
}

// ─── 10. Hash routing ────────────────────────────────────────
// If a user lands on /#guide/foot-cast (from scanning a QR
// code), open the modal directly on page load. Also handles
// in-page hash changes from clicking a QR card.

function handleHash() {
  const hash = window.location.hash;
  if (hash.startsWith('#guide/')) {
    const slug = hash.replace('#guide/', '');
    if (GUIDES[slug]) {
      // small delay so the modal animation feels intentional on first load
      setTimeout(() => openGuide(slug), 120);
    }
  }
}

window.addEventListener('hashchange', handleHash);

// ─── 11. Scroll reveals (intersection observer) ──────────────

function setupReveals() {
  const items = document.querySelectorAll(
    '.hero-text > *, .hero-visual, .stat-card, .quote-block, .step, .qr-card, .scan-note, .voice-text > *, .voice-visual, .emergency-card, .theme-card, .member'
  );
  items.forEach(el => el.classList.add('reveal'));

  const io = new IntersectionObserver((entries) => {
    entries.forEach((entry, idx) => {
      if (entry.isIntersecting) {
        // Stagger when many items become visible at once
        setTimeout(() => entry.target.classList.add('is-visible'), idx * 40);
        io.unobserve(entry.target);
      }
    });
  }, { threshold: 0.08, rootMargin: '0px 0px -8% 0px' });

  items.forEach(el => io.observe(el));
}

// ─── 12. Boot ────────────────────────────────────────────────

function boot() {
  buildHeroQR();
  buildQRGrid();
  setupVoicePlayer();
  setupReveals();
  handleHash();
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', boot);
} else {
  boot();
}
