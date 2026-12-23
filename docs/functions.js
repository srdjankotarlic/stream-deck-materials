(() => {
  const $ = (id) => document.getElementById(id), S = [...document.querySelectorAll('section[data-p]')]; let on = '';
  const show = () => { const q = $('q').value.toLowerCase().split(/\s+/).filter(Boolean); let any = false;
    for (const s of S) { let n = 0; for (const g of s.querySelectorAll('.grp')) { let m = 0; const head = (s.dataset.p + ' ' + g.firstChild.textContent).toLowerCase(); for (const f of g.querySelectorAll('.f')) { const ok = (!on || on === s.dataset.p) && q.every((w) => (head + ' ' + f.textContent.toLowerCase()).includes(w)); f.hidden = !ok; f.style.display = ok ? '' : 'none'; m += ok; } g.hidden = !m; n += m; } s.hidden = !n; any ||= n > 0; } $('none').hidden = any;
    for (const b of $('t').children) b.setAttribute('aria-pressed', b.dataset.k === on); };
  for (const [k, n] of [['', 'All'], ...S.map((s) => [s.dataset.p, s.querySelector('h2').textContent])]) { const b = document.createElement('button'); b.textContent = n; b.dataset.k = k; b.onclick = () => { on = k; show(); scrollTo(0, 0); }; $('t').append(b); }
  $('q').oninput = show; show();
})();
