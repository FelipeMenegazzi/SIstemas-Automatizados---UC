# Semana 6 — Partida com selo

Atividade individual de Sistemas Automatizados. Os resultados observados estão identificados abaixo.

No PLC Simulator Online, crie START, STOP_OK, EMG_OK, OL_OK e MOTOR. Permissivos saudáveis valem 1. Monte contatos de permissivos em série antes da derivação START/MOTOR, com bobina MOTOR ao final.

```text
|--[STOP_OK]--[EMG_OK]--[OL_OK]--+--[START]--+--(MOTOR)--|
|                                +--[MOTOR]--+
```

| Caso | Ação | Esperado | Obtido |
|---|---|---|---|
| T01 | Partir com permissivos saudáveis | Motor ligado | MOTOR=1 |
| T02 | Soltar START | Retenção | START=0 e MOTOR=1 |
| T03 | STOP_OK=0 | Motor desligado | MOTOR=0 |
| T04 | EMG_OK=0 | Motor desligado | MOTOR=0 |
| T05 | START com emergência ativa | Motor desligado | START=1 e MOTOR=0 |

Testar também sobrecarga e retomada sem START. Não manter START acionado ao liberar a falha; discutir prevenção de religamento não intencional. Publicar link próprio e capturas de partida, selo, parada e emergência. Não incluir RUN/READY nem reversão adicional. Simulação lógica não comprova segurança funcional.

Fonte: [material oficial do Prof. Calvetti](https://drive.google.com/file/d/1CMZ3R_kyNFNiGYkceYQL-YtTW4_NngTm/view).

## Execução no PLC Simulator Online

Os sete casos conferem com o esperado. O registro segue a ordem de operação e inclui quatorze estados. O motor permaneceu ligado ao soltar START. Abrir STOP_OK, EMG_OK ou OL_OK desligou a bobina. START com emergência ativa manteve a bobina desligada. Após a liberação dos permissivos com START solto, o motor permaneceu parado.

[Casos T01–T07](casos_teste.csv) · [Estados observados no simulador](evidencias/tp06-plc.csv)

| Cenário no PLC | Observação |
|---|---|
| [Partida](evidencias/tp06-partida.jpg) | START = 1, MOTOR = 1 |
| [Selo](evidencias/tp06-selo.jpg) | START = 0, MOTOR = 1 |
| [Parada](evidencias/tp06-parada.jpg) | STOP_OK = 0, MOTOR = 0 |
| [Emergência](evidencias/tp06-emergencia.jpg) | EMG_OK = 0, MOTOR = 0 |
| [Partida bloqueada](evidencias/tp06-bloqueio.jpg) | START = 1 e EMG_OK = 0, MOTOR = 0 |
| [Sobrecarga](evidencias/tp06-sobrecarga.jpg) | OL_OK = 0, MOTOR = 0 |
| [Rearme](evidencias/tp06-rearme.jpg) | Permissivos saudáveis, START = 0, MOTOR = 0 |
