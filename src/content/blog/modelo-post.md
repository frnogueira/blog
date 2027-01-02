---
# Modelo de post — duplique este arquivo, renomeie (ex.: meu-novo-post.md),
# preencha os campos abaixo e mude `draft` para `false` quando quiser publicar.
title: "Título do Post"
description: "Uma frase curta resumindo o assunto do post (aparece nos cards, na busca e no preview das redes sociais)."
date: 2027-01-01
tags:
  - Linux
  - Terminal
draft: true
---

Escreva aqui o parágrafo de introdução. Todo o texto dos parágrafos é exibido automaticamente de forma justificada. Um bom primeiro parágrafo apresenta o contexto e convida o leitor a continuar lendo antes da primeira seção.

## Primeira seção

Cada título de nível 2 (`##`) entra automaticamente no sumário lateral (em telas maiores). Mantenha os títulos curtos e objetivos para facilitar a navegação.

Você pode usar **negrito**, *itálico*, `código inline` e [links externos](https://astro.build) normalmente em Markdown.

## Comandos no terminal

Blocos de código ganham destaque de sintaxe de acordo com o tema escolhido e um botão **copiar** no topo para facilitar colar direto no terminal:

```bash
sudo apt update && sudo apt upgrade -y
ls -la ~/.config
```

Você também pode adicionar trechos em outras linguagens, informando o nome após as três crases:

```js
function saudar(nome) {
  return `Olá, ${nome}!`;
}

console.log(saudar('mundo'));
```

## Listas e citações

Lista não ordenada:

- Primeiro item
- Segundo item
- Terceiro item

Lista numerada:

1. Duplicar este arquivo em `src/content/blog/`
2. Renomear com um slug curto em minúsculas (ex.: `dicas-bash.md`)
3. Editar título, descrição, data, tags e conteúdo
4. Alterar `draft: true` para `draft: false` para publicar

> Use citações em bloco para destacar uma observação importante, um aviso ou uma referência.

<!--
Para inserir imagens:
1. Coloque o arquivo em `public/assets/nome-da-imagem.png`
2. Referencie no post assim:
![Descrição acessível da imagem](/assets/nome-da-imagem.png)
-->

## Conclusão

Finalize resumindo a ideia principal ou deixando um link útil para o leitor aprofundar o assunto.
