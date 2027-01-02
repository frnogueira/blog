---
title: "Como identificar se o disco é SSD ou HDD no Arch Linux"
description: "Aprenda a usar o comando lsblk no terminal do Arch Linux para verificar rapidamente se o seu armazenamento interno é um SSD ou um HD mecânico."
date: 2027-01-02
tags:
  - Arch Linux
  - Linux
  - Terminal
  - Hardware
draft: false
---

Durante a instalação ou manutenção do Arch Linux, pode ser necessário confirmar rapidamente o tipo de disco instalado na máquina. Felizmente, você pode fazer essa verificação direto no terminal usando o comando `lsblk`, que já vem disponível por padrão no ambiente de instalação.

## Executando o comando

Para listar apenas os dispositivos de bloco principais com as informações relevantes sobre o tipo de armazenamento e conexão, execute o seguinte comando no terminal:

```bash
lsblk -d -o name,rota,tran,size,model
```

## Como interpretar o resultado

A saída do comando exibirá uma tabela com as colunas solicitadas. Veja o que observar em cada uma delas:

- **ROTA (Rotacional):** é o indicador principal para diferenciar o tipo de disco.
  - `0` = **SSD** (sem partes mecânicas).
  - `1` = **HD mecânico (HDD)** tradicional.
- **TRAN (Transporte):** mostra o tipo de conexão (`sata`, `nvme` ou `usb`), o que ajuda a ignorar o seu pendrive de instalação na listagem.
- **MODEL e SIZE:** exibem o modelo exato e a capacidade total do disco para confirmação. Se o nome na coluna `NAME` começar com `nvme` (ex.: `nvme0n1`), trata-se de um **SSD NVMe**.

> **Verificação rápida:** localize a linha correspondente ao disco interno (onde a coluna `TRAN` for `sata` ou `nvme`) e confira se o número na coluna `ROTA` é `0` ou `1`.

Com um único comando `lsblk`, você consegue identificar com segurança o hardware de armazenamento no Arch Linux sem precisar instalar pacotes extras, evitando erros na hora de particionar ou configurar o sistema.