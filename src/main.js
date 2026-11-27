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

// Render de produtos
const grid = document.getElementById('product-grid');
function render(filter = 'todos') {
  const list = filter === 'todos' ? products : products.filter((p) => p.cat === filter);
  grid.innerHTML = list
    .map(
      (p) => `
      <li class="product" style="--accent:${ACCENT[p.cat]}">
        <div class="product-visual${p.fit ? ' is-' + p.fit : ''}" data-icon="${ICON[p.cat]}">
          <img src="${IMG + p.img}" alt="${p.name}" loading="lazy" decoding="async" width="600" height="600"
               onerror="this.remove()" />
          <span class="chip">${LABEL[p.cat]}</span>
        </div>
        <div class="product-body">
          <h3>${p.name}</h3>
          <p>${p.desc}</p>
          <a class="buy" href="${waLink(`Olá! Gostaria de um orçamento para: ${p.name}`)}" target="_blank" rel="noopener">
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Z"/></svg>
            Pedir orçamento
          </a>
        </div>
      </li>`
    )
    .join('');
}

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
