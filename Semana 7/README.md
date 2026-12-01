# Semana 07 — Partida temporizada com TON

Atrasar a partida em três segundos e cancelar a temporização se um permissivo abrir. O ensaio usa o temporizador não retentivo T1 no PLC Simulator Online.

## Sinais e operação

| Elemento | Função |
|---|---|
| START, STOP_OK, EMG_OK | A contagem começa quando os três sinais estão em 1. |
| T1.IN | Recebe `START AND STOP_OK AND EMG_OK`. |
| PT e ET | PT é o tempo programado, fixado em 3000 ms. ET é o tempo acumulado no simulador. |
| T1.Q e MOTOR_DELAY | Q aciona a saída quando ET atinge PT. Perder a condição de entrada zera o tempo e desliga a saída. |

Para reproduzir, mantenha os permissivos em 1, acione START e observe ET, Q e MOTOR_DELAY. Abra STOP durante uma contagem. Em outra partida, aguarde Q ligar antes de acionar a emergência.

## Cinco casos no PLC

| Caso | Ação | Esperado | ET observado | Q | MOTOR_DELAY |
|---|---|---|---:|:-:|:-:|
| T01 | Observar após aproximadamente 2 s | Saída desligada | 1980 ms | 0 | 0 |
| T02 | Manter START até PT | Saída ligada | 3000 ms | 1 | 1 |
| T03 | Abrir STOP_OK durante a contagem | Zerar e desligar | 0 ms | 0 | 0 |
| T04 | Acionar emergência com saída ligada | Zerar e desligar | 0 ms | 0 | 0 |
| T05 | Liberar a falha com START solto | Permanecer desligada | 0 ms | 0 | 0 |

T01 foi registrado aos 2015 ms de observação e T02 aos 3063 ms. A tabela informa o ET exibido pelo temporizador. T03 foi feito em um segundo ciclo. [Casos de teste](casos_teste.csv) · [Medições de ET, Q e saída](evidencias/tp07-plc.csv) · [Reset por emergência](evidencias/tp07-reset.jpg) · [Modelo lógico complementar](../validacao_local/resultados.csv)

![Temporizador com PT e ET em 3000 ms e saída ligada](evidencias/tp07-ativado.jpg)

**Pendência.** Publicar o link compartilhável do programa no PLC Simulator Online. A entrega aqui documenta o exercício obrigatório do atraso de partida. Intermitência, contador CTU e a sequência adicional aparecem como extensões no roteiro.

[Enunciado da semana · Prof. Robson Calvetti](https://drive.google.com/file/d/1aAAJjfQKAnBg_l3YS_dTPwFVBHH0RDNd/view) · [Índice das atividades](../README.md)
