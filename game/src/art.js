// Painted SVG scenery for Mira and the Sunken Bell: one painter per room,
// plus Mira's figure and the inventory item icons. Everything is drawn in
// code, so the game ships no image files and loads nothing from a network.

const skyDawn = `
  <defs>
    <linearGradient id="dawn" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#2e4470"/><stop offset=".45" stop-color="#7d86b8"/>
      <stop offset=".75" stop-color="#e8a56b"/><stop offset="1" stop-color="#f7c873"/>
    </linearGradient>
    <linearGradient id="sea" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#3d6f9e"/><stop offset="1" stop-color="#173a5e"/>
    </linearGradient>
    <linearGradient id="wall" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#8a5a3b"/><stop offset="1" stop-color="#5f3c24"/>
    </linearGradient>
    <radialGradient id="lampGlow" cx=".5" cy=".5" r=".5">
      <stop offset="0" stop-color="#fff3c4" stop-opacity=".95"/>
      <stop offset=".55" stop-color="#ffd98a" stop-opacity=".45"/>
      <stop offset="1" stop-color="#ffd98a" stop-opacity="0"/>
    </radialGradient>
  </defs>`;

function shipAndRocks(x, y, s) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <path d="M-70 38 L70 38 L48 62 L-46 62 Z" fill="#4a2f1d"/>
    <rect x="-4" y="-72" width="7" height="112" fill="#3a2415"/>
    <path d="M4 -70 L4 22 L58 22 Z" fill="#f3e6c8"/>
    <path d="M-8 -58 L-8 22 L-52 22 Z" fill="#e5d3ac"/>
    <circle cx="-26" cy="48" r="5" fill="#ffd98a"/><circle cx="0" cy="48" r="5" fill="#ffd98a"/>
    <circle cx="26" cy="48" r="5" fill="#ffd98a"/>
  </g>
  <path d="M${x + 130} ${y + 66} l34 -40 l26 22 l30 -30 l44 48 Z" fill="#33415c"/>
  <path d="M${x + 150} ${y + 66} l20 -26 l16 14 l18 -18 l26 30 Z" fill="#46587a"/>`;
}

function paintLampRoom(state) {
  const drawerOpen = state.flags.drawerOpen;
  return `<svg viewBox="0 0 1280 648" preserveAspectRatio="xMidYMid slice">${skyDawn}
  <rect width="1280" height="648" fill="url(#wall)"/>
  ${[0, 1, 2, 3, 4, 5, 6, 7].map((i) => `<rect x="${i * 170}" y="0" width="8" height="520" fill="#4c2f1a" opacity=".55"/>`).join('')}
  <rect y="520" width="1280" height="128" fill="#4a2f1c"/>
  ${[0, 1, 2, 3, 4, 5].map((i) => `<rect x="0" y="${532 + i * 20}" width="1280" height="4" fill="#33200f" opacity=".7"/>`).join('')}
  <path d="M70 90 h330 v300 h-330 Z" fill="#1d2c4e"/>
  <rect x="70" y="90" width="330" height="300" fill="url(#dawn)" opacity=".9"/>
  <rect x="70" y="300" width="330" height="90" fill="url(#sea)"/>
  ${shipAndRocks(215, 268, 0.72)}
  <rect x="70" y="90" width="330" height="300" fill="none" stroke="#33200f" stroke-width="16"/>
  <rect x="227" y="90" width="12" height="300" fill="#33200f"/>
  <rect x="70" y="232" width="330" height="10" fill="#33200f"/>
  <circle cx="640" cy="238" r="215" fill="url(#lampGlow)"/>
  <g>
    <path d="M560 430 L585 250 h110 l25 180 Z" fill="#274b73"/>
    <path d="M585 250 h110 l8 55 h-126 Z" fill="#f7c873"/>
    <ellipse cx="640" cy="238" rx="58" ry="72" fill="#ffe9a8"/>
    <ellipse cx="640" cy="238" rx="30" ry="46" fill="#fff7d6"/>
    <path d="M575 185 q65 -52 130 0 l-14 -44 h-102 Z" fill="#8c2f2f"/>
    <rect x="548" y="430" width="184" height="26" rx="8" fill="#33200f"/>
  </g>
  <g>
    <rect x="820" y="360" width="330" height="170" rx="10" fill="#6b4426"/>
    <rect x="820" y="360" width="330" height="26" fill="#845631"/>
    <rect x="845" y="402" width="280" height="52" rx="6" fill="${drawerOpen ? '#3a2413' : '#7a4f2a'}" stroke="#33200f" stroke-width="5"/>
    ${drawerOpen ? '<rect x="845" y="448" width="280" height="16" fill="#a97a48"/>' : ''}
    <circle cx="985" cy="428" r="10" fill="#d9b36a"/>
    <rect x="845" y="472" width="280" height="44" rx="6" fill="#7a4f2a" stroke="#33200f" stroke-width="5"/>
    <circle cx="985" cy="494" r="9" fill="#d9b36a"/>
  </g>
  <g transform="translate(905 300)">
    <rect x="-52" y="0" width="104" height="62" rx="6" fill="#e8dcc0" transform="rotate(-4)"/>
    <path d="M-40 16 h80 M-40 30 h80 M-40 44 h54" stroke="#7a6a4a" stroke-width="4" transform="rotate(-4)"/>
  </g>
  ${state.inventory.includes('oil') || state.flags.oilTaken ? '' : `<g transform="translate(478 452)">
    <path d="M-24 70 v-44 q0 -14 16 -16 l4 -22 h20 l6 22 q16 2 16 16 v44 Z" fill="#b8862f"/>
    <path d="M22 22 q34 6 30 34" fill="none" stroke="#8c641f" stroke-width="8"/>
    <rect x="-18" y="34" width="50" height="24" rx="4" fill="#f3e6c8"/>
    <text x="7" y="51" text-anchor="middle" font-size="15" fill="#5f3c24" font-family="Georgia">OIL</text>
  </g>`}
  ${state.inventory.includes('rope') || state.flags.ropeTaken ? '' : `<g transform="translate(1205 500)">
    <ellipse cx="0" cy="34" rx="58" ry="20" fill="none" stroke="#c9a35f" stroke-width="13"/>
    <ellipse cx="0" cy="16" rx="50" ry="17" fill="none" stroke="#dcb877" stroke-width="12"/>
    <ellipse cx="0" cy="0" rx="40" ry="14" fill="none" stroke="#c9a35f" stroke-width="11"/>
  </g>`}
  <path d="M1090 90 h120 v430 h-120 Z" fill="#4c2f1a"/>
  <rect x="1106" y="112" width="88" height="180" fill="#5f3c24"/>
  <rect x="1106" y="316" width="88" height="180" fill="#5f3c24"/>
  <circle cx="1184" cy="312" r="9" fill="#d9b36a"/>
  <text x="1150" y="70" text-anchor="middle" font-size="21" fill="#ffeec2" font-family="Georgia">STAIRS</text>
  </svg>`;
}

function paintKitchen(state) {
  const cupboardOpen = state.flags.cupboardOpen;
  return `<svg viewBox="0 0 1280 648" preserveAspectRatio="xMidYMid slice">${skyDawn}
  <rect width="1280" height="648" fill="#7d5a3a"/>
  <rect width="1280" height="520" fill="#96714a"/>
  ${[0, 1, 2, 3, 4, 5, 6, 7, 8].map((i) => `<rect x="${i * 150}" y="0" width="6" height="520" fill="#7d5a3a" opacity=".6"/>`).join('')}
  <rect y="520" width="1280" height="128" fill="#54381f"/>
  <rect x="880" y="80" width="280" height="240" fill="url(#dawn)"/>
  <rect x="880" y="240" width="280" height="80" fill="url(#sea)"/>
  <rect x="880" y="80" width="280" height="240" fill="none" stroke="#4c2f1a" stroke-width="14"/>
  <rect x="1013" y="80" width="10" height="240" fill="#4c2f1a"/>
  <path d="M880 80 h60 v240 h-60 Z M1100 80 h60 v240 h-60 Z" fill="#a33b3b" opacity=".88"/>
  <g>
    <rect x="90" y="150" width="360" height="380" rx="12" fill="#6b4426"/>
    <rect x="90" y="150" width="360" height="34" fill="#845631"/>
    ${cupboardOpen
      ? `<rect x="118" y="205" width="304" height="300" fill="#33200f"/>
         <rect x="118" y="330" width="304" height="14" fill="#a97a48"/>
         <rect x="150" y="258" width="52" height="70" rx="8" fill="#b8862f"/>
         <rect x="228" y="272" width="44" height="56" rx="8" fill="#7d9e7a"/>
         <circle cx="345" cy="292" r="34" fill="#a33b3b"/><rect x="318" y="250" width="54" height="16" rx="6" fill="#d9b36a"/>`
      : `<rect x="118" y="205" width="140" height="300" fill="#7a4f2a" stroke="#33200f" stroke-width="6"/>
         <rect x="282" y="205" width="140" height="300" fill="#7a4f2a" stroke="#33200f" stroke-width="6"/>
         <circle cx="270" cy="362" r="11" fill="#d9b36a"/><circle cx="300" cy="362" r="11" fill="#d9b36a"/>
         <rect x="252" y="318" width="36" height="46" rx="8" fill="#8c8f96"/>
         <circle cx="270" cy="338" r="8" fill="#2c2f36"/><rect x="266" y="338" width="8" height="16" fill="#2c2f36"/>`}
  </g>
  <g>
    <rect x="540" y="380" width="300" height="150" rx="14" fill="#3c4048"/>
    <rect x="540" y="380" width="300" height="30" fill="#565b66"/>
    <circle cx="620" cy="462" r="42" fill="#22252c"/><circle cx="620" cy="462" r="26" fill="#e07b39"/>
    <circle cx="760" cy="462" r="42" fill="#22252c"/><circle cx="760" cy="462" r="26" fill="#f2a541"/>
    <rect x="650" y="250" width="70" height="130" fill="#4a4f59"/>
    <path d="M600 380 q90 -58 180 0 Z" fill="#8c8f96"/>
  </g>
  <g transform="translate(985 470)">
    <ellipse cx="0" cy="52" rx="96" ry="24" fill="#a33b3b"/>
    <path d="M-58 44 q-6 -52 40 -58 q30 -22 58 -4 q44 8 34 62 Z" fill="#e8e2d4"/>
    <circle cx="52" cy="-16" r="34" fill="#e8e2d4"/>
    <path d="M28 -40 l-8 -28 l26 14 Z M72 -42 l10 -26 l14 26 Z" fill="#e8e2d4"/>
    <path d="M-30 -8 q18 10 36 0 M-44 14 q22 12 44 0" stroke="#b9ac93" stroke-width="7" fill="none"/>
    <circle cx="42" cy="-20" r="5" fill="#223"/><circle cx="64" cy="-20" r="5" fill="#223"/>
    <path d="M50 -6 q6 6 12 0" stroke="#223" stroke-width="4" fill="none"/>
    <path d="M-56 30 q-52 4 -58 -34" stroke="#e8e2d4" stroke-width="15" fill="none" stroke-linecap="round"/>
  </g>
  <text x="985" y="392" text-anchor="middle" font-size="20" fill="#ffeec2" font-family="Georgia">Miso the cat</text>
  <path d="M60 90 h110 v430 h-110 Z" fill="#4c2f1a"/>
  <circle cx="148" cy="312" r="9" fill="#d9b36a"/>
  </svg>`;
}

function paintGallery(state) {
  const gullFed = state.flags.gullFed;
  return `<svg viewBox="0 0 1280 648" preserveAspectRatio="xMidYMid slice">${skyDawn}
  <rect width="1280" height="648" fill="url(#dawn)"/>
  <circle cx="1050" cy="150" r="58" fill="#fff0bd"/>
  <circle cx="1050" cy="150" r="110" fill="url(#lampGlow)"/>
  <rect y="330" width="1280" height="318" fill="url(#sea)"/>
  ${[0, 1, 2, 3, 4, 5].map((i) => `<path d="M${i * 230 - 40} ${392 + i * 34} q60 -16 120 0 q60 16 120 0" stroke="#bcd8ee" stroke-width="5" fill="none" opacity=".55"/>`).join('')}
  ${shipAndRocks(300, 300, 1.0)}
  <path d="M0 648 L0 470 L1280 470 L1280 648 Z" fill="#5c6675"/>
  <path d="M0 470 h1280 v26 H0 Z" fill="#788394"/>
  ${[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].map((i) => `<rect x="${40 + i * 108}" y="392" width="14" height="104" fill="#2e3a4e"/>`).join('')}
  <rect x="0" y="384" width="1280" height="16" fill="#2e3a4e"/>
  <rect x="0" y="436" width="1280" height="10" fill="#2e3a4e"/>
  <g transform="translate(905 330)">
    <path d="M0 60 L64 -58 l16 8 L34 60 Z" fill="#8c641f"/>
    <path d="M64 -58 l70 -34 l14 24 l-68 36 Z" fill="#b8862f"/>
    <ellipse cx="140" cy="-56" rx="17" ry="13" fill="#274b73"/>
    <path d="M-8 62 h64 l14 66 h-92 Z" fill="#4c2f1a"/>
  </g>
  <g transform="translate(190 400)">
    <ellipse cx="0" cy="26" rx="86" ry="30" fill="#8a6a42"/>
    <ellipse cx="0" cy="14" rx="70" ry="24" fill="#a97f4e"/>
    ${gullFed ? '' : `<g transform="translate(6 -34)">
      <ellipse cx="0" cy="18" rx="52" ry="30" fill="#f2f0e8"/>
      <path d="M-44 8 q44 -30 88 -2 q-40 22 -88 2Z" fill="#c9d2dc"/>
      <circle cx="46" cy="-12" r="24" fill="#f2f0e8"/>
      <path d="M66 -12 l38 8 l-38 10 Z" fill="#f2a541"/>
      <circle cx="50" cy="-16" r="5" fill="#223"/>
      <circle cx="30" cy="34" r="17" fill="none" stroke="#d9b36a" stroke-width="9"/>
    </g>`}
    ${state.flags.gearDropped && !state.flags.gearTaken ? `<g transform="translate(96 44)">
      <circle r="26" fill="none" stroke="#d9b36a" stroke-width="13" stroke-dasharray="10 7"/>
      <circle r="9" fill="#8c641f"/></g>` : ''}
  </g>
  <g>
    <rect x="1150" y="180" width="104" height="290" fill="#e8e2d4"/>
    <path d="M1150 250 h104 M1150 340 h104 M1150 430 h104" stroke="#a33b3b" stroke-width="34"/>
    <path d="M1142 180 h120 l-18 -54 h-84 Z" fill="#8c2f2f"/>
  </g>
  </svg>`;
}

function paintShore(state) {
  const bellUp = state.flags.bellRaised;
  return `<svg viewBox="0 0 1280 648" preserveAspectRatio="xMidYMid slice">${skyDawn}
  <rect width="1280" height="648" fill="url(#dawn)"/>
  <circle cx="180" cy="128" r="52" fill="#fff0bd"/>
  <rect y="300" width="1280" height="348" fill="url(#sea)"/>
  ${[0, 1, 2, 3, 4].map((i) => `<path d="M${i * 280 - 60} ${356 + i * 40} q70 -18 140 0 q70 18 140 0" stroke="#bcd8ee" stroke-width="5" fill="none" opacity=".5"/>`).join('')}
  ${shipAndRocks(880, 262, 1.05)}
  <path d="M0 648 L0 500 Q420 440 760 505 L1280 560 L1280 648 Z" fill="#6d7684"/>
  <path d="M0 648 L0 548 Q460 492 1280 600 L1280 648 Z" fill="#59626f"/>
  <path d="M60 560 l70 -44 l54 30 l66 -40 l60 54 Z" fill="#46536a"/>
  <path d="M980 590 l64 -38 l52 26 l58 -34 l56 46 Z" fill="#46536a"/>
  <g>
    <rect x="430" y="300" width="26" height="230" fill="#4c2f1a"/>
    <rect x="640" y="300" width="26" height="230" fill="#4c2f1a"/>
    <rect x="408" y="282" width="280" height="30" rx="10" fill="#6b4426"/>
    <circle cx="548" cy="297" r="17" fill="#8c8f96"/>
  </g>
  ${bellUp
    ? `<g transform="translate(548 392)">
        <path d="M0 -78 v-16" stroke="#c9a35f" stroke-width="9"/>
        <path d="M-58 44 q4 -88 58 -104 q54 16 58 104 l16 22 h-148 Z" fill="#d9b36a"/>
        <path d="M-58 44 q58 20 116 0" stroke="#a97f2e" stroke-width="10" fill="none"/>
        <circle cx="0" cy="78" r="15" fill="#8c641f"/>
        <path d="M-96 -30 q-26 44 0 92 M96 -30 q26 44 0 92" stroke="#ffe9a8" stroke-width="7" fill="none" opacity=".9"/>
       </g>`
    : `<g transform="translate(548 560)">
        <path d="M-64 30 q6 -70 64 -84 q58 14 64 84 l14 18 h-156 Z" fill="#b8934a"/>
        <path d="M-64 30 q64 18 128 0" stroke="#8c641f" stroke-width="9" fill="none"/>
        <path d="M-110 52 q55 -20 110 0 q55 20 110 0" stroke="#d7ecfa" stroke-width="8" fill="none"/>
       </g>`}
  <g transform="translate(250 452)">
    <rect x="-86" y="30" width="172" height="96" rx="14" fill="#5f3c24"/>
    <circle cx="0" cy="0" r="52" fill="none" stroke="${state.flags.winchOiled ? '#d9b36a' : '#7a5a48'}" stroke-width="20"/>
    <circle cx="0" cy="0" r="17" fill="#33200f"/>
    ${[0, 60, 120, 180, 240, 300].map((a) => `<rect x="-7" y="-76" width="14" height="30" rx="5" fill="${state.flags.winchOiled ? '#d9b36a' : '#7a5a48'}" transform="rotate(${a})"/>`).join('')}
    <path d="M52 0 h74 v44" stroke="#33200f" stroke-width="13" fill="none"/>
    <circle cx="126" cy="52" r="15" fill="#a33b3b"/>
    ${state.flags.gearFitted ? '<circle cx="86" cy="66" r="24" fill="none" stroke="#d9b36a" stroke-width="12" stroke-dasharray="9 6"/>' : ''}
  </g>
  <path d="M1090 648 L1090 380 h90 v268 Z" fill="#e8e2d4"/>
  <path d="M1090 470 h90 M1090 560 h90" stroke="#a33b3b" stroke-width="36"/>
  </svg>`;
}

export function paintRoom(room, state) {
  if (room === 'kitchen') return paintKitchen(state);
  if (room === 'gallery') return paintGallery(state);
  if (room === 'shore') return paintShore(state);
  return paintLampRoom(state);
}

export function miraFigure() {
  return `<svg viewBox="0 0 120 260" aria-hidden="true">
    <ellipse cx="60" cy="250" rx="42" ry="9" fill="rgba(10,18,34,.35)"/>
    <path d="M38 128 L26 238 h26 l8 -78 l8 78 h26 L82 128 Z" fill="#274b73"/>
    <path d="M24 240 h30 v10 h-34 Z M66 240 h30 l4 10 h-34 Z" fill="#33200f"/>
    <path d="M34 58 q26 -16 52 0 l8 76 q-34 14 -68 0 Z" fill="#c94f4f"/>
    <path d="M34 58 q26 -16 52 0 l3 26 q-29 12 -58 0 Z" fill="#a33b3b"/>
    <path d="M36 70 q-26 34 -18 74 l16 4 q-2 -38 14 -62 Z" fill="#c94f4f"/>
    <path d="M84 70 q26 30 20 66 l-16 4 q0 -34 -14 -56 Z" fill="#c94f4f"/>
    <circle cx="24" cy="150" r="10" fill="#f0c297"/><circle cx="98" cy="142" r="10" fill="#f0c297"/>
    <circle cx="60" cy="34" r="27" fill="#f0c297"/>
    <path d="M33 34 q-2 -34 27 -36 q30 2 27 36 q-4 -20 -27 -20 q-22 0 -27 20Z" fill="#4a2c17"/>
    <path d="M86 22 q22 26 10 58 l-14 -6 q8 -28 -4 -44 Z" fill="#4a2c17"/>
    <path d="M30 12 q30 -18 60 0 l4 12 q-34 -12 -68 0 Z" fill="#f2c14e"/>
    <circle cx="50" cy="36" r="3.4" fill="#223"/><circle cx="70" cy="36" r="3.4" fill="#223"/>
    <path d="M52 48 q8 6 16 0" stroke="#8c4a2f" stroke-width="3.4" fill="none" stroke-linecap="round"/>
    <circle cx="60" cy="96" r="7" fill="#ffd98a"/>
  </svg>`;
}

const ICONS = {
  oil: '<path d="M14 40 V22 q0-6 7-7 l2-8 h8 l2 8 q7 1 7 7 v18 Z" fill="#d9a441"/><rect x="17" y="27" width="20" height="9" fill="#f3e6c8"/>',
  key: '<circle cx="17" cy="27" r="10" fill="none" stroke="#ffd98a" stroke-width="6"/><path d="M25 27 h22 M40 27 v10 M47 27 v13" stroke="#ffd98a" stroke-width="6"/>',
  rope: '<ellipse cx="27" cy="34" rx="19" ry="9" fill="none" stroke="#dcb877" stroke-width="6"/><ellipse cx="27" cy="24" rx="16" ry="8" fill="none" stroke="#c9a35f" stroke-width="6"/><ellipse cx="27" cy="15" rx="12" ry="6" fill="none" stroke="#dcb877" stroke-width="5"/>',
  biscuit: '<circle cx="27" cy="27" r="19" fill="#d9a05a"/><circle cx="20" cy="21" r="3.4" fill="#6b4426"/><circle cx="33" cy="18" r="3.4" fill="#6b4426"/><circle cx="29" cy="32" r="3.4" fill="#6b4426"/><circle cx="18" cy="34" r="3" fill="#6b4426"/>',
  hook: '<path d="M34 6 v24 q0 16 -15 16 q-13 0 -13 -13" fill="none" stroke="#cfd6df" stroke-width="7" stroke-linecap="round"/><circle cx="34" cy="8" r="5" fill="#cfd6df"/>',
  gear: '<circle cx="27" cy="27" r="15" fill="none" stroke="#ffd98a" stroke-width="10" stroke-dasharray="7 5"/><circle cx="27" cy="27" r="6" fill="#8c641f"/>',
  grapple: '<path d="M10 46 Q24 26 34 14" stroke="#dcb877" stroke-width="6" fill="none"/><path d="M34 14 q14 -2 12 -12 M34 14 q2 -14 -8 -16 M34 14 q12 6 18 -2" stroke="#cfd6df" stroke-width="6" fill="none" stroke-linecap="round"/>',
};

export function itemIcon(itemId) {
  return `<svg viewBox="0 0 54 54" aria-hidden="true">${ICONS[itemId] || ''}</svg>`;
}
