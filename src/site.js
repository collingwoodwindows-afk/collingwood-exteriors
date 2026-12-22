/* Collingwood Exteriors: the parts that move. No libraries. */
(() => {
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)], root = document.documentElement, still = matchMedia('(prefers-reduced-motion:reduce)').matches;
  /* ---- menu and phone bar ---- */
  const burger = $('.burger'), sheet = $('#sheet'), mbar = $('#mbar'), ask = $('#ask');
  if (burger) {
    const set = on => { root.classList.toggle('open', on); burger.setAttribute('aria-expanded', on); burger.setAttribute('aria-label', on ? 'Close menu' : 'Open menu'); }; set(false);
    burger.onclick = () => set(!root.classList.contains('open')); sheet.addEventListener('click', e => e.target.closest('a') && set(false)); addEventListener('keydown', e => { if (e.key === 'Escape' && root.classList.contains('open')) { set(false); burger.focus(); } }); matchMedia('(min-width:1081px)').addEventListener('change', m => m.matches && set(false));
  }
  if (mbar) { let last = 0; const f = () => { const y = scrollY, q = ask?.getBoundingClientRect(); mbar.classList.toggle('hide', y < 300 || (y > last && y > 500) || (q && q.top < innerHeight * .75)); last = y; }; addEventListener('scroll', f, { passive: true }); f(); }

  /* ---- before and after: drag the joint ---- */
  $$('[data-pair]').forEach(p => {
    let on = false, v = 50; const put = x => { v = Math.max(3, Math.min(97, x)); p.style.setProperty('--x', v + '%'); p.setAttribute('aria-valuenow', Math.round(v)); p.setAttribute('aria-valuetext', v > 90 ? 'Before' : v < 10 ? 'After' : 'Half and half'); }, at = e => { const r = p.getBoundingClientRect(); put((e.clientX - r.left) / r.width * 100); };
    p.addEventListener('pointerdown', e => { on = true; p.setPointerCapture(e.pointerId); at(e); }); p.addEventListener('pointermove', e => on && at(e)); ['pointerup', 'pointercancel'].forEach(n => p.addEventListener(n, () => on = false));
    p.addEventListener('keydown', e => { const k = { ArrowLeft: -5, ArrowDown: -5, ArrowRight: 5, ArrowUp: 5, Home: -100, End: 100 }[e.key]; if (k) { e.preventDefault(); put(v + k); } });
    if (still || !('IntersectionObserver' in window)) return; const io = new IntersectionObserver(e => { if (!e[0].isIntersecting) return; io.disconnect(); let s; const go = t => { s ??= t; const q = Math.min(1, (t - s) / 1300), z = 1 - Math.pow(1 - q, 3); if (on) return; put(84 - 34 * z); q < 1 && requestAnimationFrame(go); }; requestAnimationFrame(go); }, { threshold: .45 }); io.observe(p);
  });

  /* ---- the walk, laid a stone at a time as you scroll ---- */
  const laid = $('[data-laid]');
  if (laid) {
    const sc = $('.scene .fc', laid), cv = $('canvas', sc), g = cv.getContext('2d'), af = $('.af', sc), li = $$('.when li', laid), date = $('.date', sc), days = ['14 May', 'June', 'July', '24 July'];
    // seeded, so the stones fall in the same place every time
    let sd = 11; const rnd = () => (sd = sd * 16807 % 2147483647) / 2147483647, IW = 1500, IH = 1000, S = [];
    for (let y = -20, r = 0; y < IH + 90; r++) { const h = y < 540 ? 158 : 58 + (y - 540) * .2, w = h * (y < 540 ? 1.3 : 1.9); for (let x = (r % 2 ? -.5 : 0) * w; x < IW + w; x += w) S.push([x + (rnd() - .5) * w * .5, y + h / 2 + (rnd() - .5) * h * .5]); y += h; }
    const cut = (p, a, b, c) => { const o = []; for (let i = 0; i < p.length; i++) { const u = p[(i || p.length) - 1], v = p[i], d = a * u[0] + b * u[1] - c, e = a * v[0] + b * v[1] - c; if ((d < 0) !== (e < 0)) { const t = d / (d - e); o.push([u[0] + (v[0] - u[0]) * t, u[1] + (v[1] - u[1]) * t]); } if (e <= 0) o.push(v); } return o; };
    const cells = S.map(([x, y], i) => { let p = [[-60, -60], [IW + 60, -60], [IW + 60, IH + 60], [-60, IH + 60]]; const gap = y < 540 ? 2.6 : 3.2; S.forEach(([u, v], j) => { if (i === j) return; const dx = u - x, dy = v - y, L = Math.hypot(dx, dy); if (L < 620) p = cut(p, dx, dy, (u * u + v * v - x * x - y * y) / 2 - gap * L); }); return { p, x, y, d: Math.hypot((x - 735) * .8, (y - 590) * 1.25) }; }).filter(c => c.p.length > 2);
    const far = Math.max(...cells.map(c => c.d)); cells.forEach(c => { c.s = Math.min(.8, Math.max(0, c.d / far * .8 + (rnd() - .5) * .09)); }); cells.sort((a, b) => a.s - b.s);
    let W = 0, H = 0, k = 1, ox = 0, oy = 0, done = -1, base = document.createElement('canvas'), bg = base.getContext('2d'), P = -1, ready = false, near = false;
    const size = () => { const r = sc.getBoundingClientRect(), q = Math.min(2, devicePixelRatio || 1); W = cv.width = base.width = Math.round(r.width * q); H = cv.height = base.height = Math.round(r.height * q); k = Math.max(W / IW, H / IH); ox = (W - IW * k) / 2; oy = (H - IH * k) / 2; done = -1; P = -1; };
    const stone = (c, x, dy, sc2, al) => { x.save(); if (al < 1) x.globalAlpha = al; if (dy || sc2 !== 1) { x.translate((ox + c.x * k), (oy + c.y * k) + dy); x.scale(sc2, sc2); x.translate(-(ox + c.x * k), -(oy + c.y * k)); } x.beginPath(); c.p.forEach(([a, b], i) => i ? x.lineTo(ox + a * k, oy + b * k) : x.moveTo(ox + a * k, oy + b * k)); x.closePath(); if (dy) { x.shadowColor = 'rgba(0,0,0,.55)'; x.shadowBlur = 18 * k; x.shadowOffsetY = -dy * .9; x.fillStyle = '#222'; x.fill(); x.shadowColor = 'transparent'; } x.clip(); x.drawImage(af, ox, oy, IW * k, IH * k); x.restore(); };
    const draw = p => {
      if (!ready || !W) return; const q = Math.min(1, Math.max(0, (p - .05) / .8)), full = Math.min(1, Math.max(0, (p - .86) / .1)); if (Math.abs(q - P) < .0004 && !full) return; P = q; let n = 0; while (n < cells.length && q >= cells[n].s + .13) n++;
      if (n < done || done < 0) { bg.clearRect(0, 0, W, H); done = 0; } for (; done < n; done++) stone(cells[done], bg, 0, 1, 1);
      g.clearRect(0, 0, W, H); g.drawImage(base, 0, 0); for (let i = n; i < cells.length && cells[i].s < q; i++) { const t = (q - cells[i].s) / .13, z = 1 - Math.pow(1 - t, 3); stone(cells[i], g, -(1 - z) * 46 * k, 1 + (1 - z) * .05, Math.min(1, t * 5)); }
      if (full) { g.globalAlpha = full; g.drawImage(af, ox, oy, IW * k, IH * k); g.globalAlpha = 1; }
    };
    const step = p => { const s = p < .1 ? 0 : p < .34 ? 1 : p < .8 ? 2 : 3; li.forEach((e, i) => e.classList.toggle('on', i === s)); if (date.textContent !== days[s]) date.textContent = days[s]; };
    const where = () => { const r = laid.getBoundingClientRect(); return Math.min(1, Math.max(0, (-r.top + 70) / (r.height - innerHeight))); }; let t = 0; const tick = () => { t = 0; const p = still ? 1 : where(); step(p); draw(p); }, ping = () => { if (near && !t) t = requestAnimationFrame(tick); };
    if (still) { laid.classList.add('all'); af.style.opacity = 1; li.forEach(e => e.classList.add('on')); date.textContent = '24 July'; cv.remove(); }
    else {
      const start = () => { af.loading = 'eager'; const go = () => { ready = true; size(); tick(); }; af.complete && af.naturalWidth ? go() : af.addEventListener('load', go, { once: true }); };
      new IntersectionObserver(e => { near = e[0].isIntersecting; if (near) { ready || start(); ping(); } }, { rootMargin: '900px 0px' }).observe(laid); addEventListener('scroll', ping, { passive: true }); let z; new ResizeObserver(() => { clearTimeout(z); z = setTimeout(() => { if (ready) { size(); tick(); } }, 80); }).observe(sc);
      li.forEach((e, i) => { e.style.cursor = 'pointer'; e.addEventListener('click', () => { const r = laid.getBoundingClientRect(); scrollTo({ top: scrollY + r.top - 70 + [.02, .2, .55, .97][i] * (r.height - innerHeight), behavior: 'smooth' }); }); });
    }
  }

  /* ---- the form writes the message, you send it ---- */
  const f = $('form[data-ask]');
  if (f) {
    const digits = v => v.replace(/\D/g, '').replace(/^1(?=\d{10})/, ''), tidy = v => { const d = digits(v); return d.length < 10 ? v : `(${d.slice(0, 3)}) ${d.slice(3, 6)}-${d.slice(6, 10)}` + (d.length > 10 ? ' ext ' + d.slice(10) : ''); }, tests = { name: v => !v.trim(), phone: v => digits(v).length < 10, town: v => v.trim().length < 2 };
    const bad = (n, on) => { const i = f.elements[n], w = i.closest('div'), m = $('.err', w); w.classList.toggle('bad', on); i.setAttribute('aria-invalid', on); on ? i.setAttribute('aria-describedby', m.id) : i.removeAttribute('aria-describedby'); return on; };
    Object.keys(tests).forEach(n => { const i = f.elements[n]; i.addEventListener('blur', () => { if (n === 'phone') i.value = tidy(i.value); if (i.value) bad(n, tests[n](i.value)); }); i.addEventListener('input', () => i.closest('div').classList.contains('bad') && bad(n, tests[n](i.value))); });
    f.addEventListener('submit', e => {
      e.preventDefault(); const wrong = Object.keys(tests).filter(n => bad(n, tests[n](f.elements[n].value))); if (wrong.length) return f.elements[wrong[0]].focus(); f.elements.phone.value = tidy(f.elements.phone.value);
      const g = n => f.elements[n].value.trim(), jobs = $$('input[name=job]:checked', f).map(i => i.value), msg = `Hi, it's ${g('name')} in ${g('town')}. ${jobs.length && !(jobs.length === 1 && jobs[0] === 'Not sure yet') ? 'I\'d like you to come and look at: ' + jobs.filter(j => j !== 'Not sure yet').join(', ').toLowerCase() + '.' : 'I\'d like you to come and have a look at something.'}${g('notes') ? ' ' + g('notes') : ''} You can reach me at ${g('phone')}.`;
      const sms = 'sms:+17052206574?&body=' + encodeURIComponent(msg), mail = 'mailto:cullencontracting@gmail.com?subject=' + encodeURIComponent('Site visit, ' + g('town')) + '&body=' + encodeURIComponent(msg), sent = $('.sent', f), touch = matchMedia('(pointer:coarse)').matches;
      $('[data-sms]', f).href = sms; $('[data-mail]', f).href = mail; const c = $('[data-copy]', f); c.onclick = () => navigator.clipboard?.writeText(msg).then(() => { c.textContent = 'Copied'; setTimeout(() => c.textContent = 'Copy it', 2200); }); sent.hidden = false; sent.focus({ preventScroll: true }); sent.scrollIntoView({ block: 'nearest', behavior: still ? 'auto' : 'smooth' }); f.dataset.msg = msg; if (!f.dataset.dry) location.href = touch ? sms : mail;
    });
  }

  /* ---- photos open full size on the table story ---- */
  const hb = $('.hb');
  if (hb) { const d = document.createElement('dialog'); d.className = 'big-ph'; document.body.append(d); d.addEventListener('click', () => d.close()); hb.addEventListener('click', e => { const i = e.target.closest('figure img'); if (!i) return; const q = i.closest('picture')?.querySelector('source'), s = (q && /avif/.test(i.currentSrc) ? q : i).srcset.split(', ').pop().split(' ')[0]; d.innerHTML = ''; const b = new Image(); b.src = s; b.alt = i.alt; const p = document.createElement('p'); p.textContent = $('figcaption', i.closest('figure'))?.textContent || ''; d.append(b, p); d.showModal(); }); }
})();
