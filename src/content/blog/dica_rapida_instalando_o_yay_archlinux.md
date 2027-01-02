---
title: "Dica rápida: Instalando o YAY (Arch Linux)"
description: "Aprenda a instalar o YAY no Arch Linux a partir do AUR para ter acesso a diversos pacotes da comunidade."
date: 2020-07-17
tags:
   - Linux
   - Arch Linux
   - Terminal
   - yay
draft: false
---

Olá pessoas! Nesta dica rápida, vamos ver como instalar o YAY no Arch Linux diretamente pelo terminal.

## Dependências

Para a instalação do `yay`, suas dependências são:

* `base-devel`

* `git`

## Instalando o YAY

Para iniciar o processo, abra o terminal e digite o comando abaixo para baixar o código-fonte do YAY do AUR:

```bash
git clone https://aur.archlinux.org/yay.git

```

Em seguida, acesse a pasta criada:

```bash
cd yay

```

E digite:

```bash
makepkg -si

```
Agora, com o YAY instalado, você tem acesso a muitos outros programas da comunidade Arch Linux.