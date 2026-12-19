/* 原創加油角色（第二版，貼圖風）：
   阿澄：薄荷綠側分瀏海、藍色亮片短夾克
   莓莓：粉紅雙丸子頭、紫色蓬袖紗裙
   全部是自己畫的 SVG，不參考任何真實藝人或既有角色。 */
(function () {
  let uid = 0;
  const SKIN_OL = '#d99a86';

  function defs(n) {
    return `<defs>
      <filter id="stk${n}" x="-25%" y="-25%" width="150%" height="150%">
        <feMorphology in="SourceAlpha" operator="dilate" radius="4.5" result="d"/>
        <feFlood flood-color="#fff"/><feComposite in2="d" operator="in" result="w"/>
        <feGaussianBlur in="d" stdDeviation="3.5" result="b"/><feOffset in="b" dy="4" result="o"/>
        <feFlood flood-color="#3a2340" flood-opacity=".22"/><feComposite in2="o" operator="in" result="sh"/>
        <feMerge><feMergeNode in="sh"/><feMergeNode in="w"/><feMergeNode in="SourceGraphic"/></feMerge>
      </filter>
      <radialGradient id="skin${n}" cx=".45" cy=".4" r=".7"><stop offset="0" stop-color="#fff1e8"/><stop offset="1" stop-color="#ffd9c6"/></radialGradient>
      <linearGradient id="hb${n}" x1="0" y1="0" x2=".3" y2="1"><stop offset="0" stop-color="#a6f5e4"/><stop offset=".55" stop-color="#5fd3bf"/><stop offset="1" stop-color="#36a99a"/></linearGradient>
      <linearGradient id="hg${n}" x1="0" y1="0" x2=".3" y2="1"><stop offset="0" stop-color="#ffd3e6"/><stop offset=".55" stop-color="#ff9cc6"/><stop offset="1" stop-color="#f070a6"/></linearGradient>
      <linearGradient id="jb${n}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#6c95ff"/><stop offset="1" stop-color="#3c5fd6"/></linearGradient>
      <linearGradient id="dg${n}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e6d6ff"/><stop offset="1" stop-color="#b693ff"/></linearGradient>
      <linearGradient id="eb${n}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1f2a4a"/><stop offset=".6" stop-color="#2f5fae"/><stop offset="1" stop-color="#7fd6ff"/></linearGradient>
      <linearGradient id="eg${n}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3a1f4a"/><stop offset=".6" stop-color="#8a4fc4"/><stop offset="1" stop-color="#ffb3e0"/></linearGradient>
      <radialGradient id="glow${n}" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#fff8c9"/><stop offset=".5" stop-color="#ffd1ea" stop-opacity=".8"/><stop offset="1" stop-color="#ff9cc6" stop-opacity="0"/></radialGradient>
    </defs>`;
  }

  const heartPath = 'M0 5C-3-3-14-2-14 6c0 7 8 11 14 17 6-6 14-10 14-17 0-8-11-9-14-1z';
  const heart = (x, y, s, fill, cls = '', ol = '#c43d62') =>
    `<path class="${cls}" transform="translate(${x} ${y}) scale(${s})" d="${heartPath}" fill="${fill}" stroke="${ol}" stroke-width="${2 / s}" stroke-linejoin="round"/>`;
  const sparkle = (x, y, s, fill = '#ffd24d', cls = '') =>
    `<path class="${cls}" transform="translate(${x} ${y}) scale(${s})" d="M0-10 Q1.5-1.5 10 0 Q1.5 1.5 0 10 Q-1.5 1.5-10 0 Q-1.5-1.5 0-10Z" fill="${fill}"/>`;

  function face(cx, n, girl) {
    const ex = 19, ey = 110, iris = girl ? `eg${n}` : `eb${n}`;
    const eye = dx => {
      const x = cx + dx;
      return `<ellipse cx="${x}" cy="${ey}" rx="10" ry="13" fill="url(#${iris})" stroke="#2a1d33" stroke-width="2.2"/>
        <ellipse cx="${x}" cy="${ey + 1}" rx="5" ry="6.5" fill="#160f1f" opacity=".85"/>
        <circle cx="${x - 3.5}" cy="${ey - 5}" r="4.2" fill="#fff"/><circle cx="${x + 4}" cy="${ey + 5.5}" r="2" fill="#fff"/>
        ${girl ? `<path d="M${x - 11} ${ey - 8} Q${x} ${ey - 18} ${x + 11} ${ey - 8}" fill="none" stroke="#2a1d33" stroke-width="2.8" stroke-linecap="round"/>
          <path d="M${x + (dx > 0 ? 10 : -10)} ${ey - 9} l${dx > 0 ? 5 : -5} -3" stroke="#2a1d33" stroke-width="2.6" stroke-linecap="round"/>` : ''}`;
    };
    return `
      <path d="M${cx - 50} 98 C${cx - 50} 56 ${cx + 50} 56 ${cx + 50} 98 C${cx + 50} 132 ${cx + 24} 152 ${cx} 152 C${cx - 24} 152 ${cx - 50} 132 ${cx - 50} 98Z" fill="url(#skin${n})" stroke="${SKIN_OL}" stroke-width="2.4"/>
      <ellipse cx="${cx - 33}" cy="127" rx="10" ry="5.5" fill="#ff8fab" opacity=".5"/><ellipse cx="${cx + 33}" cy="127" rx="10" ry="5.5" fill="#ff8fab" opacity=".5"/>
      <path d="M${cx - 37} 129 l3 -5 M${cx - 32} 129 l3 -5 M${cx + 29} 129 l3 -5 M${cx + 34} 129 l3 -5" stroke="#fff" stroke-width="1.6" stroke-linecap="round" opacity=".9"/>
      <path d="M${cx - ex - 7} ${girl ? 86 : 90} q7 -5 14 0 M${cx + ex - 7} ${girl ? 86 : 90} q7 -5 14 0" fill="none" stroke="${girl ? '#c95b8e' : '#2f8f83'}" stroke-width="2.4" stroke-linecap="round"/>
      ${eye(-ex)}${eye(ex)}
      ${girl
        ? `<path d="M${cx - 9} 131 q4.5 5 9 0 q4.5 5 9 0" fill="none" stroke="#b0445f" stroke-width="2.4" stroke-linecap="round"/>`
        : `<path d="M${cx - 8} 130 Q${cx} 141 ${cx + 8} 130Z" fill="#e8607e" stroke="#a83a55" stroke-width="2" stroke-linejoin="round"/><path d="M${cx - 4} 135 q4 3 8 0" fill="#ff9fb3"/>`}`;
  }

  /* 舉起的手；dir = 1 往右、-1 往左 */
  function raised(cx, n, dir, pose, fill, ol) {
    const X = d => cx + dir * d;
    const tube = p => `<path d="${p}" fill="none" stroke="${ol}" stroke-width="19" stroke-linecap="round"/><path d="${p}" fill="none" stroke="${fill}" stroke-width="14.5" stroke-linecap="round"/>`;
    const hand = (x, y, r = 10) => `<circle cx="${x}" cy="${y}" r="${r}" fill="url(#skin${n})" stroke="${SKIN_OL}" stroke-width="2.2"/>`;
    if (pose === 'heart') {
      return `${tube(`M${X(26)} 166 Q${X(56)} 160 ${X(58)} 136`)}
        ${hand(X(58), 130)}
        <path d="M${X(52)} 122 q${dir * 6} -10 ${dir * 11} -3 M${X(56)} 124 q${dir * 9} -6 ${dir * 11} 1" fill="none" stroke="${SKIN_OL}" stroke-width="2.4" stroke-linecap="round"/>
        ${heart(X(66), 92, .85, '#ff5d84', 'mfly')}${heart(X(84), 74, .5, '#ff8fb0', 'mfly f2')}`;
    }
    if (pose === 'stick') {
      return `${tube(`M${X(26)} 166 Q${X(56)} 146 ${X(54)} 114`)}
        <circle class="mglow" cx="${X(64)}" cy="50" r="30" fill="url(#glow${n})"/>
        <rect x="${X(57) - 5}" y="64" width="10" height="46" rx="5" transform="rotate(${dir * 10} ${X(57)} 108)" fill="#f4f1fb" stroke="#8b82a8" stroke-width="2.2"/>
        <g transform="rotate(${dir * 10} ${X(57)} 108)">${heart(X(57), 44, 1.05, '#ffe6f2', '', '#e2559a')}<path transform="translate(${X(57)} 49)" d="M-6-4 q3-5 7 0" fill="none" stroke="#fff" stroke-width="2.4" stroke-linecap="round"/></g>
        ${hand(X(54), 110)}`;
    }
    return `${tube(`M${X(26)} 166 Q${X(64)} 150 ${X(62)} 118`)}
      <rect x="${X(62) - 12}" y="98" width="24" height="22" rx="9" fill="url(#skin${n})" stroke="${SKIN_OL}" stroke-width="2.2"/>
      <path d="M${X(62) - 6} 104 h12 M${X(62) - 6} 110 h12" stroke="${SKIN_OL}" stroke-width="1.8" stroke-linecap="round"/>
      ${sparkle(X(84), 92, .9, '#ffd24d', 'mfly')}${sparkle(X(80), 120, .55, '#7fe0d0', 'mfly f2')}${sparkle(X(68), 78, .5, '#ff9cc6', 'mfly f3')}`;
  }

  function boy(cx, n, pose) {
    const ol = '#2c4aa8', hol = '#2a8578';
    return `<g filter="url(#stk${n})"><g class="mbob">
      <path d="M${cx - 18} 210 v18 M${cx + 18} 210 v18" stroke="#2d3557" stroke-width="16" stroke-linecap="round"/>
      <path d="M${cx - 30} 232 q10 -8 22 0 M${cx + 8} 232 q10 -8 22 0" stroke="#fff" stroke-width="9" stroke-linecap="round"/>
      <path d="M${cx - 30} 232 q10 -8 22 0 M${cx + 8} 232 q10 -8 22 0" stroke="#9aa6c9" stroke-width="2" fill="none"/>
      <path d="M${cx - 34} 160 Q${cx - 40} 190 ${cx - 36} 214 L${cx + 36} 214 Q${cx + 40} 190 ${cx + 34} 160 Q${cx} 146 ${cx - 34} 160Z" fill="url(#jb${n})" stroke="${ol}" stroke-width="2.6" stroke-linejoin="round"/>
      <path d="M${cx - 13} 153 L${cx} 176 L${cx + 13} 153Z" fill="#fff" stroke="${ol}" stroke-width="2" stroke-linejoin="round"/>
      <path d="M${cx - 13} 153 l-9 12 l9 4 M${cx + 13} 153 l9 12 l-9 4" fill="#5a82f2" stroke="${ol}" stroke-width="2" stroke-linejoin="round"/>
      <path d="M${cx - 36} 207 h72" stroke="#2f4fb8" stroke-width="6"/>
      ${sparkle(cx - 20, 190, .5, '#fff')}${sparkle(cx + 22, 196, .4, '#fff')}
      <path transform="translate(${cx + 20} 176)" d="M0-7 L2-2 7-2 3 1.5 4.5 7 0 4-4.5 7-3 1.5-7-2-2-2Z" fill="#ffd24d" stroke="#c79600" stroke-width="1.4" stroke-linejoin="round"/>
      <path d="M${cx - 28} 168 Q${cx - 48} 186 ${cx - 42} 204" fill="none" stroke="${ol}" stroke-width="19" stroke-linecap="round"/><path d="M${cx - 28} 168 Q${cx - 48} 186 ${cx - 42} 204" fill="none" stroke="url(#jb${n})" stroke-width="14.5" stroke-linecap="round"/>
      <circle cx="${cx - 42}" cy="207" r="10" fill="url(#skin${n})" stroke="${SKIN_OL}" stroke-width="2.2"/>
      <path d="M${cx - 56} 112 C${cx - 66} 44 ${cx - 18} 26 ${cx + 10} 30 C${cx + 50} 32 ${cx + 68} 64 ${cx + 56} 114 C${cx + 60} 90 ${cx + 54} 80 ${cx + 48} 78Z" fill="url(#hb${n})" stroke="${hol}" stroke-width="2.6" stroke-linejoin="round"/>
      ${face(cx, n, false)}
      <path d="M${cx - 54} 104 C${cx - 58} 66 ${cx - 30} 52 ${cx} 54 C${cx + 34} 54 ${cx + 54} 70 ${cx + 52} 98 C${cx + 46} 84 ${cx + 38} 78 ${cx + 30} 76 C${cx + 30} 88 ${cx + 26} 94 ${cx + 18} 98 C${cx + 18} 84 ${cx + 12} 76 ${cx + 2} 72 C${cx - 4} 86 ${cx - 14} 94 ${cx - 26} 98 C${cx - 22} 86 ${cx - 22} 80 ${cx - 28} 74 C${cx - 36} 84 ${cx - 44} 94 ${cx - 54} 104Z" fill="url(#hb${n})" stroke="${hol}" stroke-width="2.6" stroke-linejoin="round"/>
      <path d="M${cx + 2} 32 C${cx - 2} 14 ${cx + 18} 8 ${cx + 24} 18 C${cx + 14} 16 ${cx + 10} 22 ${cx + 10} 30" fill="url(#hb${n})" stroke="${hol}" stroke-width="2.4" stroke-linejoin="round"/>
      <path d="M${cx - 36} 52 Q${cx - 16} 38 ${cx + 12} 40" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".7"/>
      <path d="M${cx - 42} 66 q4 -6 8 -8" fill="none" stroke="#fff" stroke-width="3.5" stroke-linecap="round" opacity=".6"/>
      ${raised(cx, n, 1, pose, `url(#jb${n})`, ol)}
    </g></g>`;
  }

  function girl(cx, n, pose) {
    const ol = '#7b55c9', hol = '#c94f86';
    return `<g filter="url(#stk${n})"><g class="mbob d2">
      <path d="M${cx - 56} 100 C${cx - 72} 150 ${cx - 66} 186 ${cx - 46} 194 C${cx - 50} 170 ${cx - 40} 150 ${cx - 34} 140Z" fill="url(#hg${n})" stroke="${hol}" stroke-width="2.4" stroke-linejoin="round"/>
      <path d="M${cx + 56} 100 C${cx + 72} 150 ${cx + 66} 186 ${cx + 46} 194 C${cx + 50} 170 ${cx + 40} 150 ${cx + 34} 140Z" fill="url(#hg${n})" stroke="${hol}" stroke-width="2.4" stroke-linejoin="round"/>
      <path d="M${cx - 14} 206 v18 M${cx + 14} 206 v18" stroke="#fff" stroke-width="12" stroke-linecap="round"/>
      <path d="M${cx - 14} 206 v18 M${cx + 14} 206 v18" stroke="#e8dff5" stroke-width="12" stroke-linecap="round" stroke-dasharray="0 9 30"/>
      <path d="M${cx - 24} 230 q10 -8 20 0 M${cx + 4} 230 q10 -8 20 0" stroke="#ff6f9c" stroke-width="9" stroke-linecap="round"/>
      <path d="M${cx - 26} 158 Q${cx - 30} 176 ${cx - 50} 212 Q${cx} 222 ${cx + 50} 212 Q${cx + 30} 176 ${cx + 26} 158 Q${cx} 148 ${cx - 26} 158Z" fill="url(#dg${n})" stroke="${ol}" stroke-width="2.6" stroke-linejoin="round"/>
      <path d="M${cx - 48} 208 q8 7 16 0 q8 7 16 0 q8 7 16 0 q8 7 16 0 q8 7 16 0 q8 7 16 0" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" opacity=".9"/>
      <path d="M${cx - 18} 154 Q${cx} 170 ${cx + 18} 154 Q${cx} 160 ${cx - 18} 154Z" fill="#fff" stroke="${ol}" stroke-width="2"/>
      <path d="M${cx} 168 l-11 -6 v12Z M${cx} 168 l11 -6 v12Z" fill="#ff7fae" stroke="#c43d7a" stroke-width="1.8" stroke-linejoin="round"/><circle cx="${cx}" cy="168" r="3.2" fill="#ff5d93" stroke="#c43d7a" stroke-width="1.6"/>
      ${sparkle(cx - 22, 194, .45, '#fff')}${sparkle(cx + 24, 188, .5, '#fff')}${sparkle(cx + 2, 200, .35, '#fff')}
      <circle cx="${cx + 30}" cy="164" r="11" fill="url(#dg${n})" stroke="${ol}" stroke-width="2.2"/>
      <path d="M${cx + 28} 170 Q${cx + 46} 186 ${cx + 40} 204" fill="none" stroke="${ol}" stroke-width="15" stroke-linecap="round"/><path d="M${cx + 28} 170 Q${cx + 46} 186 ${cx + 40} 204" fill="none" stroke="#fff3e8" stroke-width="11" stroke-linecap="round"/>
      <circle cx="${cx + 40}" cy="207" r="9.5" fill="url(#skin${n})" stroke="${SKIN_OL}" stroke-width="2.2"/>
      <circle cx="${cx - 46}" cy="48" r="21" fill="url(#hg${n})" stroke="${hol}" stroke-width="2.6"/><circle cx="${cx + 46}" cy="48" r="21" fill="url(#hg${n})" stroke="${hol}" stroke-width="2.6"/>
      <path d="M${cx - 54} 40 q6 -8 14 -6 M${cx + 38} 36 q6 -6 14 -2" fill="none" stroke="#fff" stroke-width="3.5" stroke-linecap="round" opacity=".7"/>
      <path d="M${cx - 30} 62 l-12 -9 v16Z M${cx - 30} 62 l12 -9 v16Z" fill="#fff" stroke="#b9a3e6" stroke-width="1.8" stroke-linejoin="round"/>
      <path d="M${cx + 30} 62 l-12 -9 v16Z M${cx + 30} 62 l12 -9 v16Z" fill="#fff" stroke="#b9a3e6" stroke-width="1.8" stroke-linejoin="round"/>
      <path d="M${cx - 56} 110 C${cx - 64} 50 ${cx - 24} 36 ${cx} 38 C${cx + 24} 36 ${cx + 64} 50 ${cx + 56} 110Z" fill="url(#hg${n})" stroke="${hol}" stroke-width="2.6"/>
      ${face(cx, n, true)}
      <path d="M${cx - 54} 108 C${cx - 58} 64 ${cx - 28} 52 ${cx} 54 C${cx + 28} 52 ${cx + 58} 64 ${cx + 54} 108 C${cx + 50} 92 ${cx + 44} 82 ${cx + 32} 78 Q${cx + 28} 92 ${cx + 16} 96 Q${cx + 12} 82 ${cx} 76 Q${cx - 12} 82 ${cx - 16} 96 Q${cx - 28} 92 ${cx - 32} 78 C${cx - 44} 82 ${cx - 50} 92 ${cx - 54} 108Z" fill="url(#hg${n})" stroke="${hol}" stroke-width="2.6" stroke-linejoin="round"/>
      <path d="M${cx - 52} 104 C${cx - 50} 120 ${cx - 50} 134 ${cx - 44} 146 C${cx - 46} 130 ${cx - 42} 116 ${cx - 40} 100Z" fill="url(#hg${n})" stroke="${hol}" stroke-width="2.2" stroke-linejoin="round"/>
      <path d="M${cx + 52} 104 C${cx + 50} 120 ${cx + 50} 134 ${cx + 44} 146 C${cx + 46} 130 ${cx + 42} 116 ${cx + 40} 100Z" fill="url(#hg${n})" stroke="${hol}" stroke-width="2.2" stroke-linejoin="round"/>
      <path d="M${cx - 30} 60 Q${cx - 6} 48 ${cx + 22} 54" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".65"/>
      ${raised(cx, n, -1, pose, `url(#dg${n})`, ol)}
    </g></g>`;
  }

  const POSES = ['heart', 'stick', 'fist'];
  function duo(cls = '', pose) {
    const n = ++uid;
    const pb = pose || POSES[Math.floor(Math.random() * POSES.length)];
    const pg = pose || POSES[Math.floor(Math.random() * POSES.length)];
    return `<svg class="mascots ${cls}" viewBox="0 0 360 250" role="img" aria-label="加油角色阿澄和莓莓">${defs(n)}
      ${sparkle(180, 40, 1.1, '#ffd24d', 'mfly')}${sparkle(160, 76, .6, '#ff9cc6', 'mfly f2')}${sparkle(202, 70, .7, '#7fe0d0', 'mfly f3')}
      ${heart(180, 104, .7, '#ff5d84', 'mfly f2')}
      ${boy(104, n, pb)}${girl(256, n, pg)}
    </svg>`;
  }

  window.MASCOTS = {duo, POSES, names: ['阿澄', '莓莓']};
})();
