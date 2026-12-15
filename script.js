// ===== Lista de projetos =====
// Para adicionar um projeto, copie um bloco { ... } e preencha os campos.
// Projetos com url "TODO" não aparecem na página.
const projetos = [
  {
    nome: "Projeto Motores",
    descricao: "TODO",
    icone: "⚙️",
    url: "TODO",
    repo: "https://github.com/fredericofom/projeto-motores",
    repoPublico: false
  },
  {
    nome: "Histórico de Exames",
    descricao: "Histórico pessoal de exames, com acesso pela conta Google.",
    icone: "🩺",
    url: "https://exames-green.vercel.app/",
    repo: "https://github.com/fredericofom/exames",
    repoPublico: false
  },
  {
    nome: "Visualizador de Exames",
    descricao: "Imagens de exames quadro a quadro, com brilho, contraste, zoom e comparação lado a lado.",
    icone: "🔬",
    url: "https://bright-cactus-defd2a.netlify.app/",
    repo: "https://github.com/fredericofom/angiografia",
    repoPublico: false
  },
];
// ===== Fim da lista =====

(function () {
  "use strict";

  function el(tag, attrs, children) {
    const node = document.createElement(tag);
    Object.entries(attrs || {}).forEach(([k, v]) => node.setAttribute(k, v));
    (children || []).forEach((c) => node.append(c));
    return node;
  }

  function linkExterno(href, attrs, children) {
    return el("a", Object.assign({ href, target: "_blank", rel: "noopener noreferrer" }, attrs), children);
  }

  const lista = document.getElementById("projetos");
  const visiveis = projetos.filter((p) => p.url && p.url !== "TODO");

  visiveis.forEach((p, i) => {
    const temDescricao = p.descricao && p.descricao !== "TODO";

    // O card inteiro é um link (esticado via CSS sobre o <li>).
    const texto = el("span", { class: "card__texto" }, [
      el("span", { class: "card__nome" }, [p.nome]),
    ]);
    if (temDescricao) texto.append(el("span", { class: "card__descricao" }, [p.descricao]));

    const principal = linkExterno(p.url, { class: "card__link" }, [
      el("span", { class: "card__icone", "aria-hidden": "true" }, [p.icone || "🔗"]),
      texto,
    ]);

    const item = el("li", { class: "card" }, [principal]);
    item.style.setProperty("--atraso", i * 70 + "ms");

    // Link "código" separado: fica acima do link principal, não dispara o card.
    if (p.repoPublico && p.repo) {
      item.classList.add("card--com-codigo");
      item.append(
        linkExterno(p.repo, { class: "card__codigo", "aria-label": "Código de " + p.nome + " no GitHub" }, ["código"])
      );
    }

    lista.append(item);
  });

  const ano = document.getElementById("ano");
  if (ano) ano.textContent = new Date().getFullYear();
})();
