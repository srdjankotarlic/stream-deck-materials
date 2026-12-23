// The deck in the hero: choose a plugin, turn pages, press keys to read what they do
(() => {
  const $ = (id) => document.getElementById(id), sets = [['daily', 'Mixed'], ['forge', 'Forge'], ['papercut', 'Papercut'], ['stitch', 'Stitch'], ['jelly', 'Jelly'], ['flipdot', 'Flipdot']], data = {};
  let on = 'daily', page = 0; const small = matchMedia('(max-width:820px)');
  const load = (k) => (data[k] ||= fetch(`keys/${k}.json`).then((r) => r.json()));
  for (const [k, name] of sets) { const b = document.createElement('button'); b.textContent = name; b.dataset.k = k; b.onclick = () => { on = k; page = 0; draw(); }; $('pick').append(b); }
  async function draw() {
    const k = on, { items } = await load(k), per = small.matches ? 16 : 32, pages = Math.ceil(items.length / per), rows = Math.ceil(items.length / 12); if (k !== on) return;
    page = Math.min(page, pages - 1); $('page').textContent = `${page + 1} / ${pages}`; $('prev').disabled = !page; $('next').disabled = page >= pages - 1;
    for (const b of $('pick').children) b.setAttribute('aria-pressed', b.dataset.k === k);
    $('keys').replaceChildren(...Array.from({ length: per }, (_, i) => {
      const n = page * per + i, x = items[n], b = document.createElement('button'); b.className = 'key'; if (!x) { b.disabled = true; b.setAttribute('aria-hidden', 'true'); return b; }
      b.setAttribute('aria-label', x.n); b.style.cssText = `background-image:url(keys/${k}.webp);background-size:1200% ${rows * 100}%;background-position:${((n % 12) / 11) * 100}% ${rows > 1 ? (Math.floor(n / 12) / (rows - 1)) * 100 : 0}%`;
      const tell = () => { for (const o of $('keys').children) o.removeAttribute('aria-pressed'); b.setAttribute('aria-pressed', 'true'); const t = document.createElement('b'); t.textContent = x.n; $('say').replaceChildren(t, x.t + (x.h ? ' Hold to run.' : '')); };
      b.onclick = tell; return b;
    }));
  }
  $('prev').onclick = () => { page--; draw(); }; $('next').onclick = () => { page++; draw(); }; small.addEventListener('change', draw); draw();
})();
