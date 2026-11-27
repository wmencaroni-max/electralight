const WHATSAPP = '551144257841';

const ACCENT = {
  laser: 'var(--cyan)',
  efeitos: 'var(--magenta)',
  fluidos: 'var(--green)',
  pangolin: 'var(--cyan)',
  l8: 'var(--magenta)',
};
const ICON = { laser: '✦', efeitos: '✺', fluidos: '◉', pangolin: '⌁', l8: '◈' };
const LABEL = { laser: 'Laser', efeitos: 'Efeito especial', fluidos: 'Fluido', pangolin: 'Pangolin', l8: 'L8' };

import { products } from './produtos.js';
import { depoimentos } from './depoimentos.js';

// Fotos salvas em public/images/produtos (origem: site antigo da Electra Light e pangolin.com)
const IMG = import.meta.env.BASE_URL + 'images/produtos/';
const GAL = IMG + 'galeria/';

const waLink = (text) => `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(text)}`;

// ---------- Lista de orçamento (o visitante junta vários produtos e envia de uma vez) ----------
const STORE_KEY = 'electra-orcamento';
let quote = new Set(JSON.parse(localStorage.getItem(STORE_KEY) || '[]'));
const byName = (n) => products.find((p) => p.name === n);
const saveQuote = () => localStorage.setItem(STORE_KEY, JSON.stringify([...quote]));

const ICON_PLUS = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg>';
const ICON_CHECK = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m5 12.5 4.5 4.5L19 7.5"/></svg>';

function addBtn(p) {
  const on = quote.has(p.name);
  return `<button class="add${on ? ' on' : ''}" type="button" data-add="${p.name}" aria-pressed="${on}"
            aria-label="${on ? 'Remover' : 'Adicionar'} ${p.name} ${on ? 'da' : 'à'} lista de orçamento">
            <span class="add-icon">${on ? ICON_CHECK : ICON_PLUS}</span>
            <span class="add-label">${on ? 'Na lista' : 'Adicionar'}</span>
          </button>`;
}

// Render de produtos
const grid = document.getElementById('product-grid');
let currentFilter = 'todos';
function render(filter = currentFilter) {
  currentFilter = filter;
  const list = filter === 'todos' ? products : products.filter((p) => p.cat === filter);
  grid.innerHTML = list
    .map(
      (p, i) => `
      <li class="product${quote.has(p.name) ? ' in-quote' : ''}" style="--accent:${ACCENT[p.cat]}; --i:${i}">
        <div class="product-visual${p.fit ? ' is-' + p.fit : ''}" data-icon="${ICON[p.cat]}">
          <img src="${IMG + p.img}" alt="${p.name}" loading="lazy" decoding="async" width="600" height="600"
               onerror="this.remove()" />
          <span class="chip">${LABEL[p.cat]}</span>
          ${addBtn(p)}
        </div>
        <div class="product-body">
          <h3><button type="button" class="product-open" data-open="${p.name}">${p.name}</button></h3>
          ${p.chips ? `<ul class="spec-chips">${p.chips.map((c) => `<li>${c}</li>`).join('')}</ul>` : `<p>${p.desc}</p>`}
          <span class="more-info" aria-hidden="true">Ver detalhes e fotos →</span>
        </div>
      </li>`
    )
    .join('');
}

function toggleQuote(name) {
  quote.has(name) ? quote.delete(name) : quote.add(name);
  saveQuote();
  grid.querySelectorAll('.product').forEach((card) => {
    const btn = card.querySelector('[data-add]');
    if (btn && btn.dataset.add === name) {
      card.classList.toggle('in-quote', quote.has(name));
      btn.outerHTML = addBtn(byName(name));
    }
  });
  updateQuoteUI(true);
}

grid.addEventListener('click', (e) => {
  const btn = e.target.closest('[data-add]');
  if (btn) return toggleQuote(btn.dataset.add);
  // Clique em qualquer parte do cartão abre os detalhes
  const card = e.target.closest('.product');
  if (card) openProduct(card.querySelector('[data-open]').dataset.open);
});

// ---------- Janela de detalhes do produto ----------
const pm = document.getElementById('product-modal');
const pmMain = document.getElementById('pm-main');
const pmThumbs = document.getElementById('pm-thumbs');
let pmProduct = null;
let pmMedia = [];
let pmIndex = 0;

function mediaOf(p) {
  const list = [{ type: 'img', src: IMG + p.img, fit: p.fit }];
  (p.gallery || []).forEach((g) => list.push({ type: 'img', src: GAL + g }));
  if (p.video) list.push({ type: 'video', id: p.video });
  return list;
}

function showMedia(i) {
  pmIndex = (i + pmMedia.length) % pmMedia.length;
  const m = pmMedia[pmIndex];
  pmMain.className = 'pm-main' + (m.fit ? ' is-' + m.fit : '') + (m.type === 'video' ? ' is-video' : '');
  pmMain.innerHTML =
    m.type === 'video'
      ? `<iframe src="https://www.youtube-nocookie.com/embed/${m.id}?autoplay=1&rel=0" title="Vídeo: ${pmProduct.name}"
           allow="autoplay; encrypted-media; picture-in-picture" allowfullscreen></iframe>`
      : `<img src="${m.src}" alt="${pmProduct.name} – foto ${pmIndex + 1}" />`;
  pmThumbs.querySelectorAll('button').forEach((b, k) => b.setAttribute('aria-current', String(k === pmIndex)));
  document.getElementById('pm-count').textContent = `${pmIndex + 1} / ${pmMedia.length}`;
  const multi = pmMedia.length > 1;
  pm.querySelectorAll('.pm-nav').forEach((b) => (b.hidden = !multi));
}

function renderModalQuote() {
  const on = quote.has(pmProduct.name);
  const b = document.getElementById('pm-add');
  b.classList.toggle('on', on);
  b.textContent = on ? '✓ Na lista de orçamento' : '+ Adicionar à lista de orçamento';
}

function openProduct(name) {
  const p = byName(name);
  if (!p) return;
  pmProduct = p;
  pmMedia = mediaOf(p);
  pm.style.setProperty('--accent', ACCENT[p.cat]);
  document.getElementById('pm-cat').textContent = LABEL[p.cat];
  document.getElementById('pm-title').textContent = p.name;
  document.getElementById('pm-chips').innerHTML = (p.chips || []).map((c) => `<li>${c}</li>`).join('');
  document.getElementById('pm-about').textContent = p.about || p.desc;
  document.getElementById('pm-specs').innerHTML = (p.specs || [])
    .map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`)
    .join('');
  const note = document.getElementById('pm-note');
  note.textContent = p.note || '';
  note.hidden = !p.note;
  document.getElementById('pm-ask').href = waLink(`Olá! Gostaria de saber mais sobre: ${p.name}`);
  pmThumbs.innerHTML = pmMedia
    .map((m, k) =>
      m.type === 'video'
        ? `<li><button type="button" data-k="${k}" class="pm-thumb-video" aria-label="Ver vídeo"><img src="https://i.ytimg.com/vi/${m.id}/mqdefault.jpg" alt="" /><span>▶</span></button></li>`
        : `<li><button type="button" data-k="${k}" aria-label="Ver foto ${k + 1}"><img src="${m.src}" alt="" /></button></li>`
    )
    .join('');
  pmThumbs.hidden = pmMedia.length < 2;
  renderModalQuote();
  showMedia(0);
  pm.showModal();
  pm.querySelector('.pm-body').scrollTop = 0;
}

pmThumbs.addEventListener('click', (e) => {
  const b = e.target.closest('[data-k]');
  if (b) showMedia(+b.dataset.k);
});
pm.querySelector('.pm-prev').addEventListener('click', () => showMedia(pmIndex - 1));
pm.querySelector('.pm-next').addEventListener('click', () => showMedia(pmIndex + 1));
document.getElementById('pm-close').addEventListener('click', () => pm.close());
document.getElementById('pm-add').addEventListener('click', () => {
  toggleQuote(pmProduct.name);
  renderModalQuote();
});
pm.addEventListener('click', (e) => {
  if (e.target === pm) pm.close();
});
pm.addEventListener('close', () => (pmMain.innerHTML = '')); // para o vídeo ao fechar
pm.addEventListener('keydown', (e) => {
  if (e.key === 'ArrowRight') showMedia(pmIndex + 1);
  if (e.key === 'ArrowLeft') showMedia(pmIndex - 1);
});
// Arrastar para o lado no celular
let touchX = null;
pmMain.addEventListener('touchstart', (e) => (touchX = e.touches[0].clientX), { passive: true });
pmMain.addEventListener('touchend', (e) => {
  if (touchX === null) return;
  const dx = e.changedTouches[0].clientX - touchX;
  if (Math.abs(dx) > 40) showMedia(pmIndex + (dx < 0 ? 1 : -1));
  touchX = null;
});

// Barra flutuante + gaveta
const bar = document.getElementById('quote-bar');
const barCount = document.getElementById('quote-count');
const barThumbs = document.getElementById('quote-thumbs');
const drawer = document.getElementById('quote-drawer');
const drawerList = document.getElementById('quote-list');
const drawerEmpty = document.getElementById('quote-empty');
const drawerSend = document.getElementById('quote-send');

function updateQuoteUI(bump = false) {
  const items = [...quote].map(byName).filter(Boolean);
  const n = items.length;
  barCount.textContent = n === 1 ? '1 item' : `${n} itens`;
  barThumbs.innerHTML = items
    .slice(-3)
    .map((p) => `<img src="${IMG + p.img}" alt="" />`)
    .join('');
  bar.hidden = n === 0;
  document.body.classList.toggle('has-quote', n > 0);
  if (bump) {
    bar.classList.remove('bump');
    void bar.offsetWidth;
    bar.classList.add('bump');
  }
  drawerList.innerHTML = items
    .map(
      (p) => `
      <li>
        <img src="${IMG + p.img}" alt="" />
        <div><strong>${p.name}</strong><span>${LABEL[p.cat]}</span></div>
        <button type="button" data-remove="${p.name}" aria-label="Remover ${p.name}">×</button>
      </li>`
    )
    .join('');
  drawerEmpty.hidden = n > 0;
  drawerSend.disabled = n === 0;
}

bar.addEventListener('click', () => drawer.showModal());
document.getElementById('quote-close').addEventListener('click', () => drawer.close());
drawer.addEventListener('click', (e) => {
  if (e.target === drawer) drawer.close(); // clique fora fecha
  const rm = e.target.closest('[data-remove]');
  if (rm) {
    quote.delete(rm.dataset.remove);
    saveQuote();
    updateQuoteUI();
    render();
  }
});
document.getElementById('quote-clear').addEventListener('click', () => {
  quote.clear();
  saveQuote();
  updateQuoteUI();
  render();
  drawer.close();
});
drawerSend.addEventListener('click', () => {
  const obs = document.getElementById('quote-obs').value.trim();
  const lines = [...quote].map((n) => `• ${n}`).join('\n');
  const msg = `Olá, Electra Light! Gostaria de um orçamento para:\n\n${lines}${obs ? `\n\nObservações: ${obs}` : ''}`;
  window.open(waLink(msg), '_blank', 'noopener');
});

const tabs = document.querySelectorAll('.filters [data-filter]');
function selectFilter(filter) {
  tabs.forEach((t) => t.setAttribute('aria-selected', String(t.dataset.filter === filter)));
  render(filter);
}
tabs.forEach((t) => t.addEventListener('click', () => selectFilter(t.dataset.filter)));
document.querySelectorAll('[data-goto]').forEach((a) =>
  a.addEventListener('click', () => selectFilter(a.dataset.goto))
);
render();
updateQuoteUI();

// Menu mobile
const toggle = document.querySelector('.nav-toggle');
const nav = document.getElementById('menu');
toggle.addEventListener('click', () => {
  const open = toggle.getAttribute('aria-expanded') !== 'true';
  toggle.setAttribute('aria-expanded', String(open));
  toggle.setAttribute('aria-label', open ? 'Fechar menu' : 'Abrir menu');
  nav.classList.toggle('open', open);
});
nav.addEventListener('click', (e) => {
  if (e.target.closest('a')) {
    toggle.setAttribute('aria-expanded', 'false');
    nav.classList.remove('open');
  }
});

// Botões que já escolhem o assunto do formulário
document.querySelectorAll('[data-assunto]').forEach((a) =>
  a.addEventListener('click', () => {
    document.getElementById('assunto').value = a.dataset.assunto;
  })
);

// Formulário: valida e envia pelo WhatsApp (sem servidor)
const form = document.getElementById('contact-form');
const status = form.querySelector('.form-status');
form.addEventListener('submit', (e) => {
  e.preventDefault();
  let firstInvalid = null;
  form.querySelectorAll('[required]').forEach((el) => {
    const ok = el.type === 'checkbox' ? el.checked : el.checkValidity() && el.value.trim() !== '';
    el.setAttribute('aria-invalid', String(!ok));
    if (!ok && !firstInvalid) firstInvalid = el;
  });
  if (firstInvalid) {
    status.className = 'form-status error';
    status.textContent = 'Preencha os campos destacados e aceite o uso dos dados.';
    firstInvalid.focus();
    return;
  }
  const d = new FormData(form);
  const msg = `Olá! Sou ${d.get('nome')} (${d.get('email')}).\nAssunto: ${d.get('assunto')}\n\n${d.get('mensagem')}`;
  window.open(waLink(msg), '_blank', 'noopener');
  status.className = 'form-status ok';
  status.textContent = 'Abrimos o WhatsApp com sua mensagem. É só enviar!';
  form.reset();
});

// Animação ao rolar
const io = new IntersectionObserver(
  (entries) => entries.forEach((en) => en.isIntersecting && (en.target.classList.add('visible'), io.unobserve(en.target))),
  { threshold: 0.12 }
);
document.querySelectorAll('.section-title, .cat-card, .rep-card, .info-card, .steps li, .form').forEach((el) => {
  el.classList.add('reveal');
  io.observe(el);
});

document.getElementById('ano').textContent = new Date().getFullYear();

// Política de privacidade: janela que só abre pelos links "#privacidade"
const privacyModal = document.getElementById('privacy-modal');
document.getElementById('privacy-close').addEventListener('click', () => privacyModal.close());
privacyModal.addEventListener('click', (e) => {
  if (e.target === privacyModal) privacyModal.close();
});

// Downloads fica recolhido; links "#downloads" abrem e rolam até lá
const collapsible = {
  '#privacidade': { modal: privacyModal },
  '#downloads': { box: document.getElementById('downloads-details'), target: document.getElementById('downloads') },
};
function openSection(hash) {
  const s = collapsible[hash];
  if (!s) return;
  if (s.modal) return s.modal.showModal();
  s.box.open = true;
  s.target.scrollIntoView({ behavior: 'smooth', block: 'start' });
}
Object.keys(collapsible).forEach((hash) =>
  document.querySelectorAll(`a[href="${hash}"]`).forEach((a) =>
    a.addEventListener('click', (e) => {
      e.preventDefault();
      if (hash !== '#privacidade') history.replaceState(null, '', hash);
      openSection(hash);
    })
  )
);
openSection(location.hash);

// ---------- Depoimentos rotativos ----------
(function () {
  const track = document.getElementById('dep-track');
  const dots = document.getElementById('dep-dots');
  const box = document.getElementById('dep-carousel');
  if (!track) return;
  // Os modelos (exemplo: true) só aparecem no computador (npm run dev), nunca no site publicado
  const lista = depoimentos.filter((d) => import.meta.env.DEV || !d.exemplo);
  if (!lista.length) {
    document.getElementById('depoimentos').hidden = true;
    return;
  }
  depoimentos.length = 0;
  depoimentos.push(...lista);
  track.innerHTML = depoimentos
    .map(
      (d, i) => `
      <figure class="dep-card" role="group" aria-roledescription="depoimento" aria-label="${i + 1} de ${depoimentos.length}">
        ${d.exemplo ? '<span class="dep-badge">Exemplo</span>' : ''}
        ${d.exemplo ? '' : '<div class="dep-stars" aria-hidden="true">★★★★★</div>'}
        <blockquote>“${d.texto}”</blockquote>
        <figcaption>
          <span class="dep-avatar" aria-hidden="true">${d.nome.trim().charAt(0)}</span>
          <span><strong>${d.nome}</strong><small>${d.empresa}${d.produto ? ' · comprou ' + d.produto : ''}</small></span>
        </figcaption>
      </figure>`
    )
    .join('');
  dots.innerHTML = depoimentos
    .map((_, i) => `<button type="button" role="tab" aria-label="Depoimento ${i + 1}" data-i="${i}"></button>`)
    .join('');
  let i = 0;
  let timer = null;
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  function go(n) {
    i = (n + depoimentos.length) % depoimentos.length;
    track.style.transform = `translateX(-${i * 100}%)`;
    dots.querySelectorAll('button').forEach((b, k) => b.setAttribute('aria-selected', String(k === i)));
  }
  function play() {
    if (reduce) return;
    stop();
    timer = setInterval(() => go(i + 1), 6000);
  }
  function stop() {
    clearInterval(timer);
  }
  document.getElementById('dep-prev').addEventListener('click', () => { go(i - 1); play(); });
  document.getElementById('dep-next').addEventListener('click', () => { go(i + 1); play(); });
  dots.addEventListener('click', (e) => {
    const b = e.target.closest('[data-i]');
    if (b) { go(+b.dataset.i); play(); }
  });
  // pausa quando o mouse ou o foco está no carrossel
  box.addEventListener('mouseenter', stop);
  box.addEventListener('mouseleave', play);
  box.addEventListener('focusin', stop);
  box.addEventListener('focusout', play);
  // arrastar no celular
  let x0 = null;
  track.addEventListener('touchstart', (e) => { x0 = e.touches[0].clientX; stop(); }, { passive: true });
  track.addEventListener('touchend', (e) => {
    if (x0 === null) return;
    const dx = e.changedTouches[0].clientX - x0;
    if (Math.abs(dx) > 40) go(i + (dx < 0 ? 1 : -1));
    x0 = null;
    play();
  });
  go(0);
  play();
})();

// Aviso de uso de dados: aparece até o visitante clicar em OK
const consent = document.getElementById('consent');
if (!localStorage.getItem('electra-aviso-ok')) {
  consent.hidden = false;
  document.body.classList.add('consent-open');
}
document.getElementById('consent-ok').addEventListener('click', () => {
  localStorage.setItem('electra-aviso-ok', '1');
  consent.classList.add('closing');
  document.body.classList.remove('consent-open');
  setTimeout(() => (consent.hidden = true), 250);
});
