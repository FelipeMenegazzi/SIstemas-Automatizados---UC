# Semana 4 — Partida condicionada

Atividade individual de Sistemas Automatizados. Os resultados observados estão identificados abaixo.

S = comando de partida; G = proteção fechada; E = emergência acionada; M = autorização do motor. A lógica de autorização é M = S AND G AND NOT E. Primeiro testar portas AND, OR e NOT isoladamente no CircuitVerse. Construir o circuito e reproduzir em Ladder com S e G normalmente abertos e E negada, em série com a bobina M.

| S | G | E | M esperado | CircuitVerse | Ladder |
|---|---|---|---|---|---|
| 0 | 0 | 0 | 0 | 0 (execução) | 0 (execução) |
| 0 | 0 | 1 | 0 | 0 (execução) | 0 (execução) |
| 0 | 1 | 0 | 0 | 0 (execução) | 0 (execução) |
| 0 | 1 | 1 | 0 | 0 (execução) | 0 (execução) |
| 1 | 0 | 0 | 0 | 0 (execução) | 0 (execução) |
| 1 | 0 | 1 | 0 | 0 (execução) | 0 (execução) |
| 1 | 1 | 0 | 1 | 1 (execução) | 1 (execução) |
| 1 | 1 | 1 | 0 | 0 (execução) | 0 (execução) |

Registrar os dois links próprios, capturas das combinações relevantes e diferenças observadas. Não incluir desafios adicionais de XOR, ventilação ou arbitragem. Modelo didático, não circuito de segurança certificado.

Fonte: [material oficial do Prof. Calvetti](https://drive.google.com/file/d/15Bxx6BKft5TjG4fNIg67gLViRJeiwH5q/view).

## Comparação das ferramentas

No CircuitVerse, a análise combinacional gerou a tabela da partida condicionada. As oito combinações também foram aplicadas diretamente às entradas S, G e E. A coluna CircuitVerse registra a leitura de M no circuito em execução. O projeto com os dois circuitos abaixo foi salvo no navegador. O link de projeto vinculado à conta exige autenticação.

No PLC Simulator Online, o Ladder com S e G em série e E negada produziu M=1 apenas em 110. Os oito resultados coincidiram com a tabela do CircuitVerse, inclusive a desativação imediata ao mudar de 110 para 111.

[Tabela gerada no CircuitVerse](evidencias/tp04-tabela.jpg) · [Oito observações do PLC](evidencias/tp04-plc.csv)

## Portas isoladas

No segundo circuito, A e B alimentaram três saídas independentes. Foram aplicadas quatro combinações, com leitura direta de cada saída.

| A | B | AND | OR | NOT A |
|---|---|---|---|---|
| 0 | 0 | 0 | 0 | 1 |
| 0 | 1 | 0 | 1 | 1 |
| 1 | 1 | 1 | 1 | 0 |
| 1 | 0 | 0 | 1 | 0 |

[Capturas das quatro combinações de portas](evidencias/tp04-portas-4-casos.jpg) · [Capturas das oito combinações de partida](evidencias/tp04-partida-8-casos.jpg)

[PLC com autorização em 110](evidencias/tp04-ladder-110.jpg) · [PLC com emergência em 111](evidencias/tp04-ladder-111.jpg)
