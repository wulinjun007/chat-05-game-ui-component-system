(function(){
const R = window.GUIRules; const $ = s => document.querySelector(s);
const SLOT = ['btn-icon','skill-slot','item-slot','avatar','badge','progress-ring','spinner','toggle'];
const CARD = ['reward-card','quest-item','modal','confirm','toast','tooltip'];
const DEF = { zh:'领取奖励', en:'Claim reward', de:'Claim reward', ar:'Claim reward', pseudo:'Claim reward' };
const sel = $('#c-comp');
const cats = {}; R.COMPONENTS.forEach(c => (cats[c.cat] = cats[c.cat] || []).push(c));
sel.innerHTML = Object.entries(cats).map(([k, list]) => '<optgroup label="' + k + '">' + list.map(c => '<option value="' + c.id + '">' + c.name + '（' + c.id + '）</option>').join('') + '</optgroup>').join('');
sel.value = 'reward-card';
const box = $('#c-states');
box.innerHTML = R.STATES.map(s => '<label data-s="' + s.id + '"><input type="checkbox" value="' + s.id + '">' + s.zh + '</label>').join('');
const lang = $('#c-lang'), label = $('#c-label'), dl = $('#c-deadline');
let userEdited = false;
label.addEventListener('input', () => { userEdited = true; run(); });
lang.addEventListener('change', () => { if (!userEdited) label.value = DEF[lang.value]; run(); });
[sel, dl].forEach(e => e.addEventListener('change', run));
box.addEventListener('change', run);
label.value = DEF.zh;
function picked() { return [...box.querySelectorAll('input:checked')].map(i => i.value); }
function opts() { const now = Date.now(); const v = dl.value; return { label: label.value, lang: lang.value, now, deadline: v === 'none' ? null : v === 'past' ? now - 1000 : now + (2 * 3600 + 15 * 60 + 9) * 1000 }; }
function esc(s) { return String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c])); }
function render(c, st, o) {
  const kind = SLOT.includes(c.id) ? 'slot' : CARD.includes(c.id) ? 'card' : 'bar';
  const cls = ['gc', kind === 'slot' ? 'slot' : kind === 'card' ? 'card' : '', c.id === 'btn-primary' ? 'primary' : ''].concat(st.map(s => 's-' + s)).join(' ');
  let inner = '';
  const L = R.LANG[o.lang] || R.LANG.en; const base = R.textWidth(o.label, o.lang === 'zh' ? 'zh' : 'en'); const extra = L.cjk ? 0 : Math.round(base * (L.f - 1));
  const lbl = '<span class="lbl" style="--mw:' + (c.maxW - 32) + 'px">' + esc(o.label) + (extra > 0 ? '<span class="ghost" style="width:' + extra + 'px" title="译文预计多出的长度"></span>' : '') + '</span>';
  if (st.includes('empty')) inner = '<span class="empty">' + (kind === 'slot' ? '—' : '暂无内容') + '</span>';
  else if (kind === 'slot') inner = st.includes('loading') ? '<span class="spin"></span>' : '<span class="ico" style="width:48px;height:48px;border-radius:10px"></span>';
  else if (kind === 'card') inner = '<span style="display:flex;gap:8px;align-items:center"><span class="ico"></span>' + lbl + '</span><span style="font:400 12px var(--sans);color:var(--g-mu)">×120 金币</span>' + (st.includes('loading') ? '<span class="spin"></span>' : '');
  else inner = (st.includes('loading') ? '<span class="spin"></span>' : '<span class="ico"></span>') + lbl;
  if (st.includes('error')) inner += '<span class="retry">重试</span>';
  if (st.includes('redDot')) inner += '<span class="dot"></span>';
  if (st.includes('limited')) inner += '<span class="timer">' + (o.deadline && o.deadline > o.now ? '02:15:09' : '已结束') + '</span>';
  const w = kind === 'bar' ? ' style="max-width:' + c.maxW + 'px' + (lang.value === 'ar' ? ';direction:rtl' : '') + '"' : (lang.value === 'ar' ? ' style="direction:rtl"' : '');
  return '<div class="' + cls + '"' + w + '>' + inner + '</div>';
}
function run() {
  const c = R.COMPONENTS.find(x => x.id === sel.value);
  box.querySelectorAll('label').forEach(l => l.classList.toggle('na', !c.states.includes(l.dataset.s)));
  const st = picked(), o = opts();
  const r = R.check(c.id, st, o);
  $('#c-stage').innerHTML = '<div class="comp-holder">' + render(c, st, o) + '</div>';
  const zh = k => k === 'default' ? '默认' : R.STATES.find(s => s.id === k).zh;
  $('#c-verdict').className = 'verdict' + (r.ok ? '' : ' bad');
  $('#c-verdict').textContent = r.ok ? '通过 · 主视觉：' + zh(r.primary) : '拦截 · ' + r.issues.filter(i => i.level === 'error').length + ' 处冲突';
  $('#c-iss').innerHTML = r.issues.length ? r.issues.map(i => '<li class="' + i.level + '"><b>' + i.id + '</b>' + esc(i.text) + '</li>').join('') : '<li class="ok">没有冲突。叠加层：' + (r.layers.length ? r.layers.map(zh).join(' / ') : '无') + '</li>';
  const ac = R.acceptance(c.id, st, o); $('#c-ac').innerHTML = ac.map(a => '<li>' + esc(a) + '</li>').join('');
  $('#c-meta').textContent = c.name + ' · ' + c.cat + ' · 最大宽 ' + c.maxW + 'px · 内容：' + c.content.join(', ') + (r.overflow ? ' · 文案 ' + r.overflow.width + '/' + r.overflow.room + 'px' : '');
  fit();
  window.__last = { component: c.id, states: st, lang: o.lang, label: o.label, result: { ok: r.ok, primary: r.primary, issues: r.issues.map(i => i.id) }, acceptance: ac };
}
$('#c-copy').onclick = () => { const t = window.__last.acceptance.join('\n'); (navigator.clipboard ? navigator.clipboard.writeText(t) : Promise.reject()).then(() => flash('#c-copy', '已复制'), () => flash('#c-copy', '复制失败，请手选')); };
$('#c-json').onclick = () => { const b = new Blob([JSON.stringify(window.__last, null, 2)], { type: 'application/json' }); const a = document.createElement('a'); a.href = URL.createObjectURL(b); a.download = window.__last.component + '.spec.json'; a.click(); };
$('#c-reset').onclick = () => { box.querySelectorAll('input').forEach(i => i.checked = false); run(); };
document.querySelectorAll('[data-preset]').forEach(b => b.onclick = () => { const [comp, sts] = b.dataset.preset.split(':'); sel.value = comp; box.querySelectorAll('input').forEach(i => i.checked = sts.split(',').includes(i.value)); run(); });
function flash(s, t) { const b = $(s), o = b.textContent; b.textContent = t; setTimeout(() => b.textContent = o, 1400); }
const sp = $('#c-sp');
function spRun() { const list = sp.value.split(/[,，\s]+/).filter(Boolean).map(Number); $('#c-sp-out').innerHTML = R.checkSpacing(list).map(x => '<span class="' + (x.ok ? '' : 'no') + '">' + x.v + (x.ok ? ' ✓' : ' ✗') + '</span>').join(''); }
sp.addEventListener('input', spRun); spRun();
function fit() { const st = $('#c-stage'); st.style.setProperty('--k', (st.clientWidth / 1280).toFixed(3)); document.querySelector('.comp-holder') && document.querySelector('.comp-holder').style.setProperty('--k', (st.clientWidth / 1280 * 2).toFixed(3)); }
window.addEventListener('resize', () => { fit(); });
run();
})();
