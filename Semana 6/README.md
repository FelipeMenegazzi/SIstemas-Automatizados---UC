# Semana 6 — Partida com selo

Material de estudo para revisão e validação pelo estudante. Os resultados esperados abaixo não representam testes já executados.

No PLC Simulator Online, crie START, STOP_OK, EMG_OK, OL_OK e MOTOR. Permissivos saudáveis valem 1. Monte contatos de permissivos em série antes da derivação START/MOTOR, com bobina MOTOR ao final.

```text
|--[STOP_OK]--[EMG_OK]--[OL_OK]--+--[START]--+--(MOTOR)--|
|                                +--[MOTOR]--+
```

| Caso | Ação | Esperado | Obtido |
|---|---|---|---|
| T01 | Partir com permissivos saudáveis | Motor ligado | Pendente |
| T02 | Soltar START | Retenção | Pendente |
| T03 | STOP_OK=0 | Motor desligado | Pendente |
| T04 | EMG_OK=0 | Motor desligado | Pendente |
| T05 | START com emergência ativa | Motor desligado | Pendente |

Testar também sobrecarga e retomada sem START. Não manter START acionado ao liberar a falha; discutir prevenção de religamento não intencional. Publicar link próprio e capturas de partida, selo, parada e emergência. Não incluir RUN/READY nem reversão adicional. Simulação lógica não comprova segurança funcional.

Fonte: [material oficial do Prof. Calvetti](https://drive.google.com/file/d/1CMZ3R_kyNFNiGYkceYQL-YtTW4_NngTm/view).

## Nova tentativa de execução
O navegador abriu o editor e iniciou a inserção de instruções, mas não retornou montagem válida ou resultados verificáveis. Testes no PLC continuam pendentes.
