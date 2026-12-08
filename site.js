// unit page: chapter lists seek their video and follow it; the answers open on a button; papers zoom.
(() => {
  const $ = s => document.querySelector(s);
  const mmss = s => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`;
  for (const box of document.querySelectorAll('[data-player]')) {
    const v = box.querySelector('video'), list = box.querySelector('.chap'), now = box.querySelector('.bar i');
    const items = [...list.children].map(li => ({ li, start: +li.dataset.start, dur: +li.dataset.dur, q: li.dataset.q }));
    const total = +box.dataset.dur;
    const tick = () => {
      const t = v.currentTime || 0; let cur = 0;
      items.forEach((c, k) => { if (t >= c.start - 0.05) cur = k; });
      items.forEach((c, k) => {
        c.li.classList.toggle('on', k === cur);
        c.li.querySelector('.meter span').style.width = `${Math.max(0, Math.min(1, (t - c.start) / c.dur)) * 100}%`;
      });
      now.textContent = `${items[cur].q}　${mmss(t)} / ${mmss(total)}`;
    };
    list.addEventListener('click', e => {
      const b = e.target.closest('button'); if (!b) return;
      v.currentTime = +b.closest('li').dataset.start; v.play().catch(() => {});
    });
    v.addEventListener('timeupdate', tick); v.addEventListener('seeked', tick); tick();
  }
  const ab = $('#ans-btn');
  if (ab) ab.addEventListener('click', () => {
    const a = $('#ans'); a.hidden = !a.hidden;
    ab.textContent = a.hidden ? '答えを見る' : '答えを隠す'; ab.setAttribute('aria-expanded', String(!a.hidden));
  });
  const dlg = $('#zoom');
  const zoom = f => { $('#zoom-img').src = f.dataset.src; $('#zoom-img').alt = f.querySelector('img').alt; try { dlg.showModal(); } catch (e) { dlg.setAttribute('open', ''); } };
  document.addEventListener('click', e => { const f = e.target.closest('.pg'); if (f) zoom(f); });
  document.addEventListener('keydown', e => { const f = e.target.closest && e.target.closest('.pg'); if (f && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); zoom(f); } });
  if (dlg) {
    $('#zoom-x').addEventListener('click', () => dlg.close());
    dlg.addEventListener('click', e => { if (e.target === dlg) dlg.close(); });
  }
})();
