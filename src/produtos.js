// Catálogo de produtos. Textos e especificações retirados das páginas de produto do site antigo
// (electralight.com.br) e, para Beyond e Kvant/Unity, do site oficial da Pangolin.
//
// Campos:
//   img       foto principal (public/images/produtos/)
//   fit       'cover' = foto de cena; 'dark' = imagem em fundo escuro
//   gallery   fotos extras (public/images/produtos/galeria/)
//   video     id do vídeo no YouTube (opcional)
//   chips     2 ou 3 destaques mostrados no cartão
//   about     descrição maior (janela de detalhes)
//   specs     ficha técnica [rótulo, valor]
//   note      observação final (opcional)

const FLUIDO_ABOUT = (maquina) =>
  `Fluido profissional desenvolvido para ${maquina}. Fórmula hipoalergênica, com responsabilidade técnica assinada por químico registrado no CRQ, que garante segurança no evento e o desempenho do equipamento.`;
const FLUIDO_SPECS = [
  ['Embalagem', 'Caixa com 4 galões de 5 litros'],
  ['Total por caixa', '20 litros'],
  ['Segurança', 'Hipoalergênico, com laudo de químico responsável (CRQ)'],
];
const FLUIDO_CHIPS = ['Caixa com 4 galões de 5 L', '20 L por caixa', 'Laudo de químico (CRQ)'];

export const products = [
  // ---------------- LASER ----------------
  {
    cat: 'laser', name: 'Laser 5W', desc: 'Laser show para eventos e casas noturnas.', img: 'laser-5w.jpg',
    gallery: ['laser5-1.jpg', 'laser5-2.jpg'],
    chips: ['5W RGB', 'Bivolt 100–240V', 'Scanner 25Kpps'],
    about: 'Ideal para festas, casamentos, debutantes, eventos e shows. Faz túneis, beams e efeitos aéreos, com banco de imagens e efeitos já embarcados. Funciona no automático, pelo som da música, em Master/Slave, por DMX ou pela porta ILDA, e escreve textos e logomarcas (com software).',
    specs: [
      ['Tensão', 'AC 100–240V, 50/60Hz'],
      ['Consumo', '90W'],
      ['Fonte de luz', 'Laser semicondutor RGB de 5W (DSS)'],
      ['Cores', 'Vermelho 1000mW/638nm · Verde 1000mW/525nm · Azul 3000mW/455nm'],
      ['Scanner', '25Kpps, ângulo de ±30º'],
      ['Controle', 'Auto, som, DMX512 (10 ou 34 canais), ILDA, Master/Slave'],
      ['Segurança', 'SFS contra falha do scanner · IP22'],
      ['Embalagem', '360 × 280 × 240 mm · 4,6 kg'],
    ],
    note: 'Aceita os softwares ILDA do mercado (Pangolin, QuickShow, Beyond, MadLaser, Moncha, I-Show). Softwares não inclusos.',
  },
  {
    cat: 'laser', name: 'Laser 10W', desc: 'Mais potência para palcos médios.', img: 'laser-10w.jpg',
    gallery: ['laser10-1.jpg'],
    chips: ['10W RGB', 'Bivolt 100–240V', 'Scanner 30Kpps'],
    about: 'Equipamento profissional de alta potência para festas, casamentos, convenções e shows. Faz túneis, beams e aéreos, escreve e cria logomarcas e pode atuar em Laser Mapping e Time Code, entre outros protocolos de iluminação (com software).',
    specs: [
      ['Tensão', 'AC 100–240V, 50/60Hz'],
      ['Consumo', '180W'],
      ['Fonte de luz', 'Laser semicondutor RGB de 10W (DSS)'],
      ['Cores', 'Vermelho 3000mW/638nm · Verde 3000mW/525nm · Azul 4000mW/450nm'],
      ['Scanner', '30Kpps, ângulo de ±30º'],
      ['Feixe', 'Diâmetro < 6 mm · divergência < 1,5 mrad'],
      ['Controle', 'Auto, som, DMX512 (10 ou 34 canais), ILDA, Master/Slave'],
      ['Proteção', 'IP22 · trabalha de 10 ºC a 40 ºC'],
      ['Case', '460 × 450 × 350 mm'],
    ],
    note: 'Aceita os softwares ILDA do mercado (Pangolin, QuickShow, Beyond, MadLaser, Moncha, I-Show). Softwares não inclusos.',
  },
  {
    cat: 'laser', name: 'Laser 30W', desc: 'Alto impacto para grandes produções.', img: 'laser-30w.jpg',
    gallery: ['laser30-1.jpg'],
    chips: ['30W RGB', 'Bivolt 100–240V', 'Scanner 30Kpps'],
    about: 'Laser full color profissional de alta potência para grandes espaços, festas, convenções e shows. Muito indicado para Laser Mapping, Time Code e logomarcas, com banco de efeitos já embarcado.',
    specs: [
      ['Tensão', 'AC 100–240V, 50/60Hz'],
      ['Fonte de luz', 'Laser semicondutor RGB de 30W (DSS)'],
      ['Cores', 'Vermelho 9000mW/638nm · Verde 10000mW/520nm · Azul 11000mW/445nm'],
      ['Scanner', '30Kpps, ângulo de ±30º'],
      ['Feixe', 'Diâmetro < 6,5 mm · divergência < 1,3 mrad'],
      ['Controle', 'Auto, som, DMX512 (12 ou 21 canais), ILDA, Master/Slave'],
      ['Proteção', 'IP22 · trabalha de 10 ºC a 40 ºC'],
      ['Case', '520 × 490 × 380 mm · 32,5 kg com case'],
    ],
    note: 'Aceita os softwares ILDA do mercado (Pangolin, QuickShow, Beyond, MadLaser, Moncha, I-Show). Softwares não inclusos.',
  },
  {
    cat: 'laser', name: 'Laser 50W', desc: 'Topo de linha para espetáculos de grande escala.', img: 'laser-50w.jpg',
    gallery: ['laser50-1.jpg', 'laser50-2.jpg'],
    chips: ['50W RGB · diodos Nichia', 'Bivolt 90–250V', 'FB4 Pangolin embutida'],
    about: 'Laser full color para festivais, eventos open air e grandes shows. Vem com a interface FB4 Pangolin instalada e o software QuickShow: cria logomarcas com feixes ultra colimados, textos e projeções em fachadas. Conecta direto ao computador por cabo de rede (RJ45), sem cabo ILDA.',
    specs: [
      ['Diodos', 'Nichia (Japão) · Vermelho 12000mW/638nm · Verde 16000mW/525nm · Azul 22000mW/455nm'],
      ['Tensão', 'AC 90–250V, 50/60Hz'],
      ['Consumo', '180W'],
      ['Scanner', '50Kpps, ângulo máximo de 60º'],
      ['Feixe', 'Cerca de 6 mm · 1,3 mrad'],
      ['Controle', 'FB4SE Pangolin original, já instalada'],
      ['Proteção', 'IP51 (acompanha capa para IP65) · trabalha de -30 ºC a 40 ºC'],
      ['Segurança', 'Chave, controle SFS e botão de emergência (E-STOP)'],
      ['Tamanho e peso', '37 × 31 × 35 cm · 20 kg (30,4 kg com pelicase)'],
    ],
    note: 'Acompanha o software QuickShow Pangolin.',
  },

  // ---------------- EFEITOS ESPECIAIS ----------------
  {
    cat: 'efeitos', name: 'Fire Machine Single', desc: 'Máquina de fogo com controle DMX.', img: 'fire-machine-single.jpg',
    gallery: ['fire-1.jpg'], video: '5-7KH8osOFU',
    chips: ['Chamas de 2,5 a 3 m', '220V', 'DMX (2 canais)'],
    about: 'Efeito de fogo totalmente seguro e impressionante. O formato e a cor da chama variam conforme o refil escolhido. Pode ser controlada por qualquer mesa DMX (não inclusa) ou acionada direto por um botão de energia.',
    specs: [
      ['Efeito', 'Fire Ball · chamas de 2,5 a 3 metros'],
      ['Disparo', 'Manual ou DMX (2 canais)'],
      ['Tensão', 'Somente 220V'],
      ['Medidas', '27 cm (L) × 25 cm (A) × 61 cm (P)'],
      ['Peso', '5 kg'],
      ['Suporte', 'Garantia, peças e pós-venda'],
    ],
    note: 'Use sempre refis originais do fabricante. Não arrisque sua segurança.',
  },
  {
    cat: 'efeitos', name: 'Snow 2200 DMX Pro', desc: 'Máquina de neve profissional com DMX.', img: 'snow-2200-dmx-pro.jpg',
    gallery: ['snow2200-1.jpg', 'snow2200-2.jpg'], video: 'KXtlkDWIqK0',
    chips: ['2200W', '220V', 'Cobre 80 a 100 m²'],
    about: 'Máquina de neve artificial com efeito visual de alto impacto e realismo, para festas temáticas, decorações, shows e espetáculos.',
    specs: [
      ['Tensão', '220V'],
      ['Potência', '2200W'],
      ['Consumo de fluido', '400 ml por minuto'],
      ['Galão', '5 litros'],
      ['Área de cobertura', '80 a 100 m²'],
      ['Controle', 'Sem fio, DMX e timer'],
      ['Tamanho e peso', '36 × 38 × 58 cm · 8 kg'],
    ],
  },
  {
    cat: 'efeitos', name: 'Snow 900 CR', desc: 'Máquina de neve compacta.', img: 'snow-900-cr.jpg',
    gallery: ['snow900-1.jpg'], video: 'KXtlkDWIqK0',
    chips: ['900W', '110V ou 220V', 'Cobre 40 a 50 m²'],
    about: 'Máquina de neve artificial compacta, com efeito realista para festas temáticas, decorações, shows e espetáculos. Controle sem fio e a cabo.',
    specs: [
      ['Tensão', '110V ou 220V (não é bivolt: informe a tensão na compra)'],
      ['Potência', '900W'],
      ['Galão', '1 litro'],
      ['Consumo de fluido', '200 ml por minuto'],
      ['Área de cobertura', '40 a 50 m²'],
      ['Controle', 'Sem fio e a cabo · não possui DMX'],
      ['Tamanho e peso', '37,5 × 25,5 × 26,5 cm · 4 kg'],
    ],
  },
  {
    cat: 'efeitos', name: 'Snow 900 CR Color', desc: 'Máquina de neve com iluminação RGB.', img: 'snow-900-cr-color.jpg',
    gallery: ['snow900c-1.jpg'], video: 'KXtlkDWIqK0',
    chips: ['900W · LEDs RGB', '110V', 'Cobre 40 a 50 m²'],
    about: 'Neve colorida com efeito realista. Modelo econômico: consome menos fluido e mantém praticamente o mesmo efeito de máquinas mais potentes.',
    specs: [
      ['Cores', 'RGB (vermelho, verde, azul e misturas)'],
      ['Tensão', '110V'],
      ['Potência', '900W'],
      ['Galão', '1 litro'],
      ['Consumo de fluido', '200 ml por minuto'],
      ['Área de cobertura', '40 a 50 m²'],
      ['Controle', 'Sem fio e a cabo · não possui DMX'],
      ['Tamanho e peso', '37,5 × 25,5 × 26,5 cm · 4 kg'],
    ],
  },
  {
    cat: 'efeitos', name: 'Mini Bubble', desc: 'Máquina de bolhas, disco simples.', img: 'mini-bubble.jpg',
    gallery: ['mini-1.jpg', 'mini-2.jpg'],
    chips: ['30W', 'Bivolt automático', 'Lança até 3 m'],
    about: 'Máquina de bolhas de sabão compacta, leve e fácil de usar, muito procurada para festas infantis. Lança até 300 bolhas por minuto.',
    specs: [
      ['Tensão', 'AC 110–240V · bivolt automático'],
      ['Potência', '30W'],
      ['Reservatório', '1 litro (ABS)'],
      ['Consumo', '0,33 litro por hora'],
      ['Alcance', 'Até 3 metros à frente'],
      ['Estrutura', 'Metálica com pintura anticorrosiva · motor de 20 RPM'],
      ['Tamanho e peso', '25 × 23 × 23 cm · 1,8 kg (3 kg com caixa)'],
    ],
  },
  {
    cat: 'efeitos', name: 'Big Bubble', desc: 'Máquina de bolhas, disco duplo.', img: 'big-bubble.jpg',
    gallery: ['big-1.jpg', 'big-2.jpg'], video: 'rM083A72H9w',
    chips: ['300W', 'Bivolt automático', 'Cobre até 100 m²'],
    about: 'Máquina de bolhas profissional de disco duplo, leve e fácil de manusear. Muito usada em decorações, teatros, espetáculos e festas.',
    specs: [
      ['Tensão', 'AC 110–220V, 60Hz · bivolt automático'],
      ['Consumo', '300W'],
      ['Disco', 'Duplo'],
      ['Área de cobertura', 'Até 100 m²'],
      ['Reservatório', '2,5 litros'],
      ['Controle', 'Controle remoto'],
      ['Tamanho e peso', '40 × 46 × 50 cm · 8,5 kg'],
    ],
  },
  {
    cat: 'efeitos', name: 'Smoke Bubble Machine', desc: 'Bolhas com fumaça.', img: 'smoke-bubble.jpg',
    chips: ['Bolhas 900W + fumaça 1500W', '220V', 'DMX (8 canais)'],
    about: 'Máquina profissional que solta bolhas de sabão cheias de fumaça, com LEDs. Ideal para shows, teatros e programas de TV. Lança cerca de 600 bolhas por minuto.',
    specs: [
      ['Tensão', 'AC 220V, 60Hz'],
      ['Potência', '900W (bolhas) + 1500W (fumaça)'],
      ['Disco', 'Duplo'],
      ['LEDs', '24 LEDs RGBW'],
      ['Área de cobertura', '50 m²'],
      ['Reservatório', '2,3 litros'],
      ['Controle', 'Controle remoto e DMX (8 canais)'],
      ['Tamanho e peso', '40 × 46 × 50 cm · 11,5 kg'],
    ],
  },
  {
    cat: 'efeitos', name: 'Turbo Jet CO2', desc: 'Jato de CO2 com DMX Color.', img: 'turbo-jet-co2.jpg',
    gallery: ['co2-1.jpg'],
    chips: ['Colunas de 8 a 10 m', '220V · 250W', 'DMX (6 canais)'],
    about: 'Colunas de CO2 de 8 a 10 metros de altura, com troca de cores pelos LEDs de alta potência. Engate rápido nas mangueiras (entrada e saída), sem ferramentas e sem vazamentos. O jato a -74 ºC ainda refresca o ambiente.',
    specs: [
      ['Tensão', '220V'],
      ['Potência', '250W'],
      ['Controle', 'ON/OFF e DMX (6 canais)'],
      ['Pressão', 'Acima de 1400 psi'],
      ['Acompanha', 'Mangueira de 6 m com engate rápido, cabo de energia, cabo DMX e manual'],
      ['Peso e caixa', '9 kg · 30 × 30 × 42 cm'],
    ],
  },
  {
    cat: 'efeitos', name: 'Low Fog 3000W', desc: 'Efeito de gelo seco, fumaça baixa.', img: 'low-fog-3000w.jpg',
    gallery: ['lowfog-1.jpg'],
    chips: ['3000W', '220V', '2 saídas de fumaça'],
    about: 'Simula o efeito de gelo seco: a fumaça se espalha rente ao chão e dá a sensação de andar sobre nuvens. Case robusta com rodinhas e alças. Controle por DMX, pelo painel LCD ou por controle remoto sem fio.',
    specs: [
      ['Tensão', '220V'],
      ['Potência', '3000W'],
      ['Saídas', '2 (mais efeito com menor consumo)'],
      ['Consumo', '470 ml por minuto'],
      ['Controle', 'Painel programável, controle remoto sem fio e DMX (1 canal)'],
      ['Aquecimento', '3 a 5 minutos'],
      ['Atomizadores', '3 (10 células cada)'],
      ['Tamanho e peso', '0,50 × 0,93 × 0,45 m · 39,9 kg'],
    ],
  },
  {
    cat: 'efeitos', name: 'Máquina de fumaça Pro', desc: 'Linha profissional de fumaça.', img: 'maquina-fumaca-pro.jpg',
    gallery: ['fog-1.jpg', 'fog-2.jpg', 'fog-3.jpg'],
    chips: ['3000W', 'Jato de 8 a 10 m', 'Reservatório de 10 L'],
    about: 'Máquina de fumaça de 3000W para festas, shows, casamentos e formaturas. Painel digital, controle DMX para sincronizar com a iluminação e comando sem fio para acionar de longe. Funciona em boates, palcos e áreas externas.',
    specs: [
      ['Potência', '3000W'],
      ['Jato', '8 a 10 metros'],
      ['Reservatório', '10 litros'],
      ['Controle', 'DMX, painel digital com timer e comando sem fio'],
      ['Tamanho e peso', '65 × 32 × 20 cm · 9,15 kg'],
    ],
  },
  {
    cat: 'efeitos', name: 'Refil para Fire Machine', desc: 'Refil Yellow.', img: 'refil-fire-machine.jpg',
    gallery: ['refil-1.jpg', 'refil-2.jpg', 'refil-3.jpg'],
    chips: ['Tubo de 300 ml', 'Chama amarela', 'Caixas com 4, 6 ou 12'],
    about: 'Recarga profissional para a Fire Machine, com total segurança: sem respingos e com dispersão do fluido em 0,7 segundo. Neutro e sem cheiro.',
    specs: [
      ['Conteúdo', 'Tubo de 300 ml (os alternativos têm 250 ml)'],
      ['Cor da chama', 'Amarela'],
      ['Dispersão', '0,7 segundo, sem respingos'],
      ['Odor', 'Neutro, sem cheiro'],
      ['Embalagem', 'Caixas com 4, 6 ou 12 unidades'],
    ],
    note: 'Use sempre produtos originais do fabricante.',
  },
  {
    cat: 'efeitos', name: 'Botão de disparo', desc: 'Para Fire Machine e CO2.', img: 'botao-disparo.jpg',
    gallery: ['botao-1.jpg'],
    chips: ['Até 10 equipamentos', '220V · até 2200W', 'Fire Machine e Turbo Jet CO2'],
    about: 'Disparo manual para as máquinas Fire Machine e Turbo Jet CO2 da Electra Light. Dimensionado para acionar até 10 equipamentos.',
    specs: [
      ['Uso', 'Fire Machine e Turbo Jet CO2'],
      ['Capacidade', 'Até 10 equipamentos'],
      ['Carga', 'Em 220V, até 2200W'],
    ],
    note: 'Cor e tamanho do botão podem variar conforme o estoque.',
  },

  // ---------------- FLUIDOS ----------------
  {
    cat: 'fluidos', name: 'Fluido Neve', desc: 'Com laudo técnico de químico responsável.', img: 'fluido-neve.jpg',
    video: 'KXtlkDWIqK0',
    chips: FLUIDO_CHIPS, about: FLUIDO_ABOUT('máquinas de neve (Snow Machine)'), specs: FLUIDO_SPECS,
  },
  {
    cat: 'fluidos', name: 'Fluido Bolha', desc: 'Com laudo técnico de químico responsável.', img: 'fluido-bolha.jpg',
    chips: FLUIDO_CHIPS, about: FLUIDO_ABOUT('máquinas de bolhas (Bubble Machine)'), specs: FLUIDO_SPECS,
  },
  {
    cat: 'fluidos', name: 'Fluido Jet CO²', desc: 'Com laudo técnico de químico responsável.', img: 'fluido-jet-co2.jpg',
    chips: FLUIDO_CHIPS, about: FLUIDO_ABOUT('máquinas Jet CO² (simulador)'), specs: FLUIDO_SPECS,
  },
  {
    cat: 'fluidos', name: 'Fluido Low Fog', desc: 'Com laudo técnico de químico responsável.', img: 'fluido-low-fog.jpg',
    chips: FLUIDO_CHIPS, about: FLUIDO_ABOUT('máquinas Low Fog (efeito gelo seco)'), specs: FLUIDO_SPECS,
  },
  {
    cat: 'fluidos', name: 'Fluido Fumaça', desc: 'Com laudo técnico de químico responsável.', img: 'fluido-fumaca.jpg',
    chips: FLUIDO_CHIPS, about: FLUIDO_ABOUT('máquinas de fumaça (Fog Machine)'), specs: FLUIDO_SPECS,
  },
  {
    cat: 'fluidos', name: 'Fluido Haze base água', desc: 'Com laudo técnico de químico responsável.', img: 'fluido-haze.jpg',
    chips: FLUIDO_CHIPS, about: FLUIDO_ABOUT('máquinas de Haze (base água)'), specs: FLUIDO_SPECS,
  },

  // ---------------- PANGOLIN ----------------
  {
    cat: 'pangolin', name: 'QuickShow + FB3QS', desc: 'Controle de laser completo, fácil de usar.', img: 'quickshow-fb3qs.webp',
    gallery: ['fb3-1.jpg', 'fb3-2.png', 'fb3-3.png', 'fb3-4.png'], video: '9WjvhyvQko8',
    chips: ['Software QuickShow', 'Interface FB3QS (USB)', 'Para iniciantes e profissionais'],
    about: 'QuickShow é o software líder mundial de controle de laser show: poderoso, acessível e fácil de usar. Cria efeitos de feixe, gráficos, logotipos e textos em segundos, sem programação complexa. A interface FB3QS liga o computador (USB) ao laser (ILDA).',
    specs: [
      ['Software', 'QuickShow (Pangolin)'],
      ['Hardware', 'Interface FB3QS'],
      ['Ligação', 'Computador (USB) → FB3QS → laser (cabo ILDA)'],
      ['Integração', 'Pode ser comandado por mesa DMX'],
      ['Cria', 'Efeitos de feixe, gráficos, logotipos e textos'],
    ],
  },
  {
    cat: 'pangolin', name: 'QuickShow FB4', desc: 'Hardware FB4 com QuickShow.', img: 'quickshow-fb4.webp',
    gallery: ['fb4-1.jpg', 'fb4-2.jpg', 'fb4-3.jpg', 'fb4-4.jpg', 'fb4-5.jpg'], video: 'iXQ-3BjdEZY',
    chips: ['Controle por rede', 'Pode ir dentro do laser', 'Versões Standard, External e Pocket'],
    about: 'FB4 é a plataforma de controle de hardware em rede da Pangolin. Funciona como um servidor de mídia para o show de laser: controla todos os parâmetros do projetor e do show e conversa facilmente com outros equipamentos de iluminação e produção. Foi projetada para ser instalada dentro do projetor, dispensando cabos ILDA.',
    specs: [
      ['Tipo', 'Hardware de controle em rede (Pangolin)'],
      ['Instalação', 'Dentro do projetor (OEM) ou externa'],
      ['Versões', 'Standard OEM, External BX e Pocket'],
      ['Software', 'QuickShow e Beyond'],
    ],
  },
  {
    cat: 'pangolin', name: 'Beyond', desc: 'Software avançado de laser show.', img: 'beyond.webp', fit: 'dark',
    gallery: ['beyond-1.webp'],
    chips: ['Software Pangolin', 'Para shows profissionais', 'Versão demo disponível'],
    about: 'Beyond é o software avançado da Pangolin para criar e controlar shows de laser profissionais. Você pode testar antes com a versão demo, disponível na seção Downloads.',
    specs: [
      ['Fabricante', 'Pangolin (EUA)'],
      ['Indicado para', 'Shows e produções profissionais'],
      ['Demo', 'Disponível em Downloads (não grava a programação nem envia saída de laser)'],
    ],
  },
  {
    cat: 'pangolin', name: 'Kvant / Unity', desc: 'Sistemas de laser show e projetos especiais.', img: 'kvant-unity.webp', fit: 'cover',
    gallery: ['kvant-1.webp', 'kvant-2.png'],
    chips: ['Lasers profissionais', 'Projetos especiais', 'Representante oficial no Brasil'],
    about: 'Sistemas de laser show das marcas Kvant e Unity, do grupo Pangolin. A Electra Light é a única representante oficial no Brasil e atende também projetos especiais, com especialistas formados no exterior.',
    specs: [
      ['Marcas', 'Kvant e Unity (grupo Pangolin)'],
      ['Atendimento', 'Projetos sob medida para eventos de todas as escalas'],
      ['Representação', 'Única representante oficial no Brasil'],
    ],
  },

  // ---------------- L8 ----------------
  {
    cat: 'l8', name: 'L8 CE / CE2 / CE3', desc: 'Licenças do visualizador 3D.', img: 'l8-ce.png',
    video: 'RbaWTUf87SI',
    chips: ['Sem dongle (licença por software)', 'Atualizações por 1 ano', 'Mesmo código do L8 completo'],
    about: 'A Community Edition (CE) é a licença de preço imbatível do visualizador 3D L8. Não usa chave USB (dongle), tem atualizações e suporte por um ano a partir da ativação e algumas limitações no número de entradas DMX e de equipamentos. Usa o mesmo código do L8 completo e pode ser desbloqueada com uma chave USB.',
    specs: [
      ['Licença', 'Por software, sem dongle'],
      ['Atualizações e suporte', '1 ano a partir da ativação'],
      ['Versões', 'CE, CE2 e CE3'],
      ['Limitações', 'Número de entradas DMX e de equipamentos'],
    ],
  },
  {
    cat: 'l8', name: 'L8 Media', desc: 'Licença com dongle.', img: 'l8-media.jpg',
    gallery: ['media-1.jpg'], video: 'O6xmxti3Yjc',
    chips: ['512 luminárias por projeto', 'Art-Net, sACN, MA-Net', 'Entrada de vídeo e NDI'],
    about: 'Licença para desenho de shows multimídia, com operação 3D avançada.',
    specs: [
      ['Projeto', 'Até 512 luminárias'],
      ['Entrada DMX', 'Art-Net, sACN, VC, ACDI, Hog 3/4, MA-Net 1/2/3 ou interface USB'],
      ['Saída DMX', 'Art-Net ou interface USB'],
      ['Vídeo', 'Placas de captura, texturas NDI e texturização controlada por DMX'],
      ['Efeitos', 'Personagens animados, partículas, CO2, fogo e fumaça'],
      ['Laser', 'Visualização de lasers Pangolin'],
    ],
  },
  {
    cat: 'l8', name: 'L8 Trace', desc: 'Licença com dongle.', img: 'l8-trace.jpg', fit: 'cover',
    gallery: ['trace-1.jpg'], video: 'C1aU3tfrHDE',
    chips: ['1.000 luminárias por projeto', 'Rastreamento de artistas', 'Art-Net, sACN, MA-Net'],
    about: 'Licença para produção de shows dinâmicos, com operação 3D interativa e rastreamento de artistas.',
    specs: [
      ['Projeto', 'Até 1.000 luminárias'],
      ['Entrada DMX', 'Art-Net, sACN, VC, ACDI, Hog 3/4, MA-Net 1/2/3 ou interface USB'],
      ['Rastreamento', 'Artistas por radares laser externos (saída DMX e protocolo TUIO)'],
      ['Vídeo', 'Placas de captura, texturas NDI e texturização controlada por DMX'],
      ['Extras', 'Personagens animados e texturas 3D animadas'],
    ],
  },
  {
    cat: 'l8', name: 'L8 Unlimited', desc: 'Licença completa com dongle.', img: 'l8-unlimited.jpg', fit: 'cover',
    gallery: ['unl-1.jpg'], video: 'v5bl-RCyfeU',
    chips: ['4.000 luminárias por projeto', 'Vídeo avançado (até 12 canais)', 'Rastreamento de artistas'],
    about: 'A licença mais completa do L8, para produção de grandes shows.',
    specs: [
      ['Projeto', 'Até 4.000 luminárias'],
      ['Entrada DMX', 'Art-Net, sACN, VC, ACDI, Hog 3/4, MA-Net 1/2/3 ou interface USB'],
      ['Rastreamento', 'Artistas por radares laser externos (saída DMX e protocolo TUIO)'],
      ['Vídeo', 'Reprodução avançada controlada por DMX (1, 3 e 12 canais) e texturas NDI'],
      ['Extras', 'Personagens animados e controle de exibição integrado'],
    ],
  },
  {
    cat: 'l8', name: 'Upgrades L8', desc: 'Do CE ao Unlimited, entre versões.', img: 'l8-upgrade.jpg',
    chips: ['CE → CE2 → CE3', 'HH4/Design → NET → Media', 'Media → Trace → Unlimited'],
    about: 'Já tem uma licença L8? Faça o upgrade para a versão seguinte e ganhe mais recursos sem começar do zero.',
    specs: [
      ['Community Edition', 'CE → CE2 · CE2 → CE3'],
      ['Profissional', 'HH4/Design → NET · NET → Media · Media → Trace · Trace → Unlimited'],
    ],
  },
];
