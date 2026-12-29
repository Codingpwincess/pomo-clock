const svgNS = "http://" + "www.w3.org/2000/svg";
// Koi Garden cross-stitch thread palette
const threadColors = {
  'O': '#e85d24', // Koi Orange
  'M': '#f4a261', // Golden Marigold Koi
  'W': '#ffffff', // Pearl White
  'B': '#2b2b2b', // Sumi Black
  'G': '#4a7c59', // Deep Pond Green
  'L': '#84b56f', // Fresh Leaf Green
  'P': '#f28482', // Lotus Coral Pink
  'R': '#f7b2ad', // Soft Petal Pink
  'Y': '#f6bd60', // Golden Stamen Yellow
  'V': '#8e7dbe', // Water Iris Violet
  'U': '#b8a9d9', // Pale Lavender Iris
  'C': '#90bece', // Water Ripple Blue
  'S': '#cde2ea'  // Pale Foam Blue
};

// Reusable helper to turn any ASCII grid into an SVG of X-stitches
function renderStitchPattern(target, pattern, stitchSize = 5) {
  const container = typeof target === 'string' ? document.getElementById(target) : target;
  if (!container) return;

  const rows = pattern.length;
  const cols = Math.max(...pattern.map(r => r.length));

  const svg = document.createElementNS(svgNS, "svg");
  svg.setAttribute("viewBox", `0 0 ${cols * stitchSize} ${rows * stitchSize}`);
  svg.setAttribute("width", "100%");
  svg.setAttribute("height", "100%");

  pattern.forEach((row, rIdx) => {
    for (let cIdx = 0; cIdx < row.length; cIdx++) {
      const char = row[cIdx];
      const color = threadColors[char];
      if (!color) continue;

      const x = cIdx * stitchSize;
      const y = rIdx * stitchSize;
      const g = document.createElementNS(svgNS, "g");

      if (char === 'W') {
        const bg = document.createElementNS(svgNS, "rect");
        bg.setAttribute("x", x);
        bg.setAttribute("y", y);
        bg.setAttribute("width", stitchSize);
        bg.setAttribute("height", stitchSize);
        bg.setAttribute("fill", "#dfe6df");
        g.appendChild(bg);
      }

      const line1 = document.createElementNS(svgNS, "line");
      line1.setAttribute("x1", x + 0.8);
      line1.setAttribute("y1", y + 0.8);
      line1.setAttribute("x2", x + stitchSize - 0.8);
      line1.setAttribute("y2", y + stitchSize - 0.8);
      line1.setAttribute("stroke", color);
      line1.setAttribute("stroke-width", "1.4");
      line1.setAttribute("stroke-linecap", "round");

      const line2 = document.createElementNS(svgNS, "line");
      line2.setAttribute("x1", x + stitchSize - 0.8);
      line2.setAttribute("y1", y + 0.8);
      line2.setAttribute("x2", x + 0.8);
      line2.setAttribute("y2", y + stitchSize - 0.8);
      line2.setAttribute("stroke", color);
      line2.setAttribute("stroke-width", "1.4");
      line2.setAttribute("stroke-linecap", "round");

      g.appendChild(line1);
      g.appendChild(line2);
      svg.appendChild(g);
    }
  });

  container.appendChild(svg);
}

// 1. Calico Koi Fish
const koiPattern = [
  "...........OOOO........",
  ".........OOWWWWO.......",
  "OO.....OOWWWWWWWOO.....",
  "OOO..OOWWWBBWWWWWWOO...",
  ".OOOOOWWWWWBBWWWWWWWWOO",
  "..OOOOWWWWWWWWOOOWWWWO.",
  "..OOOOWWWWWWWWOOOWWWOO.",
  ".OOOOOWWWWWWWWWWWOO....",
  "OOO....OOWWWWO.........",
  "OO.......OOOO.........."
];

// 2. Golden Yamabuki Koi Fish
const goldKoiPattern = [
  "...........MMMM........",
  ".........MMYYYYM.......",
  "MM.....MMYYYYYYYMM.....",
  "MMM..MMYYYYYYYYYYYMM...",
  ".MMMMMYYYYYYYYYYYYYYYMM",
  "..MMMMYYYYYYYYMMMYYYYM.",
  "..MMMMYYYYYYYYMMMYYYMM.",
  ".MMMMMYYYYYYYYYYYMM....",
  "MMM....MMYYYYM.........",
  "MM.......MMMM.........."
];

// 3. Blooming Lotus Cluster with Lily Pad
const lotusClusterPattern = [
  "......RR.P.RR......",
  ".....RPPPYPPPR.....",
  "....RRPPPPPPPRR....",
  "..GGLLLLPGPLLLLGG..",
  ".GGLLLLL.G.LLLLLGG.",
  "GGLLLLL.....LLLLLGG",
  "GGLLLL.......LLLLGG",
  ".GGLLLLLLLLLLLLLGG.",
  "..GGGGGGGGGGGGGGG..",
  "....GGGGGGGGGGG...."
];

// 4. Purple Water Iris & Garden Leaves
const waterIrisPattern = [
  "......VVV.....",
  ".....VUUUV....",
  "....VVUYUVV...",
  ".....VVVVV....",
  "..L....G....L.",
  ".LL...LG...LL.",
  ".LG..LLG..GL..",
  "..G..LG...G...",
  "..G..G....G..."
];

// 5. Water Reeds
const gardenReedsPattern = [
  "..L......",
  ".LL...L..",
  ".LG..LL..",
  "G.G..LG..",
  "G.G.G.G..",
  "G.G.G.G..",
  "G.G.G.G.."
];

// 6. Floating Blossom
const floatingBlossomPattern = [
  "..PP.PP..",
  ".PPPYPPP.",
  "PPPYRYPPP",
  ".PPPYPPP.",
  "..PP.PP.."
];

// 7. Water Ripples
const waterRipple = [
  "....CCCCCC....",
  "..CC......CC..",
  ".C...SSSS...C.",
  "C...S....S...C",
  ".C...SSSS...C.",
  "..CC......CC..",
  "....CCCCCC...."
];

// Render Full-Browser Koi Garden
renderStitchPattern('bg-lotus-bl', lotusClusterPattern);
renderStitchPattern('bg-lotus-tr', lotusClusterPattern);
renderStitchPattern('bg-iris-br', waterIrisPattern);
renderStitchPattern('bg-iris-tl', waterIrisPattern);
renderStitchPattern('bg-reeds-left', gardenReedsPattern);
renderStitchPattern('bg-reeds-right', gardenReedsPattern);
renderStitchPattern('bg-blossom-1', floatingBlossomPattern);
renderStitchPattern('bg-blossom-2', floatingBlossomPattern);
renderStitchPattern('bg-blossom-3', floatingBlossomPattern);
renderStitchPattern('bg-ripple-1', waterRipple);
renderStitchPattern('bg-ripple-2', waterRipple);
renderStitchPattern('bg-koi-1', koiPattern);
renderStitchPattern('bg-koi-2', goldKoiPattern);

// Render Inner Calendar Pond Details
renderStitchPattern('koi', koiPattern);
renderStitchPattern('lilypad-1', lotusClusterPattern);
renderStitchPattern('ripple-1', waterRipple);

// --- Interactive Click Ripples ---
const calendarEl = document.getElementById('calendar');
const pondLayerEl = document.getElementById('pond-layer');
const browserGardenEl = document.getElementById('browser-garden');

document.addEventListener('click', (e) => {
  if (e.target.closest('.note-panel')) return;

  const calRect = calendarEl.getBoundingClientRect();
  const isInsideCalendar =
    e.clientX >= calRect.left &&
    e.clientX <= calRect.right &&
    e.clientY >= calRect.top &&
    e.clientY <= calRect.bottom;

  const ripple = document.createElement('div');
  ripple.classList.add('click-ripple');

  if (isInsideCalendar) {
    ripple.style.left = `${e.clientX - calRect.left}px`;
    ripple.style.top = `${e.clientY - calRect.top}px`;
    renderStitchPattern(ripple, waterRipple);
    pondLayerEl.appendChild(ripple);
  } else {
    ripple.style.left = `${e.clientX}px`;
    ripple.style.top = `${e.clientY}px`;
    renderStitchPattern(ripple, waterRipple);
    browserGardenEl.appendChild(ripple);
  }

  ripple.addEventListener('animationend', () => {
    ripple.remove();
  });
});

// --- Calendar & Notes Logic ---
const monthYearEl = document.getElementById('month-year');
const daysEl = document.getElementById('days');
const prevBtn = document.getElementById('prev');
const nextBtn = document.getElementById('next');

const notePanel = document.getElementById('note-panel');
const selectedDateLabel = document.getElementById('selected-date-label');
const noteInput = document.getElementById('note-input');
const saveNoteBtn = document.getElementById('save-note');
const deleteNoteBtn = document.getElementById('delete-note');
const closeNoteBtn = document.getElementById('close-note');

let currentDate = new Date();
let selectedDateKey = null;
let savedNotes = JSON.parse(localStorage.getItem('koiCalendarNotes') || '{}');

function formatDateKey(year, month, day) {
  return `${year}-${String(month + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
}

function openNoteForDate(year, month, day) {
  selectedDateKey = formatDateKey(year, month, day);
  const displayDate = new Date(year, month, day).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric'
  });

  selectedDateLabel.textContent = `Notes for ${displayDate}`;
  noteInput.value = savedNotes[selectedDateKey] || '';
  notePanel.classList.remove('hidden');
  renderCalendar();
  noteInput.focus();
}

function renderCalendar() {
  daysEl.innerHTML = '';
  const year = currentDate.getFullYear();
  const month = currentDate.getMonth();

  monthYearEl.textContent = currentDate.toLocaleDateString('en-US', {
    month: 'long',
    year: 'numeric'
  });

  const firstDayIndex = new Date(year, month, 1).getDay();
  const totalDays = new Date(year, month + 1, 0).getDate();
  const today = new Date();

  for (let i = 0; i < firstDayIndex; i++) {
    const emptyDiv = document.createElement('div');
    emptyDiv.classList.add('empty');
    daysEl.appendChild(emptyDiv);
  }

  for (let day = 1; day <= totalDays; day++) {
    const dayDiv = document.createElement('div');
    dayDiv.textContent = day;
    const dateKey = formatDateKey(year, month, day);

    if (
      day === today.getDate() &&
      month === today.getMonth() &&
      year === today.getFullYear()
    ) {
      dayDiv.classList.add('today');
    }

    if (savedNotes[dateKey]) {
      dayDiv.classList.add('has-note');
      dayDiv.title = savedNotes[dateKey];
    }

    if (selectedDateKey === dateKey) {
      dayDiv.classList.add('selected');
    }

    dayDiv.addEventListener('click', () => openNoteForDate(year, month, day));
    daysEl.appendChild(dayDiv);
  }
}

saveNoteBtn.addEventListener('click', () => {
  if (!selectedDateKey) return;
  const text = noteInput.value.trim();

  if (text) {
    savedNotes[selectedDateKey] = text;
  } else {
    delete savedNotes[selectedDateKey];
  }

  localStorage.setItem('koiCalendarNotes', JSON.stringify(savedNotes));
  renderCalendar();
});

deleteNoteBtn.addEventListener('click', () => {
  if (!selectedDateKey) return;
  noteInput.value = '';
  delete savedNotes[selectedDateKey];
  localStorage.setItem('koiCalendarNotes', JSON.stringify(savedNotes));
  renderCalendar();
});

closeNoteBtn.addEventListener('click', () => {
  notePanel.classList.add('hidden');
  selectedDateKey = null;
  renderCalendar();
});

prevBtn.addEventListener('click', () => {
  currentDate.setMonth(currentDate.getMonth() - 1);
  renderCalendar();
});

nextBtn.addEventListener('click', () => {
  currentDate.setMonth(currentDate.getMonth() + 1);
  renderCalendar();
});

renderCalendar();


