# Semana 08 — Supervisório R-101

O supervisório mostra o nível do tanque R-101, a qualidade da medição e o estado da bomba P-101. A tela Processo reúne a operação, a tela Alarmes lista as ocorrências e a tela Manutenção apresenta os permissivos e o último comando. [Abrir no Figma](https://www.figma.com/design/IlMQtxB4Q9fQk4JgDBzCgU?node-id=1-219) · [Ver todas as telas no editor](https://www.figma.com/design/IlMQtxB4Q9fQk4JgDBzCgU?node-id=0-1) · [Abrir em Present](https://www.figma.com/proto/IlMQtxB4Q9fQk4JgDBzCgU?node-id=1-219&starting-point-node-id=1%3A219) · [Link em texto](prototipo/link-figma.txt)

## O que o operador vê

| Tela | Dados e decisões |
|---|---|
| Processo | Nível em %, qualidade, comunicação, estado e modo da bomba. O protótipo identifica os modos manual, automático e local. |
| Alarmes | Horário, equipamento, prioridade, reconhecimento e ação proposta. Em nível alto, verificar a tendência. Em alto-alto, interromper o enchimento. |
| Manutenção | Qualidade da comunicação, permissão de comando remoto, último comando, retorno da bomba e perfil de acesso. |

O projeto tem oito telas ao contar os estados de Processo e a confirmação de parada. Alarmes e Manutenção voltam a Processo em um clique. Cancelar a parada retorna à operação. Confirmar leva ao estado **Processo parado**, de onde **Partir** retorna à operação. Com comunicação BAD, as ações remotas de partida e parada ficam bloqueadas. [34 ligações entre telas](evidencias/navegacao.csv)

## Dicionário de tags

| Tag | Tipo | Acesso | Significado |
|---|---|---|---|
| LT_101.PV | REAL | Leitura | Nível medido, em % |
| LT_101.QUALITY | ENUM | Leitura | Qualidade do nível |
| P_101.CMD | BOOL | Leitura e escrita | Comando da bomba |
| P_101.STATUS | ENUM | Leitura | Retorno da bomba |
| P_101.MODE | ENUM | Leitura | Modo de controle |
| COMM_PLC | ENUM | Leitura | Qualidade da comunicação com o CLP |

[Dicionário em CSV](testes/tags.csv)

## Cenários e evidências

A captura do arquivo de design reúne as oito telas. Na última linha, a tela **Confirmar parada** identifica a bomba P-101 e oferece **Cancelar** e **Confirmar**.

![Oito telas do supervisório no editor do Figma](evidencias/visao-geral-figma.webp)

| Caso | Instante no vídeo | Resultado observado em Present |
|---|---|---|
| T01 · Operação normal | 00:01 | A tela Processo exibe 58%, qualidade GOOD, bomba em RUN e os comandos de operação. |
| T02 · Nível alto | 00:07 | Ao selecionar 78% H, a tela muda para Processo H e mostra 78% e ATENÇÃO H. |
| T03 · Nível alto-alto | 00:10 e 00:42 | Processo HH exibe 92% e ALARME HH. Mais tarde, a tela Alarmes lista HH para R-101, com prioridade alta e sem reconhecimento. |
| T04 · Falha de comunicação | 00:14 | Processo BAD substitui o nível por `--- %`, indica qualidade e comunicação BAD e exibe “Comandos remotos bloqueados”. Os botões de partida e parada ficam indisponíveis nessa tela. |
| T05 · Parada da bomba | 00:21 e 00:25 | Após o comando Parar P-101, aparece “Parar a bomba P-101?”. Ao confirmar, a tela muda para Processo parado e a bomba passa a STOP. |

[Assistir à gravação dos cinco testes em Present](evidencias/validacao-present.mp4?raw=true) · [Abrir o arquivo de vídeo](evidencias/validacao-present.mp4)

![Tela Processo do supervisório com nível normal de 58%](evidencias/processo-normal.png)

[Casos de teste em CSV](testes/casos_teste.csv) · [Tela Manutenção](evidencias/manutencao.png) · [Origem das capturas](evidencias/README.md)

**Apresentação offline.** Baixe o [supervisório em HTML](prototipo/supervisorio-r101.html) e abra-o no navegador. As oito telas funcionam com clique ou teclado. Seis usam exportações do projeto. As telas Processo H e Processo parado usam o desenho de Processo com os textos e estados dos respectivos frames. Os 34 destinos e as áreas de clique foram conferidos no HTML.

**Acesso pelo link.** Felipe executou os cinco casos com a conta que pode editar o projeto. Em uma verificação separada da gravação, em 1 de dezembro de 2026, Felipe confirmou que o link de apresentação abriu diretamente na tela Processo, com o tanque R-101 a 58%.

[Enunciado da semana · Prof. Robson Calvetti](https://drive.google.com/file/d/1dGub1SgLG6ow-JXdC2GyvxlerBF-0XfF/view) · [Índice das atividades](../README.md)
