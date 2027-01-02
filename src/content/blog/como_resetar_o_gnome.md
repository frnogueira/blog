---
title: "Como resetar o GNOME"
description: "Aprenda de forma simples como fazer backup, resetar o GNOME para as configurações padrão e restaurar seu estado anterior pelo terminal."
date: 2020-07-16
tags:
  - Linux
  - GNOME
  - Terminal
draft: false
---

O processo para resetar o ambiente gráfico GNOME é super simples! Com apenas alguns comandos no terminal, você pode fazer um backup das suas configurações atuais, restaurar o padrão de fábrica e até voltar atrás caso mude de ideia.

## Fazendo o backup do estado atual

Abra o terminal e, primeiramente, faça o backup do estado atual do GNOME executando:

```bash
dconf dump / > nome_do_backup
```

## Resetando o GNOME

Em seguida, execute o comando que irá resetar o GNOME:

```bash
dconf reset -f /
```

Pronto! GNOME limpo com as suas configurações padrão.

## Restaurando o backup

Caso queira retornar para o seu estado anterior, basta restaurar o backup executando:

```bash
dconf load / < nome_do_backup
```

GNOME restaurado com sucesso!