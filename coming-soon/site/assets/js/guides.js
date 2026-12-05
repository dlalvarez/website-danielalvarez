// Guías tipográficas de la palabra. Mismo cálculo que mesure() del tablero
// project/Bientot.dc.html: canvas a 300 px, métricas de «H», «x» y «p».

const FS = 300;
const FONT = 'italic 400 ' + FS + 'px "Instrument Serif", Georgia, serif';
let canvas;

export function fontReady() {
  try {
    return document.fonts.load('italic 400 300px "Instrument Serif"', 'Hxp').catch(() => {});
  } catch (e) {
    return Promise.resolve();
  }
}

export function mesure(mot) {
  const fs = FS;
  let m = { w: mot.length * 120, wDot: 50, l: 0, cap: 0.68, xh: 0.44, de: 0.22 };
  try {
    if (!canvas) canvas = document.createElement('canvas');
    const ctx = canvas.getContext('2d');
    ctx.font = FONT;
    const a = ctx.measureText(mot);
    const sans = ctx.measureText(mot.slice(0, -1));
    const H = ctx.measureText('H'), x = ctx.measureText('x'), p = ctx.measureText('p');
    m = {
      w: a.width, wDot: a.width - sans.width, wSans: sans.width, l: a.actualBoundingBoxLeft || 0,
      cap: H.actualBoundingBoxAscent / fs, xh: x.actualBoundingBoxAscent / fs, de: p.actualBoundingBoxDescent / fs
    };
  } catch (e) {}
  if (!m.wSans) m.wSans = m.w - m.wDot;
  const pad = fs * 0.08;
  const tx = pad + Math.max(0, m.l);
  const W = tx + m.w + pad * 2.2;
  const y0 = fs * (m.cap + 0.2);
  const H = y0 + fs * (m.de + 0.14);
  const yCap = y0 - m.cap * fs, yX = y0 - m.xh * fs, yD = y0 + m.de * fs;
  const cx = tx + m.wSans + m.wDot * 0.42, cy = y0 - fs * 0.05, r = fs * 0.11;
  const pc = (v) => (v / H * 100).toFixed(2) + '%';
  return {
    W: W.toFixed(1), H: H.toFixed(1), vb: '0 0 ' + W.toFixed(1) + ' ' + H.toFixed(1), ar: W.toFixed(1) + ' / ' + H.toFixed(1),
    tx: tx.toFixed(1), tEnd: (tx + m.w).toFixed(1), y0: y0.toFixed(1), yCap: yCap.toFixed(1), yX: yX.toFixed(1), yD: yD.toFixed(1),
    cx: cx.toFixed(1), cy: cy.toFixed(1), r: r.toFixed(1),
    pCap: pc(yCap), pX: pc(yX), pBase: pc(y0), pD: pc(yD),
    pNoteL: ((cx + r * 0.8) / W * 100).toFixed(2) + '%', pNoteT: pc(cy + r * 1.1)
  };
}

const set = (el, attrs) => { for (const k in attrs) el.setAttribute(k, attrs[k]); };

// Aplica las medidas al bloque .mot-box. Solo atributos SVG y CSSOM (compatible con CSP sin inline).
export function apply(box, g) {
  const q = (s) => box.querySelector(s);
  box.style.aspectRatio = g.ar;
  box.style.setProperty('--ar', (g.W / g.H).toFixed(4));
  set(q('svg'), { viewBox: g.vb });
  set(q('.g-cap'), { x2: g.W, y1: g.yCap, y2: g.yCap });
  set(q('.g-x'), { x2: g.W, y1: g.yX, y2: g.yX });
  set(q('.g-base'), { x2: g.W, y1: g.y0, y2: g.y0 });
  set(q('.g-desc'), { x2: g.W, y1: g.yD, y2: g.yD });
  set(q('.g-start'), { x1: g.tx, x2: g.tx, y2: g.H });
  set(q('.g-end'), { x1: g.tEnd, x2: g.tEnd, y2: g.H });
  set(q('.mot'), { x: g.tx, y: g.y0 });
  set(q('.g-circle'), { cx: g.cx, cy: g.cy, r: g.r });
  q('.l-cap').style.top = g.pCap;
  q('.l-x').style.top = g.pX;
  q('.l-base').style.top = g.pBase;
  q('.l-desc').style.top = g.pD;
  q('.l-note').style.left = g.pNoteL;
  q('.l-note').style.top = g.pNoteT;
  clampNote(box);
}

// La note ne dépasse jamais le bord droit de la zone de contenu (sinon défilement horizontal en mobile).
export function clampNote(box) {
  const note = box.querySelector('.l-note');
  const root = box.closest('.root') || document.documentElement;
  note.style.translate = '';
  const limit = root.getBoundingClientRect().right - parseFloat(getComputedStyle(root).paddingRight || 0);
  const over = note.getBoundingClientRect().right - limit;
  if (over > 0) note.style.translate = (-Math.ceil(over)) + 'px 0';
}
