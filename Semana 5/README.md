# Semana 05 — Semáforo em GRAFCET

Representar um semáforo veicular como uma sequência de três etapas. Há uma cor ativa por vez. O ciclo começa em vermelho e retorna à etapa inicial após 21 segundos.

## Etapas e transições

| Etapa | Saída ativa | Quando avança | Destino |
|---|---|---|---|
| E0, inicial | Vermelho | Após 8 s em E0 | E1 |
| E1 | Verde | Após 10 s em E1 | E2 |
| E2 | Amarelo | Após 3 s em E2 | E0 |

No desenho, o contorno duplo identifica E0. Cada barra marca uma transição e a inscrição ao lado informa o tempo contado desde a ativação daquela etapa. Para percorrer o ciclo, comece em E0, avance somente quando o tempo da etapa atingir o limite e reinicie a contagem na próxima etapa. [Fonte editável](grafcet.drawio)

![GRAFCET do semáforo com as três ações, as barras de transição e o retorno a E0](grafcet.png)

## Percurso documental e resultados por cenário

| Caso | Condição | Próxima marcação esperada | Resultado no modelo JavaScript |
|---|---|---|---|
| T01 | E0 com 7,9 s | E0, vermelho | E0 |
| T02 | E0 com 8,0 s | E1, verde | E1 |
| T03 | E1 com 9,9 s | E1, verde | E1 |
| T04 | E1 com 10,0 s | E2, amarelo | E2 |
| T05 | E2 com 2,9 s | E2, amarelo | E2 |
| T06 | E2 com 3,0 s | E0, vermelho | E0 |
| T07 | Reinício durante E2 | E0, vermelho | E0 |

A leitura da fonte editável acompanhou as três barras. Em tempo acumulado de ciclo, E0 está marcada de 0 até antes de 8 s, E1 de 8 até antes de 18 s e E2 de 18 até antes de 21 s. Em 21 s, a última barra devolve a marcação a E0. Assim, em 8,1 s a cor é verde, em 18,1 s é amarela e em 21,1 s é vermelha. Na reinicialização, o contorno duplo determina E0. O teste JavaScript de reinício também retornou E0. Em falha, o projeto pressupõe a possibilidade de retornar ao vermelho se o hardware permitir. Os intervalos são parâmetros didáticos. [Notas de projeto](NOTAS.md) · [Código do modelo](../validacao_local/modelos.js) · [Resultados executados](../validacao_local/resultados.csv)

**Situação da entrega.** O [CSV do percurso documental](casos_teste.csv) registra os sete casos conferidos por leitura do GRAFCET. As saídas da última coluna da tabela acima vêm da execução separada do modelo JavaScript. Os tempos indicam transições do projeto, sem cronometragem de um semáforo físico.

[Enunciado da semana · Prof. Robson Calvetti](https://drive.google.com/file/d/1D6k-N5wZDGC1FtJXwEs0PAnkyTyrHSpD/view) · [Índice das atividades](../README.md)
