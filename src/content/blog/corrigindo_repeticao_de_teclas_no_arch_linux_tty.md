---
title: "Como corrigir a repetição excessiva de teclas no TTY do Arch Linux"
description: "Aprenda a ajustar a taxa de repetição e o tempo de atraso do teclado diretamente no ambiente de instalação do Arch Linux usando o comando kbdrate."
date: 2026-12-30
tags:
  - Arch Linux
  - Linux
  - Terminal
  - TTY
draft: false
---

Ao iniciar o ambiente de instalação (TTY) do Arch Linux, é possível se deparar com um problema incômodo: cada toque no teclado registra múltiplos caracteres de uma vez. Esse comportamento costuma acontecer por dois motivos principais: a taxa de repetição padrão do teclado está sensível demais para o seu hardware ou há um conflito entre o kernel e o controlador do teclado (`i8042`).

## Ajustar direto no terminal com kbdrate

A forma mais rápida de contornar o problema é ajustar o comportamento do teclado diretamente pelo terminal. Se você conseguir digitar (mesmo precisando apagar os caracteres extras com a tecla **Backspace**), basta aumentar o tempo de atraso (*delay*) e reduzir a velocidade de repetição.

No prompt do Arch (`root@archiso`), execute o comando abaixo para definir um atraso de `500 ms` e uma taxa de apenas `5` caracteres por segundo:

```bash
kbdrate -d 500 -r 5
```

## Verificação

Após executar o comando, o terminal deve exibir uma mensagem de confirmação semelhante a esta:

> `Typematic Rate set to 5.0 cps (delay = 500 ms)`

Digite algumas letras soltas em seguida para confirmar que cada toque agora registra apenas um caractere.

Com esse ajuste simples usando o `kbdrate`, você consegue estabilizar a digitação no TTY e prosseguir normalmente com a instalação do Arch Linux. Caso o problema persista ou você queira uma solução definitiva após a instalação, vale investigar os parâmetros do controlador `i8042` no carregador de inicialização.