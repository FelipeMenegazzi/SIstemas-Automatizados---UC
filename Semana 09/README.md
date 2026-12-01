# Semana 09 — Projeto de rede industrial

Interligar a supervisão e duas células industriais a 120 m, em ambiente com interferência eletromagnética, com previsão de quatro novos nós e tolerância de parada de 15 minutos. O projeto é documental. [Diagrama em PDF](diagrama/rede.pdf) · [Fonte no diagrams.net](diagrama/rede.drawio) · [Planilha de endereçamento, matriz, riscos e testes](planilhas/enderecamento.xlsx)

## Arquitetura e endereçamento

| Zona | Segmento | Interfaces e endereços |
|---|---|---|
| Supervisão | VLAN 10 · 10.20.10.0/24 | GW-L3 10.20.10.1, SW-SUP 10.20.10.2, SCADA 10.20.10.20 |
| Célula A | VLAN 30 · 10.20.30.0/24 | GW-L3 .1, SW-A .2, CLP-A .10, HMI-A .20, remotas .31 e .32, inversores .41 a .43. Reserva de .51 a .54. |
| Célula B | VLAN 40 · 10.20.40.0/24 | GW-L3 .1, SW-B .2 e gateway Ethernet/RS-485 .10. No trecho serial, GW-B é o mestre e CTRL-B usa o ID RTU 5. |

O backbone em fibra liga as células ao roteamento de camada 3. A fibra atende à distância prevista e evita acoplamento eletromagnético no trecho. Na célula A, o switch atende os dispositivos de E/S e inversores por PROFINET e a HMI por Ethernet. Na B, o gateway preserva a interface Modbus RTU do controlador legado. As regras de acesso entre as VLANs dependem da configuração de roteamento e ACL.

## Seleção de protocolo e riscos

| Critério | Peso | Modbus RTU | PROFINET | Ethernet comum |
|---|:-:|:-:|:-:|:-:|
| Compatibilidade na célula A | 5 | 1 | 5 | 3 |
| Atualização cíclica | 5 | 2 | 5 | 2 |
| Diagnóstico | 4 | 2 | 5 | 3 |
| Distância e interferência | 4 | 3 | 4 | 4 |
| Integração e custo | 3 | 4 | 3 | 4 |
| Expansão | 3 | 2 | 5 | 4 |
| **Total ponderado** | | **53** | **110** | **77** |

As notas são estimativas de projeto. A compatibilidade é eliminatória. PROFINET atende às interfaces cíclicas da célula A e Modbus RTU atende à interface serial da B. O switch A, o gateway B, a fibra, a alimentação e o roteador concentram falhas. A planilha propõe equipamento reserva, cópia das configurações, verificação da alimentação e autonomia local. A meta de recuperação de 15 minutos depende de ensaio cronometrado.

## Resultados no modelo documental

| Caso | Resultado previsto | Verificação e resultado obtido |
|---|---|---|
| T01 · Todos os enlaces ativos | Existir caminho entre os nós | O grafo do diagrama conecta 14 de 14 nós a partir do SCADA. |
| T02 · Desconectar GW-B | Perder acesso ao legado, mantendo A alcançável | Restaram 12 de 14 nós alcançáveis a partir do SCADA. GW-B ficou desconectado e CTRL-B isolado. |
| T03 · Repetir IP do CLP-A | Identificar a duplicidade e propor endereço livre | O conflito em 10.20.30.10 foi identificado. A correção proposta para o equipamento conflitante, 10.20.30.51, estava livre no plano. |
| T04 · Remover a fibra de A | Preservar o caminho de comunicação local | O CLP continuou conectado no grafo ao switch, à HMI, às duas remotas e aos três inversores. O funcionamento autônomo depende do programa e da configuração. |
| T05 · Incluir um nó na célula A | Usar a reserva sem renumerar | Em uma cópia do modelo, o novo nó foi ligado ao SW-A com 10.20.30.52. O IP estava livre e o grafo passou a 15 nós alcançáveis sem alterar os demais endereços. |

![Comparação do alcance de cada nó no grafo normal e com o gateway B desconectado](evidencias/alcance-no-modelo.png)

[Registro documental original de T01 a T04](testes/verificacao_documental.md) · [Casos documentais e situação dos ensaios em rede](testes/casos_teste.csv)

**Situação da entrega.** Os cinco cenários têm resultado documental neste README. O CSV distingue a verificação documental dos ensaios em rede. A aba Testes da planilha conserva o roteiro original de bancada T01–T04. Não há medição de tráfego, latência ou tempo de recuperação. O enunciado define a entrega como projeto documental.

[Enunciado da semana · Prof. Robson Calvetti](https://drive.google.com/file/d/10YcaSFoi_WXUxfyV-Lhtw-oFXdbZAcPt/view) · [Índice das atividades](../README.md)
