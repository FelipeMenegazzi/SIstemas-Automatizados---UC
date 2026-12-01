# Semana 06 — Partida com selo em Ladder

Manter o motor ligado depois de soltar START e desligá-lo quando qualquer proteção abrir. O ensaio foi executado no PLC Simulator Online.

## Entradas, saída e selo

| Tag | Função | Significado de 1 |
|---|---|---|
| START | Comando momentâneo | Botão pressionado |
| STOP_OK | Permissivo de parada | Parada liberada |
| EMG_OK | Permissivo de emergência | Emergência liberada |
| OL_OK | Proteção de sobrecarga | Sobrecarga ausente |
| MOTOR | Bobina e contato auxiliar | Comando de motor ligado |

Os três permissivos estão em série antes da derivação. O contato START e o contato auxiliar MOTOR estão em paralelo. A relação por varredura é `MOTOR_próximo = STOP_OK ∧ EMG_OK ∧ OL_OK ∧ (START ∨ MOTOR_anterior)`. Ao abrir uma proteção, o contato auxiliar perde o selo. No ensaio de rearme, START estava solto.

![Ladder durante a retenção, com START solto e MOTOR energizado](capturas/tp06-selo.jpg)

## Sete casos no PLC

| Caso | Ação | MOTOR esperado | Observado |
|---|---|:-:|---|
| T01 | Pressionar START com os três permissivos | 1 | [1 · partida](capturas/tp06-partida.jpg) |
| T02 | Soltar START com o motor ligado | 1 | [1 · selo](capturas/tp06-selo.jpg) |
| T03 | Abrir STOP_OK | 0 | [0 · parada](capturas/tp06-parada.jpg) |
| T04 | Abrir EMG_OK com o motor ligado | 0 | [0 · emergência](capturas/tp06-emergencia.jpg) |
| T05 | Pressionar START com emergência ativa | 0 | [0 · partida bloqueada](capturas/tp06-bloqueio.jpg) |
| T06 | Abrir OL_OK com o motor ligado | 0 | [0 · sobrecarga](capturas/tp06-sobrecarga.jpg) |
| T07 | Restabelecer os permissivos com START solto | 0 | [0 · rearme](capturas/tp06-rearme.jpg) |

Para repetir T03, T04 e T06, parta novamente o motor antes de abrir a proteção seguinte. A liberação com START mantido pode gerar nova partida pela própria equação. A evidência de T07 corresponde ao rearme com START solto. [Casos de teste](casos_teste.csv) · [14 estados em ordem de execução](tp06-plc.csv) · [Modelo lógico complementar](../validacao_local/resultados.csv)

No [projeto compartilhado no PLC Simulator](https://app.plcsimulator.online/xOsPDA7oOt0Q7dPwtSyh), a primeira rede contém o selo. O contato `MOTOR` fica em paralelo com `START`, após `STOP_OK`, `EMG_OK` e `OL_OK`.

[Enunciado da semana · Prof. Robson Calvetti](https://drive.google.com/file/d/1CMZ3R_kyNFNiGYkceYQL-YtTW4_NngTm/view) · [Índice das atividades](../README.md)
