# Semana 7 — Partida temporizada

Material de estudo para revisão e validação pelo estudante. Os resultados esperados abaixo não representam testes já executados.

Criar START, STOP_OK, EMG_OK, TON T1 (PT=3 s) e MOTOR_DELAY. A entrada do TON é START AND STOP_OK AND EMG_OK. A bobina de saída segue T1.Q. Ao remover qualquer permissivo, o temporizador não retentivo deve zerar.

| Caso | Ação | Esperado | Obtido |
|---|---|---|---|
| T01 | START durante 2 s | Q=0 e saída=0 | Pendente |
| T02 | START durante 3 s | Q=1 e saída=1 | Pendente |
| T03 | STOP durante contagem | ET=0 e saída=0 | Pendente |
| T04 | Emergência com saída ligada | Saída=0 | Pendente |
| T05 | Liberar falha sem START | Saída=0 | Pendente |

Registrar ET, Q e saída em cada teste. Publicar link próprio do simulador, casos CSV e capturas pertinentes ao TON. Intermitência, CTU e demais extensões não incluídas; a página geral de evidências também cita essas extensões, confirmar com professor se forem cobradas.

Fonte: [material oficial do Prof. Calvetti](https://drive.google.com/file/d/1aAAJjfQKAnBg_l3YS_dTPwFVBHH0RDNd/view).

## Nova tentativa de execução
O editor foi redirecionado a Rungs Studio. Foram criadas variáveis e uma instância TIMER T1, mas a ordem das instruções não corresponde ao projeto e EMG_OK não foi atribuído. A unidade da predefinição 3 não foi verificada. O rascunho não está confirmado como salvo. Não houve execução válida dos testes.
