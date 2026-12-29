(() => {
  const calmo = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];

  // WhatsApp e ano
  const whats = "https://wa.me/5519920067683?text=" + encodeURIComponent("Olá, tenho uma dúvida sobre a extensão Shopee IA Assistente.");
  $$("[data-whats]").forEach(a => { a.href = whats; });
  $$("[data-ano]").forEach(e => { e.textContent = new Date().getFullYear(); });

  // menu do celular
  const botaoMenu = $(".menu-botao"), menu = $("#menu");
  botaoMenu?.addEventListener("click", () => {
    const aberto = menu.classList.toggle("aberto");
    botaoMenu.setAttribute("aria-expanded", aberto);
  });
  $$("#menu a").forEach(a => a.addEventListener("click", () => { menu.classList.remove("aberto"); botaoMenu.setAttribute("aria-expanded", false); }));

  // chat da live: as respostas entram uma a uma, como na extensão
  const conversa = [
    ["ana_compras", "qual o valor?"],
    ["sua_loja", "@ana_compras aproveita que está saindo por menos de 40 reais", 1],
    ["lu.decor", "tem tamanho 38?"],
    ["sua_loja", "@lu.decor ela serve do 34 ao 40", 1],
    ["venda"],
    ["bia.santos", "quais cores?"],
    ["sua_loja", "@bia.santos temos branca, nude e preta", 1],
    ["maria.r", "quero duas"],
    ["venda"],
    ["carla_m", "valor?"],
    ["sua_loja", "@carla_m aproveita que está saindo por menos de 40 reais", 1],
    ["aviso"]
  ];
  const encerrada = $("[data-encerrada]"), chat = $(".chat"), toque = $("[data-toque]"), assistindo = $("[data-assistindo]");
  let passo = 0, publico = 48, rodando = false, relogio = null;
  const mensagem = ([quem, texto, eu]) => {
    const li = document.createElement("li");
    if (eu) li.className = "eu";
    const b = document.createElement("b"); b.textContent = quem;
    li.append(b, " " + texto);
    return li;
  };
  const avancar = () => {
    const item = conversa[passo++ % conversa.length];
    if (item[0] === "aviso") {
      encerrada.classList.add("mostrar");
      clearInterval(relogio);
      setTimeout(() => {
        encerrada.classList.remove("mostrar"); chat.replaceChildren(); publico = 48;
        if (rodando) relogio = setInterval(avancar, 1700);
      }, 3200);
      return;
    }
    if (item[0] === "venda") {
      toque.classList.remove("escondido");
      setTimeout(() => toque.classList.add("escondido"), 2200);
      return;
    }
    const li = mensagem(item);
    li.classList.add("entrando");
    chat.append(li);
    requestAnimationFrame(() => requestAnimationFrame(() => li.classList.remove("entrando")));
    while (chat.children.length > 4) chat.firstElementChild.remove();
    publico += Math.round(Math.random() * 3);
    if (assistindo) assistindo.textContent = publico;
  };
  if (chat && !calmo) {
    toque.classList.add("escondido");
    chat.replaceChildren();
    const palco = $(".palco");
    new IntersectionObserver(([e]) => {
      if (e.isIntersecting && !rodando) { rodando = true; avancar(); relogio = setInterval(avancar, 1700); }
      if (!e.isIntersecting && rodando) { rodando = false; clearInterval(relogio); }
    }).observe(palco);
  }

  // revelar ao entrar na tela
  const revelar = new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add("visivel"); revelar.unobserve(e.target); }
  }), { rootMargin: "0px 0px -10% 0px" });
  $$("[data-revelar]").forEach(e => revelar.observe(e));

  // efeitos ligados à rolagem
  const faixas = $$("[data-faixa]");
  const linhas = $$("[data-acende]");
  const itens = $$(".det-item"), imgs = $$("[data-det-img]"), numero = $("[data-det-n]");
  let ativo = -1, pedido = false;

  const quadro = () => {
    pedido = false;
    const h = innerHeight;
    if (!calmo) faixas.forEach(f => {
      const r = f.parentElement.getBoundingClientRect();
      const d = (h - r.top) * 0.35 * Number(f.dataset.faixa);
      f.style.transform = `translate3d(${d - (f.dataset.faixa === "1" ? f.scrollWidth * 0.3 : 0)}px,0,0)`;
    });
    linhas.forEach(l => {
      const r = l.getBoundingClientRect();
      l.classList.toggle("aceso", r.top + r.height / 2 < h * 0.62);
    });
    let melhor = 0, distancia = Infinity;
    itens.forEach((it, i) => {
      const r = it.getBoundingClientRect();
      const d = Math.abs(r.top + r.height / 2 - h / 2);
      if (d < distancia) { distancia = d; melhor = i; }
    });
    if (melhor !== ativo && itens.length) {
      ativo = melhor;
      itens.forEach((it, i) => it.classList.toggle("ativo", i === ativo));
      imgs.forEach((im, i) => im.classList.toggle("ativo", i === ativo));
      if (numero) numero.textContent = ativo + 1;
    }
  };
  const pedir = () => { if (!pedido) { pedido = true; requestAnimationFrame(quadro); } };
  addEventListener("scroll", pedir, { passive: true });
  addEventListener("resize", pedir);
  quadro();
})();
