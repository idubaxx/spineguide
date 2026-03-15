const SPINE_DATA = {
  levels: [
    { id: 'C1', label: 'C1', x: 42, y: 14,  w: 76, h: 14, region: 'cervical' },
    { id: 'C2', label: 'C2', x: 42, y: 32,  w: 74, h: 15, region: 'cervical' },
    { id: 'C3', label: 'C3', x: 42, y: 52,  w: 73, h: 14, region: 'cervical' },
    { id: 'C4', label: 'C4', x: 42, y: 70,  w: 73, h: 14, region: 'cervical' },
    { id: 'C5', label: 'C5', x: 42, y: 88,  w: 73, h: 14, region: 'cervical' },
    { id: 'C6', label: 'C6', x: 42, y: 106, w: 73, h: 14, region: 'cervical' },
    { id: 'C7', label: 'C7', x: 42, y: 124, w: 73, h: 14, region: 'cervical' },
    { id: 'T1', label: 'T1', x: 38, y: 146, w: 80, h: 15, region: 'thoracic' },
    { id: 'T2', label: 'T2', x: 38, y: 165, w: 80, h: 15, region: 'thoracic' },
    { id: 'T3', label: 'T3', x: 37, y: 184, w: 82, h: 15, region: 'thoracic' },
    { id: 'T4', label: 'T4', x: 37, y: 203, w: 82, h: 15, region: 'thoracic' },
    { id: 'T5', label: 'T5', x: 36, y: 222, w: 84, h: 15, region: 'thoracic' },
    { id: 'T6', label: 'T6', x: 36, y: 241, w: 84, h: 15, region: 'thoracic' },
    { id: 'T7', label: 'T7', x: 36, y: 260, w: 84, h: 15, region: 'thoracic' },
    { id: 'T8', label: 'T8', x: 35, y: 279, w: 86, h: 15, region: 'thoracic' },
    { id: 'T9', label: 'T9', x: 35, y: 298, w: 86, h: 15, region: 'thoracic' },
    { id: 'T10', label: 'T10', x: 34, y: 317, w: 88, h: 15, region: 'thoracic' },
    { id: 'T11', label: 'T11', x: 33, y: 336, w: 90, h: 15, region: 'thoracic' },
    { id: 'T12', label: 'T12', x: 32, y: 355, w: 92, h: 15, region: 'thoracic' },
    { id: 'L1', label: 'L1', x: 28, y: 378, w: 100, h: 18, region: 'lumbar' },
    { id: 'L2', label: 'L2', x: 26, y: 400, w: 104, h: 18, region: 'lumbar' },
    { id: 'L3', label: 'L3', x: 24, y: 422, w: 108, h: 18, region: 'lumbar' },
    { id: 'L4', label: 'L4', x: 22, y: 444, w: 112, h: 18, region: 'lumbar' },
    { id: 'L5', label: 'L5', x: 20, y: 466, w: 116, h: 18, region: 'lumbar' },
    { id: 'S1', label: 'S1', x: 18, y: 490, w: 120, h: 22, region: 'sacral' },
  ],
  discs: [
    { id: 'C2-C3',   x: 46, y: 47,  w: 66, h: 5 },
    { id: 'C3-C4',   x: 46, y: 65,  w: 66, h: 5 },
    { id: 'C4-C5',   x: 46, y: 83,  w: 66, h: 5 },
    { id: 'C5-C6',   x: 46, y: 101, w: 66, h: 5 },
    { id: 'C6-C7',   x: 46, y: 119, w: 66, h: 5 },
    { id: 'C7-T1',   x: 44, y: 138, w: 68, h: 5 },
    { id: 'T1-T2',   x: 41, y: 161, w: 74, h: 4 },
    { id: 'T2-T3',   x: 40, y: 179, w: 76, h: 5 },
    { id: 'T3-T4',   x: 40, y: 199, w: 76, h: 4 },
    { id: 'T4-T5',   x: 39, y: 218, w: 78, h: 4 },
    { id: 'T5-T6',   x: 39, y: 237, w: 78, h: 4 },
    { id: 'T6-T7',   x: 38, y: 256, w: 80, h: 4 },
    { id: 'T7-T8',   x: 38, y: 275, w: 80, h: 4 },
    { id: 'T8-T9',   x: 37, y: 294, w: 82, h: 4 },
    { id: 'T9-T10',  x: 37, y: 313, w: 82, h: 4 },
    { id: 'T10-T11', x: 36, y: 332, w: 84, h: 4 },
    { id: 'T11-T12', x: 35, y: 351, w: 86, h: 4 },
    { id: 'T12-L1',  x: 33, y: 373, w: 90, h: 5 },
    { id: 'L1-L2',   x: 29, y: 396, w: 98, h: 4 },
    { id: 'L2-L3',   x: 27, y: 418, w: 102, h: 4 },
    { id: 'L3-L4',   x: 25, y: 440, w: 106, h: 4 },
    { id: 'L4-L5',   x: 23, y: 462, w: 110, h: 4 },
    { id: 'L5-S1',   x: 21, y: 484, w: 114, h: 6 },
  ]
};

const SEVERITY_COLORS = { normal:'#2a4060', mild:'#2a7a52', moderate:'#a06820', severe:'#8a2020' };
const SEVERITY_STROKE = { normal:'#3a5068', mild:'#4CAF7D', moderate:'#F5A623', severe:'#E84040' };
const DISC_COLORS = { normal:'#1e3550', mild:'#1e5a3a', moderate:'#7a5010', severe:'#6a1818' };

function buildSpine(svgEl, affectedLevels, onHover) {
  svgEl.innerHTML = '';
  const lookup = {};
  (affectedLevels || []).forEach(item => {
    lookup[item.level.toUpperCase().trim()] = item;
  });
  const ns = 'http://www.w3.org/2000/svg';

  SPINE_DATA.discs.forEach(disc => {
    const severity = lookup[disc.id]?.severity || 'normal';
    const rect = document.createElementNS(ns, 'rect');
    rect.setAttribute('x', disc.x); rect.setAttribute('y', disc.y);
    rect.setAttribute('width', disc.w); rect.setAttribute('height', disc.h);
    rect.setAttribute('rx', '2');
    rect.setAttribute('fill', DISC_COLORS[severity] || DISC_COLORS.normal);
    rect.setAttribute('class', 'disc');
    rect.setAttribute('data-level', disc.id);
    if (severity !== 'normal' && onHover) {
      rect.style.cursor = 'pointer';
      rect.addEventListener('mouseenter', (e) => onHover(e, disc.id, lookup[disc.id]));
      rect.addEventListener('mouseleave', () => onHover(null));
    }
    svgEl.appendChild(rect);
  });

  SPINE_DATA.levels.forEach(v => {
    const severity = lookup[v.id]?.severity || 'normal';
    const isAffected = severity !== 'normal';
    const g = document.createElementNS(ns, 'g');
    const rect = document.createElementNS(ns, 'rect');
    rect.setAttribute('x', v.x); rect.setAttribute('y', v.y);
    rect.setAttribute('width', v.w); rect.setAttribute('height', v.h);
    rect.setAttribute('rx', '3');
    rect.setAttribute('fill', SEVERITY_COLORS[severity] || SEVERITY_COLORS.normal);
    rect.setAttribute('stroke', SEVERITY_STROKE[severity] || SEVERITY_STROKE.normal);
    rect.setAttribute('stroke-width', isAffected ? '1.5' : '0.5');
    rect.setAttribute('class', 'vertebra');
    g.appendChild(rect);
    const text = document.createElementNS(ns, 'text');
    text.setAttribute('x', v.x + v.w / 2); text.setAttribute('y', v.y + v.h / 2 + 4);
    text.setAttribute('text-anchor', 'middle');
    text.setAttribute('fill', isAffected ? '#ffffff' : 'rgba(255,255,255,0.35)');
    text.setAttribute('font-size', v.region === 'lumbar' ? '8' : '7');
    text.setAttribute('font-family', 'DM Sans, sans-serif');
    text.setAttribute('font-weight', isAffected ? '500' : '300');
    text.textContent = v.label;
    g.appendChild(text);
    if (onHover && isAffected) {
      g.style.cursor = 'pointer';
      g.addEventListener('mouseenter', (e) => onHover(e, v.id, lookup[v.id]));
      g.addEventListener('mouseleave', () => onHover(null));
    }
    svgEl.appendChild(g);
  });
}

function buildPreviewSpine(svgEl) { buildSpine(svgEl, [], null); }
