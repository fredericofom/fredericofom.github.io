# fredericofom.github.io

Página estilo Linktree com links para os meus projetos pessoais, publicada pelo GitHub Pages em **https://fredericofom.github.io**.

É só HTML, CSS e JavaScript puro (`index.html`, `style.css`, `script.js`), sem build e sem dependências.

## Adicionar um projeto

Edite o array `projetos` no topo de `script.js` e acrescente um bloco:

```js
{
  nome: "Nome do projeto",
  descricao: "Uma frase curta.",
  icone: "🚀",
  url: "https://endereco-publicado.exemplo/",
  repo: "https://github.com/fredericofom/repositorio",
  repoPublico: true // false esconde o link "código"
},
```

Projetos com `url: "TODO"` não aparecem na página. Nome e bio ficam no `<header>` do `index.html`.
