# Semana 4 — Partida condicionada

Material de estudo e implementação assistida por IA, para revisão e validação pelo estudante. Os resultados esperados abaixo não representam testes já executados.

S = comando de partida; G = proteção fechada; E = emergência acionada; M = autorização do motor. A lógica de autorização é M = S AND G AND NOT E. Primeiro testar portas AND, OR e NOT isoladamente no CircuitVerse. Construir o circuito e reproduzir em Ladder com S e G normalmente abertos e E negada, em série com a bobina M.

| S | G | E | M esperado | CircuitVerse | Ladder |
|---|---|---|---|---|---|
| 0 | 0 | 0 | 0 | Pendente | Pendente |
| 0 | 0 | 1 | 0 | Pendente | Pendente |
| 0 | 1 | 0 | 0 | Pendente | Pendente |
| 0 | 1 | 1 | 0 | Pendente | Pendente |
| 1 | 0 | 0 | 0 | Pendente | Pendente |
| 1 | 0 | 1 | 0 | Pendente | Pendente |
| 1 | 1 | 0 | 1 | Pendente | Pendente |
| 1 | 1 | 1 | 0 | Pendente | Pendente |

Registrar os dois links próprios, capturas das combinações relevantes e diferenças observadas. Não incluir desafios adicionais de XOR, ventilação ou arbitragem. Modelo didático, não circuito de segurança certificado.

Fonte: [material oficial do Prof. Calvetti](https://drive.google.com/file/d/15Bxx6BKft5TjG4fNIg67gLViRJeiwH5q/view).
