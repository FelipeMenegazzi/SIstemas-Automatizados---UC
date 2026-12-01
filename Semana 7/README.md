# Semana 7 — Partida temporizada

Atividade individual de Sistemas Automatizados. Os resultados observados estão identificados abaixo.

Criar START, STOP_OK, EMG_OK, TON T1 (PT=3 s) e MOTOR_DELAY. A entrada do TON é START AND STOP_OK AND EMG_OK. A bobina de saída segue T1.Q. Ao remover qualquer permissivo, o temporizador não retentivo deve zerar.

| Caso | Ação | Esperado | Obtido |
|---|---|---|---|
| T01 | START durante 2 s | Q=0 e saída=0 | ET=1980 ms Q=0 saída=0 aos 2015 ms de observação |
| T02 | START durante 3 s | Q=1 e saída=1 | ET=3000 ms Q=1 saída=1 |
| T03 | STOP durante contagem | ET=0 e saída=0 | ET=0 Q=0 saída=0 |
| T04 | Emergência com saída ligada | Saída=0 | ET=0 Q=0 saída=0 |
| T05 | Liberar falha sem START | Saída=0 | ET=0 Q=0 saída=0 |

Registrar ET, Q e saída em cada teste. Publicar link próprio do simulador, casos CSV e capturas pertinentes ao TON. Intermitência, CTU e demais extensões não incluídas; a página geral de evidências também cita essas extensões, confirmar com professor se forem cobradas.

Fonte: [material oficial do Prof. Calvetti](https://drive.google.com/file/d/1aAAJjfQKAnBg_l3YS_dTPwFVBHH0RDNd/view).

## Execução no PLC Simulator Online

O TON foi configurado em milissegundos, com PT = 3000. A leitura feita aos 2015 ms de observação mostrou ET = 1980 ms, Q = 0 e MOTOR_DELAY = 0. Aos 3063 ms de observação, ET atingiu 3000 ms, Q = 1 e a bobina ligou. A emergência zerou o TON e desligou a saída. O teste de STOP durante a contagem ocorreu em um segundo ciclo, com tempo de observação contado novamente a partir da partida.

[Casos T01–T05](casos_teste.csv) · [Amostras de ET, Q e saída](evidencias/tp07-plc.csv)

[TON com ET = 3000 ms e saída ligada](evidencias/tp07-ativado.jpg) · [Reset por emergência](evidencias/tp07-reset.jpg)
