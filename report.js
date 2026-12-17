/* 完整报告阅读页：目录、表格滚动容器、阅读进度 */
(function () {
  'use strict';
  const doc = document.getElementById('doc');
  if (!doc) return;

  const headings = Array.from(doc.querySelectorAll('h2'));
  const tocList = document.getElementById('toc-list');
  headings.forEach((h, i) => {
    if (!h.id) h.id = 'sec-' + String(i + 1).padStart(2, '0');
    if (tocList) {
      const li = document.createElement('li');
      const a = document.createElement('a');
      a.href = '#' + h.id;
      a.textContent = h.textContent.trim();
      li.appendChild(a);
      tocList.appendChild(li);
    }
  });

  Array.from(doc.querySelectorAll('table')).forEach(table => {
    if (table.parentElement && table.parentElement.classList.contains('table-wrap')) return;
    const wrap = document.createElement('div');
    wrap.className = 'table-wrap';
    table.parentNode.insertBefore(wrap, table);
    wrap.appendChild(table);
  });

  const bar = document.getElementById('read-progress-bar');
  const links = Array.from(document.querySelectorAll('#toc-list a'));
  let ticking = false;
  function update() {
    ticking = false;
    const y = window.scrollY || document.documentElement.scrollTop || 0;
    const max = document.documentElement.scrollHeight - window.innerHeight;
    if (bar) bar.style.transform = 'scaleX(' + (max > 0 ? Math.min(1, y / max) : 0) + ')';
    let current = null;
    for (const h of headings) {
      if (h.getBoundingClientRect().top <= 130) current = h.id;
    }
    links.forEach(a => a.classList.toggle('is-active', a.getAttribute('href') === '#' + current));
  }
  window.addEventListener('scroll', () => {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(update);
  }, { passive: true });
  update();
})();
