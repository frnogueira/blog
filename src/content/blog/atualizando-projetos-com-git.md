---
title: "Atualizando projetos com Git pelo terminal"
description: "Um guia prático e direto com os comandos essenciais do Git para manter seus projetos sincronizados pelo terminal."
date: 2027-01-01
tags:
  - Git
  - Terminal
  - Linux
draft: false
---

Manter um projeto atualizado no GitHub (ou em qualquer outro servidor Git) pelo terminal é mais simples e rápido do que parece. Depois que os comandos entram na memória muscular, o fluxo inteiro leva poucos segundos — sem depender de interfaces pesadas e com total controle sobre o que está sendo enviado.

## Verificando o estado do repositório

Antes de alterar ou enviar qualquer arquivo, o primeiro hábito saudável é checar o estado atual do projeto. Assim você vê rapidamente o que foi modificado, criado ou apagado:

```bash
git status
```

Se quiser conferir exatamente quais linhas mudaram antes de registrar o commit, use:

```bash
git diff
```

## Trazendo alterações remotas

Quando você trabalha em mais de um computador — ou faz alguma edição rápida direto no navegador — é boa prática puxar as novidades do repositório remoto antes de enviar as suas:

```bash
git pull
```

Esse comando evita a maioria dos conflitos desnecessários e mantém sua cópia local alinhada com a branch principal.

## Adicionando e registrando mudanças

Depois de conferir as alterações, adicione os arquivos que farão parte do próximo commit. Para incluir tudo o que foi alterado no diretório atual:

```bash
git add .
```

Se preferir enviar apenas um arquivo específico, informe o caminho dele:

```bash
git add src/content/blog/meu-post.md
```

Em seguida, registre as mudanças com uma mensagem clara e objetiva:

```bash
git commit -m "Adiciona novo post sobre Git"
```

## Enviando para o repositório remoto

Com o commit criado localmente, basta enviar as alterações para o servidor remoto:

```bash
git push
```

Caso esteja usando uma branch específica pela primeira vez, defina o upstream com `-u`:

```bash
git push -u origin main
```

## Fluxo rápido para o dia a dia

Na rotina normal, depois de editar seu projeto (ou escrever um novo post aqui no blog), a sequência completa se resume a quatro comandos:

```bash
git pull
git status
git add .
git commit -m "Atualiza conteúdo do projeto"
git push
```

> Dica: mensagens de commit curtas e descritivas ajudam muito quando você precisa revisar o histórico meses depois com `git log --oneline`.

## Quando o push é rejeitado

Se o remoto recebeu alterações enquanto você trabalhava localmente, o `git push` pode ser recusado. Nesse caso, sincronize aplicando seus commits por cima do histórico mais recente e envie novamente:

```bash
git pull --rebase
git push
```

E se você apenas quiser desfazer uma edição local ainda não adicionada ao commit em um arquivo específico:

```bash
git restore caminho/do/arquivo
```

## Conclusão

Com `git status`, `git pull`, `git add`, `git commit` e `git push`, você resolve quase todo o ciclo diário de atualização de projetos pelo terminal. Guarde este guia como referência rápida e aproveite o botão de copiar em cada bloco para agilizar seus comandos.
