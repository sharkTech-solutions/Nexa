const $ = (s, c = document) => c.querySelector(s);
const $$ = (s, c = document) => [...c.querySelectorAll(s)];
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const fine = matchMedia('(pointer: fine)').matches && innerWidth > 960;

/* Links de WhatsApp (cada botão leva sua própria mensagem) */
const PHONE = '5522988353084';
const waUrl = text => `https://wa.me/${PHONE}?text=${encodeURIComponent(text)}`;
$$('[data-wa]').forEach(a => { a.href = waUrl(a.dataset.wa); a.target = '_blank'; a.rel = 'noopener'; });

/* Escolha do serviço no contato */
const contactBtn = $('#contact-wa');
$$('.choice').forEach(btn => btn.addEventListener('click', () => {
  $$('.choice').forEach(b => b.setAttribute('aria-pressed', String(b === btn)));
  contactBtn.href = waUrl(btn.dataset.choice);
}));

/* Ano no rodapé */
const year = $('#year'); if (year) year.textContent = new Date().getFullYear();

/* Header + barra de progresso */
const header = $('#header'), progress = $('#progress');
function onScroll() {
  header.classList.toggle('is-scrolled', scrollY > 12);
  const max = document.documentElement.scrollHeight - innerHeight;
  progress.style.setProperty('--p', max > 0 ? scrollY / max : 0);
  const ph = $('.phone');
  if (ph && !reduce) {
    const r = ph.parentElement.getBoundingClientRect();
    const t = Math.max(-1, Math.min(1, (r.top + r.height / 2 - innerHeight / 2) / innerHeight));
    ph.style.translate = `0 ${t * -40}px`;
  }
}
onScroll(); addEventListener('scroll', onScroll, { passive: true });

/* Títulos: palavras sobem uma a uma */
function splitWords(el) {
  let n = 0;
  (function walk(node) {
    [...node.childNodes].forEach(ch => {
      if (ch.nodeType === 3) {
        const frag = document.createDocumentFragment();
        ch.textContent.split(/(\s+)/).forEach(part => {
          if (!part.trim()) { frag.append(part); return; }
          const w = document.createElement('span'); w.className = 'word';
          const i = document.createElement('i'); i.style.setProperty('--i', n++); i.textContent = part;
          w.append(i); frag.append(w);
        });
        ch.replaceWith(frag);
      } else if (ch.nodeType === 1) walk(ch);
    });
  })(el);
}
if (!reduce) $$('.h2').forEach(splitWords);

/* Aparecer ao rolar */
const io = new IntersectionObserver(es => es.forEach(e => {
  if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
}), { threshold: .12 });
$$('.reveal').forEach(el => io.observe(el));

/* Frase "Seu cliente procura, olha e chama." */
const words = $$('#flow span'); let wi = 0;
if (words.length) setInterval(() => { words.forEach((w, n) => w.classList.toggle('on', n <= wi)); wi = (wi + 1) % (words.length + 3); }, 600);

/* Efeito de letras embaralhadas nos rótulos */
const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789/<>_';
function scramble(el) {
  const final = el.dataset.text; let f = 0; const total = 18;
  const t = setInterval(() => {
    el.textContent = [...final].map((c, i) => c === ' ' ? ' ' : (i < f / total * final.length ? c : chars[Math.random() * chars.length | 0])).join('');
    if (++f > total) { el.textContent = final; clearInterval(t); }
  }, 40);
}
if (!reduce) $$('.eyebrow').forEach(el => {
  el.dataset.text = el.textContent; el.dataset.scramble = '';
  const o = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { scramble(el); o.disconnect(); } }));
  o.observe(el);
});

/* Rede de partículas no topo (reage ao mouse) */
(function net() {
  const cv = $('#net'); if (!cv || reduce) return;
  const ctx = cv.getContext('2d'); let W, H, pts = [], mouse = { x: -999, y: -999 }, running = true;
  const dpr = Math.min(devicePixelRatio || 1, 2);
  function size() {
    const r = cv.getBoundingClientRect(); W = r.width; H = r.height;
    cv.width = W * dpr; cv.height = H * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const n = Math.round(Math.min(110, W * H / 14000));
    pts = Array.from({ length: n }, () => ({ x: Math.random() * W, y: Math.random() * H, vx: (Math.random() - .5) * .35, vy: (Math.random() - .5) * .35 }));
  }
  size(); addEventListener('resize', size);
  cv.parentElement.addEventListener('pointermove', e => { const r = cv.getBoundingClientRect(); mouse.x = e.clientX - r.left; mouse.y = e.clientY - r.top; });
  cv.parentElement.addEventListener('pointerleave', () => { mouse.x = mouse.y = -999; });
  new IntersectionObserver(es => { const was = running; running = es[0].isIntersecting; if (running && !was) frame(); }).observe(cv);
  function frame() {
    if (!running) return;
    ctx.clearRect(0, 0, W, H);
    for (const p of pts) {
      p.x += p.vx; p.y += p.vy;
      if (p.x < 0 || p.x > W) p.vx *= -1; if (p.y < 0 || p.y > H) p.vy *= -1;
      const dx = p.x - mouse.x, dy = p.y - mouse.y, d = Math.hypot(dx, dy);
      if (d < 140 && d > 0) { p.x += dx / d * 1.6; p.y += dy / d * 1.6; }
    }
    for (let i = 0; i < pts.length; i++) {
      const a = pts[i];
      for (let j = i + 1; j < pts.length; j++) {
        const b = pts[j], d = Math.hypot(a.x - b.x, a.y - b.y);
        if (d < 130) { ctx.strokeStyle = `rgba(56,189,248,${(1 - d / 130) * .28})`; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke(); }
      }
      const dm = Math.hypot(a.x - mouse.x, a.y - mouse.y);
      if (dm < 190) { ctx.strokeStyle = `rgba(0,102,255,${(1 - dm / 190) * .7})`; ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(mouse.x, mouse.y); ctx.stroke(); }
      ctx.fillStyle = 'rgba(103,232,249,.75)'; ctx.beginPath(); ctx.arc(a.x, a.y, 1.5, 0, 6.283); ctx.fill();
    }
    requestAnimationFrame(frame);
  }
  frame();
})();

if (fine && !reduce) {
  /* Cursor + luz */
  const glow = $('#glow'), dot = $('#dot'); let gx = innerWidth / 2, gy = innerHeight / 2, mx = gx, my = gy;
  document.body.classList.add('has-cursor');
  addEventListener('pointermove', e => { mx = e.clientX; my = e.clientY; glow.classList.add('on'); dot.classList.add('on'); });
  document.addEventListener('pointerleave', () => { glow.classList.remove('on'); dot.classList.remove('on'); });
  (function loop() {
    gx += (mx - gx) * .08; gy += (my - gy) * .08;
    glow.style.transform = `translate(${gx}px,${gy}px)`;
    dot.style.transform = `translate(${mx}px,${my}px)`;
    requestAnimationFrame(loop);
  })();
  $$('a,button,summary,.mock-list li').forEach(el => {
    el.addEventListener('pointerenter', () => dot.classList.add('hover'));
    el.addEventListener('pointerleave', () => dot.classList.remove('hover'));
  });

  /* Botões magnéticos */
  $$('.btn').forEach(b => {
    b.addEventListener('pointermove', e => {
      const r = b.getBoundingClientRect();
      b.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * .22}px,${(e.clientY - r.top - r.height / 2) * .35}px)`;
    });
    b.addEventListener('pointerleave', () => { b.style.transform = ''; });
  });

  /* Palco 3D do topo segue o mouse */
  const stage = $('#stage'), inner = $('#stage-inner');
  stage.addEventListener('pointermove', e => {
    const r = stage.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
    inner.style.setProperty('--ry', (x * 16) + 'deg');
    inner.style.setProperty('--rx', (6 - y * 12) + 'deg');
  });
  stage.addEventListener('pointerleave', () => { inner.style.setProperty('--ry', '0deg'); inner.style.setProperty('--rx', '6deg'); });

  /* Cards inclinam em 3D */
  $$('.card').forEach(card => {
    card.addEventListener('pointermove', e => {
      const r = card.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
      card.classList.add('is-tilting');
      card.style.setProperty('--ty', (x * 6) + 'deg'); card.style.setProperty('--tx', (-y * 6) + 'deg');
    });
    card.addEventListener('pointerleave', () => { card.classList.remove('is-tilting'); card.style.setProperty('--tx', '0deg'); card.style.setProperty('--ty', '0deg'); });
  });
}

/* Luz que segue o dedo/mouse nos cards */
$$('.card').forEach(card => card.addEventListener('pointermove', e => {
  const r = card.getBoundingClientRect();
  card.style.setProperty('--mx', (e.clientX - r.left) + 'px'); card.style.setProperty('--my', (e.clientY - r.top) + 'px');
}));

/* Itens das listas de exemplo acendem em sequência */
$$('.mock-list').forEach(list => {
  const items = $$('li', list); let k = 0, timer;
  new IntersectionObserver(es => {
    clearInterval(timer);
    if (es[0].isIntersecting) timer = setInterval(() => { items.forEach((li, i) => li.classList.toggle('is-active', i === k)); k = (k + 1) % items.length; }, 1400);
    else items.forEach(li => li.classList.remove('is-active'));
  }).observe(list);
});

/* Depoimento completo */
const modal = $('#quote-modal');
$('#open-quote').addEventListener('click', () => { document.body.classList.remove('has-cursor'); modal.showModal(); });
modal.addEventListener('close', () => { if (fine && !reduce) document.body.classList.add('has-cursor'); });
$('#close-quote').addEventListener('click', () => modal.close());
modal.addEventListener('click', e => { if (e.target === modal) modal.close(); });
