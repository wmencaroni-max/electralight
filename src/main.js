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

// Fotos salvas em public/images/produtos (origem: site atual da Electra Light e pangolin.com)
const IMG = import.meta.env.BASE_URL + 'images/produtos/';

// Catálogo com base nos produtos do site atual.
// fit: 'cover' = foto de cena (preenche o quadro); padrão = produto recortado no fundo branco.
const products = [
  { cat: 'laser', name: 'Laser 5W', desc: 'Laser show para eventos e casas noturnas.', img: 'laser-5w.jpg' },
  { cat: 'laser', name: 'Laser 10W', desc: 'Mais potência para palcos médios.', img: 'laser-10w.jpg' },
  { cat: 'laser', name: 'Laser 30W', desc: 'Alto impacto para grandes produções.', img: 'laser-30w.jpg' },
  { cat: 'laser', name: 'Laser 50W', desc: 'Topo de linha para espetáculos de grande escala.', img: 'laser-50w.jpg' },
  { cat: 'efeitos', name: 'Fire Machine Single', desc: 'Máquina de fogo com controle DMX.', img: 'fire-machine-single.jpg' },
  { cat: 'efeitos', name: 'Snow 2200 DMX Pro', desc: 'Máquina de neve profissional com DMX.', img: 'snow-2200-dmx-pro.jpg' },
  { cat: 'efeitos', name: 'Snow 900 CR', desc: 'Máquina de neve compacta.', img: 'snow-900-cr.jpg' },
  { cat: 'efeitos', name: 'Snow 900 CR Color', desc: 'Máquina de neve com iluminação RGB.', img: 'snow-900-cr-color.jpg' },
  { cat: 'efeitos', name: 'Mini Bubble', desc: 'Máquina de bolhas, disco simples.', img: 'mini-bubble.jpg' },
  { cat: 'efeitos', name: 'Big Bubble', desc: 'Máquina de bolhas, disco duplo.', img: 'big-bubble.jpg' },
  { cat: 'efeitos', name: 'Smoke Bubble Machine', desc: 'Bolhas com fumaça.', img: 'smoke-bubble.jpg' },
  { cat: 'efeitos', name: 'Turbo Jet CO2', desc: 'Jato de CO2 com DMX Color.', img: 'turbo-jet-co2.jpg' },
  { cat: 'efeitos', name: 'Low Fog 3000W', desc: 'Efeito de gelo seco, fumaça baixa.', img: 'low-fog-3000w.jpg' },
  { cat: 'efeitos', name: 'Máquina de fumaça Pro', desc: 'Linha profissional de fumaça.', img: 'maquina-fumaca-pro.jpg' },
  { cat: 'efeitos', name: 'Refil para Fire Machine', desc: 'Refil Yellow.', img: 'refil-fire-machine.jpg' },
  { cat: 'efeitos', name: 'Botão de disparo', desc: 'Para Fire Machine e CO2.', img: 'botao-disparo.jpg' },
  { cat: 'fluidos', name: 'Fluido Neve', desc: 'Com laudo técnico de químico responsável.', img: 'fluido-neve.jpg' },
  { cat: 'fluidos', name: 'Fluido Bolha', desc: 'Com laudo técnico de químico responsável.', img: 'fluido-bolha.jpg' },
  { cat: 'fluidos', name: 'Fluido Jet CO²', desc: 'Com laudo técnico de químico responsável.', img: 'fluido-jet-co2.jpg' },
  { cat: 'fluidos', name: 'Fluido Low Fog', desc: 'Com laudo técnico de químico responsável.', img: 'fluido-low-fog.jpg' },
  { cat: 'fluidos', name: 'Fluido Fumaça', desc: 'Com laudo técnico de químico responsável.', img: 'fluido-fumaca.jpg' },
  { cat: 'fluidos', name: 'Fluido Haze base água', desc: 'Com laudo técnico de químico responsável.', img: 'fluido-haze.jpg' },
  { cat: 'pangolin', name: 'QuickShow + FB3QS', desc: 'Controle de laser completo, fácil de usar.', img: 'quickshow-fb3qs.webp' },
  { cat: 'pangolin', name: 'QuickShow FB4', desc: 'Hardware FB4 com QuickShow.', img: 'quickshow-fb4.webp' },
  { cat: 'pangolin', name: 'Beyond', desc: 'Software avançado de laser show.', img: 'beyond.webp', fit: 'dark' },
  { cat: 'pangolin', name: 'Kvant / Unity', desc: 'Sistemas de laser show e projetos especiais.', img: 'kvant-unity.webp', fit: 'cover' },
  { cat: 'l8', name: 'L8 CE / CE2 / CE3', desc: 'Licenças do visualizador 3D.', img: 'l8-ce.png' },
  { cat: 'l8', name: 'L8 Media', desc: 'Licença com dongle.', img: 'l8-media.jpg' },
  { cat: 'l8', name: 'L8 Trace', desc: 'Licença com dongle.', img: 'l8-trace.jpg', fit: 'cover' },
  { cat: 'l8', name: 'L8 Unlimited', desc: 'Licença completa com dongle.', img: 'l8-unlimited.jpg', fit: 'cover' },
  { cat: 'l8', name: 'Upgrades L8', desc: 'Do CE ao Unlimited, entre versões.', img: 'l8-upgrade.jpg' },
];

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
          <h3>${p.name}</h3>
          <p>${p.desc}</p>
        </div>
      </li>`
    )
    .join('');
}

grid.addEventListener('click', (e) => {
  const btn = e.target.closest('[data-add]');
  if (!btn) return;
  const name = btn.dataset.add;
  quote.has(name) ? quote.delete(name) : quote.add(name);
  saveQuote();
  const card = btn.closest('.product');
  card.classList.toggle('in-quote', quote.has(name));
  btn.outerHTML = addBtn(byName(name));
  updateQuoteUI(true);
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

// Seções recolhidas (privacidade e downloads): ficam fechadas; links para elas abrem e rolam até lá
const collapsible = {
  '#privacidade': { box: document.getElementById('privacy-details'), target: document.getElementById('privacy-details') },
  '#downloads': { box: document.getElementById('downloads-details'), target: document.getElementById('downloads') },
};
function openSection(hash) {
  const s = collapsible[hash];
  if (!s) return;
  s.box.open = true;
  s.target.scrollIntoView({ behavior: 'smooth', block: 'start' });
}
Object.keys(collapsible).forEach((hash) =>
  document.querySelectorAll(`a[href="${hash}"]`).forEach((a) =>
    a.addEventListener('click', (e) => {
      e.preventDefault();
      history.replaceState(null, '', hash);
      openSection(hash);
    })
  )
);
openSection(location.hash);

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
