# Semana 4 — Partida condicionada

Atividade individual de Sistemas Automatizados. Os resultados observados estão identificados abaixo.

S = comando de partida; G = proteção fechada; E = emergência acionada; M = autorização do motor. A lógica de autorização é M = S AND G AND NOT E. Primeiro testar portas AND, OR e NOT isoladamente no CircuitVerse. Construir o circuito e reproduzir em Ladder com S e G normalmente abertos e E negada, em série com a bobina M.

| S | G | E | M esperado | CircuitVerse | Ladder |
|---|---|---|---|---|---|
| 0 | 0 | 0 | 0 | 0 (tabela) | 0 (execução) |
| 0 | 0 | 1 | 0 | 0 (tabela) | 0 (execução) |
| 0 | 1 | 0 | 0 | 0 (tabela) | 0 (execução) |
| 0 | 1 | 1 | 0 | 0 (tabela) | 0 (execução) |
| 1 | 0 | 0 | 0 | 0 (tabela) | 0 (execução) |
| 1 | 0 | 1 | 0 | 0 (tabela) | 0 (execução) |
| 1 | 1 | 0 | 1 | 1 (tabela) | 1 (execução) |
| 1 | 1 | 1 | 0 | 0 (tabela) | 0 (execução) |

Registrar os dois links próprios, capturas das combinações relevantes e diferenças observadas. Não incluir desafios adicionais de XOR, ventilação ou arbitragem. Modelo didático, não circuito de segurança certificado.

Fonte: [material oficial do Prof. Calvetti](https://drive.google.com/file/d/15Bxx6BKft5TjG4fNIg67gLViRJeiwH5q/view).

## Comparação das ferramentas

No CircuitVerse, a análise combinacional gerou a tabela abaixo do projeto e as oito combinações foram percorridas no editor. Com S=1, G=1 e E=0 a saída acendeu. A coluna CircuitVerse acima transcreve a tabela gerada. O projeto foi salvo no navegador. O link de compartilhamento da conta e os testes das portas isoladas ficam em aberto.

No PLC Simulator Online, o Ladder com S e G em série e E negada produziu M=1 apenas em 110. Os oito resultados coincidiram com a tabela do CircuitVerse, inclusive a desativação imediata ao mudar de 110 para 111.

[Tabela gerada no CircuitVerse](evidencias/tp04-tabela.jpg) · [Oito observações do PLC](evidencias/tp04-plc.csv)
