# Semana 4 — Partida condicionada

Material de estudo para revisão e validação pelo estudante. Os resultados esperados abaixo não representam testes já executados.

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

## Execução no CircuitVerse

Circuito gerado por Tools > Combinational Analysis, com S, G, E e M. As oito linhas da tabela-verdade foram verificadas na ferramenta: apenas S=1, G=1, E=0 produz M=1. O projeto não foi salvo na conta por falta de autenticação; captura, link próprio persistente, identificação final dos componentes e comparação com PLC continuam pendentes. O link genérico do editor não é um projeto salvo.

O Ladder equivalente e as portas isoladas ainda precisam ser executados. A geração da tabela no CircuitVerse não representa oito testes individuais em um projeto salvo.
