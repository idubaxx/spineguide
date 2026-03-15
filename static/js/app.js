const SAMPLE_REPORT = `EXAMINATION: MRI Lumbar Spine without contrast
CLINICAL INDICATION: Low back pain radiating to left leg

FINDINGS:
L3-L4: Mild disc bulge with no significant spinal canal or foraminal stenosis.

L4-L5: Broad-based disc herniation with moderate bilateral neural foraminal narrowing. There is moderate compression of the exiting L5 nerve roots bilaterally, left greater than right. Mild facet arthropathy is noted.

L5-S1: Severe disc degeneration with loss of disc height. Large left paracentral disc extrusion contacting and displacing the left S1 nerve root. Severe left neural foraminal stenosis. Moderate right neural foraminal stenosis.

T12-L1: Mild disc bulge without significant stenosis.

IMPRESSION:
1. Severe degenerative disc disease at L5-S1 with large left paracentral disc extrusion and severe left S1 nerve root compression.
2. Moderate disc herniation at L4-L5 with bilateral foraminal stenosis and nerve root compression.
3. Mild disc bulge at L3-L4 without significant stenosis.
4. Mild disc bulge at T12-L1 without stenosis.`;

const reportInput = document.getElementById('reportInput');
const analyzeBtn = document.getElementById('analyzeBtn');
const loadSampleBtn = document.getElementById('loadSample');
const inputSection = document.getElementById('inputSection');
const resultsSection = document.getElementById('resultsSection');
const loadingOverlay = document.getElementById('loadingOverlay');
const backBtn = document.getElementById('backBtn');
const tooltip = document.getElementById('termTooltip');

buildPreviewSpine(document.getElementById('spinePreviewSvg'));

reportInput.addEventListener('input', () => {
  const len = reportInput.value.length;
  document.getElementById('charHint').textContent = len > 0 ? `${len} characters` : 'Paste your report above';
});

loadSampleBtn.addEventListener('click', () => {
  reportInput.value = SAMPLE_REPORT;
  document.getElementById('charHint').textContent = `${SAMPLE_REPORT.length} characters`;
});

backBtn.addEventListener('click', () => {
  resultsSection.style.display = 'none';
  inputSection.style.display = 'grid';
});

let tooltipTimeout;
function showTooltip(e, html) {
  clearTimeout(tooltipTimeout);
  tooltip.innerHTML = html;
  tooltip.style.display = 'block';
  positionTooltip(e);
}
function positionTooltip(e) {
  const x = e.clientX + 14, y = e.clientY - 10;
  const tw = tooltip.offsetWidth, th = tooltip.offsetHeight;
  tooltip.style.left = (x + tw > window.innerWidth ? x - tw - 28 : x) + 'px';
  tooltip.style.top = (y + th > window.innerHeight ? y - th : y) + 'px';
}
function hideTooltip() {
  tooltipTimeout = setTimeout(() => tooltip.style.display = 'none', 120);
}
document.addEventListener('mousemove', (e) => {
  if (tooltip.style.display === 'block') positionTooltip(e);
});

function handleSpineHover(e, levelId, data) {
  if (!e) { hideTooltip(); return; }
  if (!data) return;
  showTooltip(e, `<strong>${levelId}</strong> <span style="color:var(--${data.severity});text-transform:uppercase;font-size:0.7rem;">${data.severity}</span><br/><span style="opacity:0.85;font-size:0.8rem;">${data.finding || ''}</span>`);
}

analyzeBtn.addEventListener('click', async () => {
  const report = reportInput.value.trim();
  if (!report) {
    reportInput.style.borderColor = 'var(--severe)';
    setTimeout(() => reportInput.style.borderColor = '', 1500);
    return;
  }
  inputSection.style.display = 'none';
  loadingOverlay.style.display = 'flex';
  try {
    const res = await fetch('/analyze', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ report })
    });
    const data = await res.json();
    if (data.error) { alert('Error: ' + data.error); inputSection.style.display = 'grid'; return; }
    renderResults(data);
  } catch (err) {
    alert('Network error: ' + err.message);
    inputSection.style.display = 'grid';
  } finally {
    loadingOverlay.style.display = 'none';
  }
});

function renderResults(data) {
  document.getElementById('summaryText').textContent = data.summary || '';
  const kfl = document.getElementById('keyFindingsList');
  kfl.innerHTML = '';
  (data.key_findings || []).forEach(f => {
    const li = document.createElement('li'); li.textContent = f; kfl.appendChild(li);
  });
  const ll = document.getElementById('levelsList');
  ll.innerHTML = '';
  (data.affected_levels || []).forEach(item => {
    const div = document.createElement('div');
    div.className = 'level-item';
    const severity = item.severity || 'normal';
    div.innerHTML = `<span class="level-badge ${severity}">${item.level}</span><div class="level-info"><strong>${(item.structures||[]).join(', ')}</strong><p>${item.finding||''}</p></div>`;
    ll.appendChild(div);
  });
  if (!data.affected_levels || !data.affected_levels.length) document.getElementById('levelsCard').style.display = 'none';
  const sw = document.getElementById('sectionsWrap');
  sw.innerHTML = '';
  (data.sections || []).forEach(sec => {
    const card = document.createElement('div');
    card.className = 'section-card';
    let termsHTML = '';
    if (sec.medical_terms && sec.medical_terms.length) {
      termsHTML = `<div style="margin-top:10px;display:flex;flex-wrap:wrap;gap:6px;align-items:center;"><span style="font-size:0.75rem;color:var(--text-muted);margin-right:4px;">Terms:</span>${sec.medical_terms.map(t=>`<span class="term-chip" data-def="${escapeAttr(t.definition)}">${t.term}</span>`).join('')}</div>`;
    }
    card.innerHTML = `<h3>${sec.title||'Section'}</h3><p>${sec.plain_text||''}</p>${termsHTML}`;
    sw.appendChild(card);
  });
  document.getElementById('recommendationsText').textContent = data.recommendations || '';
  buildSpine(document.getElementById('spineDiagram'), data.affected_levels || [], handleSpineHover);
  document.querySelectorAll('.term-chip').forEach(chip => {
    chip.addEventListener('mouseenter', (e) => showTooltip(e, `<em style="color:var(--gold-light)">${chip.textContent}</em><br/><span style="font-size:0.8rem;opacity:0.9;">${chip.getAttribute('data-def')}</span>`));
    chip.addEventListener('mouseleave', hideTooltip);
  });
  resultsSection.style.display = 'block';
  resultsSection.scrollIntoView({ behavior: 'smooth' });
}

function escapeAttr(str) {
  return (str||'').replace(/"/g,'&quot;').replace(/'/g,'&#39;');
}
