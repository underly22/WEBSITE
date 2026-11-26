const CHARACTERS = {
  michael: {
    id: 'michael',
    tab: 'MICHAEL',
    name: 'MICHAEL SCOFIELD',
    code: 'INMATE #94941 // ARCHITECT',
    clock: 'BLOCK-A // 03:17',
    intro: 'Semua orang melihat tembok penjara. Aku hanya melihat jalur pipa, kabel, dan hitungan detik sebelum pergantian penjaga.',
    choices: [
      { label: '> Cek pola blueprint', reply: 'Garis biru di balik lipatan kertas ini mengarah ke ruang pompa bawah tanah.' },
      { label: '> Lipat origami bangau', reply: 'Satu tanda kecil ditinggalkan di ventilasi. Kalau mereka menemukannya, rencana berubah.' }
    ]
  },
  lincoln: {
    id: 'lincoln',
    tab: 'LINCOLN',
    name: 'LINCOLN BURROWS',
    code: 'INMATE #79238 // DEATH ROW',
    clock: 'BLOCK-B // 03:21',
    intro: 'Mereka menjebakku dalam kasus yang tidak pernah kulakukan. Kalau kita bergerak malam ini, tidak ada jalan mundur.',
    choices: [
      { label: '> Awasi koridor luar', reply: 'Lampu menara barat baru saja berputar. Kita punya tepat empat puluh detik.' },
      { label: '> Periksa kunci sel', reply: 'Besi tua ini sudah berkarat. Sekali dorongan keras cukup untuk membukanya.' }
    ]
  },
  tbag: {
    id: 'tbag',
    tab: 'T-BAG',
    name: 'THEODORE "T-BAG" BAGWELL',
    code: 'INMATE #89632 // FOX RIVER',
    clock: 'YARD // 03:29',
    intro: 'Jangan pasang wajah tegang begitu, kawan. Rahasia kecil kalian aman bersamaku... selama aku ikut dalam bagiannya.',
    choices: [
      { label: '> Tolak tawarannya', reply: 'Hati-hati bicara di lorong gelap. Telinga di balik jeruji mendengar segalanya.' },
      { label: '> Pancing informasinya', reply: 'Penjaga malam menyimpan kunci cadangan di loker ketiga. Itu info gratis dariku.' }
    ]
  },
  mahone: {
    id: 'mahone',
    tab: 'MAHONE',
    name: 'ALEXANDER MAHONE',
    code: 'FEDERAL AGENT // PURSUIT',
    clock: 'COMMAND // 03:34',
    intro: 'Setiap pelarian meninggalkan pola. Aku sudah memetakan semua rute keluar sebelum kalian sempat melangkah.',
    choices: [
      { label: '> Analisis jejak peta', reply: 'Tiga titik persimpangan sudah ditutup. Tinggal satu jalur sungai yang belum dijaga.' },
      { label: '> Periksa frekuensi radio', reply: 'Sinyal terenkripsi baru saja aktif di sektor utara. Mereka sudah bergerak.' }
    ]
  }
};

const CREW_FILES = [
  {
    tag: '#94941 // OTAK RENCANA',
    name: 'MICHAEL SCOFIELD',
    desc: 'Menyembunyikan denah pelarian di balik pola rumit. Selalu tiga langkah lebih jauh sebelum alarm berbunyi.'
  },
  {
    tag: '#79238 // EKSEKUTOR',
    name: 'LINCOLN BURROWS',
    desc: 'Terjebak dalam konspirasi tingkat tinggi. Mengandalkan insting bertahan hidup saat waktu hampir habis.'
  },
  {
    tag: '#89632 // MANIPULATOR',
    name: 'THEODORE BAGWELL',
    desc: 'Senyum tenang dengan niat berbahaya. Tidak pernah masuk ke ruangan tanpa menyiapkan jalan keluar untuk dirinya sendiri.'
  },
  {
    tag: 'FBI // PEMBURU',
    name: 'ALEXANDER MAHONE',
    desc: 'Membaca setiap jejak seolah berada di dalam pikiran target. Semakin dekat jaraknya, semakin tipis ruang gerak.'
  }
];

function createSpriteSVG(character, large = false) {
  const cls = large ? 'pixel-art-lg' : 'pixel-art';

  if (character === 'lincoln') {
    return `<svg viewBox="0 0 20 24" shape-rendering="crispEdges" class="${cls}">
      <rect x="6" y="2" width="8" height="2" fill="#18181b" />
      <rect x="5" y="4" width="10" height="6" fill="#f59e0b" />
      <rect x="7" y="6" width="2" height="1" fill="#09090b" />
      <rect x="11" y="6" width="2" height="1" fill="#09090b" />
      <rect x="7" y="9" width="6" height="1" fill="#92400e" />
      <rect x="3" y="10" width="14" height="9" fill="#27272a" />
      <rect x="6" y="10" width="8" height="9" fill="#52525b" />
      <rect x="5" y="19" width="4" height="5" fill="#09090b" />
      <rect x="11" y="19" width="4" height="5" fill="#09090b" />
    </svg>`;
  }

  if (character === 'tbag') {
    return `<svg viewBox="0 0 20 24" shape-rendering="crispEdges" class="${cls}">
      <rect x="5" y="1" width="10" height="3" fill="#78350f" />
      <rect x="6" y="4" width="8" height="6" fill="#fde68a" />
      <rect x="7" y="6" width="2" height="1" fill="#e11d48" />
      <rect x="11" y="6" width="2" height="1" fill="#e11d48" />
      <rect x="7" y="8" width="6" height="1" fill="#991b1b" />
      <rect x="4" y="10" width="12" height="9" fill="#3f3f46" />
      <rect x="8" y="10" width="4" height="8" fill="#e4e4e7" />
      <rect x="15" y="14" width="2" height="4" fill="#94a3b8" />
      <rect x="6" y="19" width="3" height="5" fill="#18181b" />
      <rect x="11" y="19" width="3" height="5" fill="#18181b" />
    </svg>`;
  }

  if (character === 'mahone') {
    return `<svg viewBox="0 0 20 24" shape-rendering="crispEdges" class="${cls}">
      <rect x="6" y="1" width="8" height="3" fill="#475569" />
      <rect x="6" y="4" width="8" height="6" fill="#fed7aa" />
      <rect x="7" y="6" width="2" height="1" fill="#0f172a" />
      <rect x="11" y="6" width="2" height="1" fill="#0f172a" />
      <rect x="8" y="9" width="4" height="1" fill="#7c2d12" />
      <rect x="4" y="10" width="12" height="9" fill="#0f172a" />
      <rect x="8" y="10" width="4" height="9" fill="#f8fafc" />
      <rect x="9" y="11" width="2" height="7" fill="#e11d48" />
      <rect x="6" y="19" width="3" height="5" fill="#020617" />
      <rect x="11" y="19" width="3" height="5" fill="#020617" />
    </svg>`;
  }

  return `<svg viewBox="0 0 20 24" shape-rendering="crispEdges" class="${cls}">
    <rect x="6" y="1" width="8" height="2" fill="#27272a" />
    <rect x="5" y="3" width="10" height="2" fill="#27272a" />
    <rect x="6" y="5" width="8" height="5" fill="#fde68a" />
    <rect x="7" y="7" width="2" height="1" fill="#38bdf8" />
    <rect x="11" y="7" width="2" height="1" fill="#38bdf8" />
    <rect x="8" y="9" width="4" height="1" fill="#b45309" />
    <rect x="4" y="10" width="12" height="9" fill="#18181b" />
    <rect x="7" y="10" width="6" height="9" fill="#3f3f46" />
    <rect x="9" y="11" width="2" height="7" fill="#09090b" />
    <rect x="14" y="12" width="4" height="3" fill="#f8fafc" />
    <rect x="15" y="11" width="2" height="1" fill="#e2e8f0" />
    <rect x="6" y="19" width="3" height="5" fill="#09090b" />
    <rect x="11" y="19" width="3" height="5" fill="#09090b" />
  </svg>`;
}

const openingOverlay = document.getElementById('openingOverlay');
const openingSprite = document.getElementById('openingSprite');
const openingBarFill = document.getElementById('openingBarFill');
const skipOpeningBtn = document.getElementById('skipOpeningBtn');
const replayOpeningBtn = document.getElementById('replayOpeningBtn');

openingSprite.innerHTML = createSpriteSVG('michael', true);

let openingTimer = null;
function playOpening() {
  clearTimeout(openingTimer);
  openingOverlay.classList.remove('is-hidden');
  openingBarFill.style.transition = 'none';
  openingBarFill.style.width = '0%';
  requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      openingBarFill.style.transition = 'width 2.5s linear';
      openingBarFill.style.width = '100%';
    });
  });
  openingTimer = setTimeout(() => {
    openingOverlay.classList.add('is-hidden');
  }, 2700);
}

skipOpeningBtn.addEventListener('click', () => {
  clearTimeout(openingTimer);
  openingOverlay.classList.add('is-hidden');
});
replayOpeningBtn.addEventListener('click', playOpening);
playOpening();

let activeChar = 'michael';
let alertLevel = 64;
let secretOpen = false;
let typeTimer = null;

const charTabsEl = document.getElementById('charTabs');
const spriteStageEl = document.getElementById('spriteStage');
const subjectCodeEl = document.getElementById('subjectCode');
const speakerTagEl = document.getElementById('speakerTag');
const clockTagEl = document.getElementById('clockTag');
const dialogTextEl = document.getElementById('dialogText');
const actionChoicesEl = document.getElementById('actionChoices');
const alertValueEl = document.getElementById('alertValue');

function typeDialog(text) {
  clearInterval(typeTimer);
  dialogTextEl.textContent = '';
  let idx = 0;
  typeTimer = setInterval(() => {
    idx += 1;
    dialogTextEl.textContent = text.slice(0, idx);
    if (idx >= text.length) clearInterval(typeTimer);
  }, 20);
}

function pulseGlitch() {
  spriteStageEl.classList.add('is-glitch');
  setTimeout(() => spriteStageEl.classList.remove('is-glitch'), 180);
}

function renderTabs() {
  charTabsEl.innerHTML = '';
  Object.values(CHARACTERS).forEach((item) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = `tab-btn ${activeChar === item.id ? 'active' : ''}`;
    btn.textContent = item.tab;
    btn.addEventListener('click', () => selectCharacter(item.id));
    charTabsEl.appendChild(btn);
  });
}

function selectCharacter(key) {
  activeChar = key;
  const char = CHARACTERS[key];
  renderTabs();
  spriteStageEl.innerHTML = createSpriteSVG(key, false);
  subjectCodeEl.textContent = char.code;
  speakerTagEl.textContent = char.name;
  clockTagEl.textContent = char.clock;
  typeDialog(char.intro);
  pulseGlitch();

  actionChoicesEl.innerHTML = '';
  char.choices.forEach((choice) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'pixel-btn';
    btn.textContent = choice.label;
    btn.addEventListener('click', () => {
      alertLevel = Math.min(99, alertLevel + 6);
      alertValueEl.textContent = `${alertLevel}%`;
      typeDialog(choice.reply);
      pulseGlitch();
    });
    actionChoicesEl.appendChild(btn);
  });
}

spriteStageEl.addEventListener('click', () => {
  alertLevel = Math.min(99, alertLevel + 3);
  alertValueEl.textContent = `${alertLevel}%`;
  pulseGlitch();
});

renderTabs();
selectCharacter('michael');

const crewGridEl = document.getElementById('crewGrid');
CREW_FILES.forEach((item) => {
  const card = document.createElement('div');
  card.className = 'pixel-card';
  card.innerHTML = `
    <span class="tag-red">${item.tag}</span>
    <h3><span data-scramble="${item.name}">${item.name}</span></h3>
    <p>${item.desc}</p>
  `;
  crewGridEl.appendChild(card);
});

const accessBtn = document.getElementById('accessBtn');
accessBtn.addEventListener('click', () => {
  secretOpen = !secretOpen;
  accessBtn.textContent = secretOpen
    ? 'AKSES TERBUKA // BLUEPRINT LEVEL 4'
    : 'CEK IZIN AKSES';
});

const GLYPHS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789#@%*';
document.querySelectorAll('[data-scramble]').forEach((el) => {
  const original = el.dataset.scramble;
  el.addEventListener('mouseenter', () => {
    let step = 0;
    const interval = setInterval(() => {
      el.textContent = original
        .split('')
        .map((ch, i) => (ch === ' ' ? ' ' : i < step ? original[i] : GLYPHS[Math.floor(Math.random() * GLYPHS.length)]))
        .join('');
      if (step >= original.length) clearInterval(interval);
      step += 0.5;
    }, 24);
  });
});

document.querySelectorAll('.pixel-card').forEach((card) => {
  card.addEventListener('mousemove', (e) => {
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    card.style.setProperty('--spot-x', `${x}px`);
    card.style.setProperty('--spot-y', `${y}px`);
    const rx = ((y / rect.height) - 0.5) * -10;
    const ry = ((x / rect.width) - 0.5) * 10;
    card.style.transform = `perspective(900px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg)`;
  });
  card.addEventListener('mouseleave', () => {
    card.style.transform = 'perspective(900px) rotateX(0deg) rotateY(0deg)';
  });
});

const progressFill = document.getElementById('progressFill');
const syncValue = document.getElementById('syncValue');
window.addEventListener('scroll', () => {
  const docHeight = document.documentElement.scrollHeight - window.innerHeight;
  const pct = docHeight > 0 ? Math.min(100, Math.max(0, Math.round((window.scrollY / docHeight) * 100))) : 0;
  progressFill.style.width = `${pct}%`;
  syncValue.textContent = `${String(pct).padStart(2, '0')}%`;
});

const pixelCursor = document.getElementById('pixelCursor');
window.addEventListener('mousemove', (e) => {
  pixelCursor.style.transform = `translate(${e.clientX}px, ${e.clientY}px)`;
});
document.querySelectorAll('a, button').forEach((el) => {
  el.addEventListener('mouseenter', () => pixelCursor.classList.add('is-locked'));
  el.addEventListener('mouseleave', () => pixelCursor.classList.remove('is-locked'));
});