# Semana 04 — Partida condicionada

Comparar a partida de um motor em portas lógicas e em Ladder. Para autorizar o movimento, a partida precisa estar solicitada, a proteção fechada e a emergência liberada. [Abrir o projeto público no CircuitVerse](https://circuitverse.org/users/491186/projects/tp04-partida-condicionada-6a30507b-e015-4589-8f99-3a48ec67d84c)

## Da expressão ao circuito

| Sinal | Significado de 0 | Significado de 1 |
|---|---|---|
| S | Sem comando de partida | Partida solicitada |
| G | Proteção aberta | Proteção fechada |
| E | Emergência liberada | Emergência acionada |
| M | Motor sem autorização | Motor autorizado |

A expressão é `M = S AND G AND NOT E`. No CircuitVerse, E passa por uma inversora antes da porta AND. No PLC Simulator Online, os contatos S e G são normalmente abertos, o contato E é negado e os três ficam em série com a bobina M. Para reproduzir, aplique as oito combinações abaixo e leia M nas duas ferramentas.

## Testes da partida

| S | G | E | M esperado | CircuitVerse | Ladder |
|:-:|:-:|:-:|:-:|:-:|:-:|
| 0 | 0 | 0 | 0 | 0 | 0 |
| 0 | 0 | 1 | 0 | 0 | 0 |
| 0 | 1 | 0 | 0 | 0 | 0 |
| 0 | 1 | 1 | 0 | 0 | 0 |
| 1 | 0 | 0 | 0 | 0 | 0 |
| 1 | 0 | 1 | 0 | 0 | 0 |
| 1 | 1 | 0 | 1 | 1 | 1 |
| 1 | 1 | 1 | 0 | 0 | 0 |

Os oito resultados coincidiram. Na passagem de 110 para 111, acionar a emergência retirou a autorização mesmo com S e G mantidos em 1. [Tabela do CircuitVerse](img/tp04-tabela.jpg) · [CSV do PLC em ordem de execução](tp04-plc.csv) · [Ladder autorizado](img/tp04-ladder-110.jpg) · [Ladder com emergência](img/tp04-ladder-111.jpg)

![Oito leituras de M no circuito de partida do CircuitVerse](img/tp04-partida-8-casos.jpg)

## Verificação das portas isoladas

| A | B | AND | OR | NOT A |
|:-:|:-:|:-:|:-:|:-:|
| 0 | 0 | 0 | 0 | 1 |
| 0 | 1 | 0 | 1 | 1 |
| 1 | 1 | 1 | 1 | 0 |
| 1 | 0 | 0 | 1 | 0 |

As três saídas foram lidas separadamente para cada combinação. O modelo lógico local também reproduziu as oito autorizações da partida. [Capturas das portas](img/tp04-portas-4-casos.jpg) · [Verificação complementar](../validacao_local/resultados.csv)

## Arquivo do circuito

O [Verilog exportado pelo CircuitVerse](tp04-partida.v) contém as cinco entradas e as quatro saídas da montagem. Na conferência local das atribuições lógicas do arquivo, as 32 combinações das entradas reproduziram a tabela de partida e as três portas isoladas.

O projeto público foi reaberto pelo link acima. O Verilog gerado depois da publicação é idêntico ao arquivo deste repositório.

No [projeto compartilhado no PLC Simulator](https://app.plcsimulator.online/xOsPDA7oOt0Q7dPwtSyh), a segunda rede usa `S`, `G` e o contato negado `E` para comandar a bobina `M`. A mesma montagem reúne as semanas 04, 06 e 07.

[Enunciado da semana · Prof. Robson Calvetti](https://drive.google.com/file/d/15Bxx6BKft5TjG4fNIg67gLViRJeiwH5q/view) · [Índice das atividades](../README.md)
