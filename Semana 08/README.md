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

| Caso | Condição e resposta prevista | Evidência no arquivo | Resultado em Present |
|---|---|---|---|
| T01 | 58%, GOOD · normal e comandos visíveis | [Processo normal](evidencias/processo-normal.png) | Confirmado visualmente em sessão anterior |
| T02 | 78% · atenção H | Processo H exibe 78% e ATENÇÃO H | Clique pendente |
| T03 | 92% · alarme HH destacado e listado | [Processo HH](evidencias/processo-hh.png) e [lista de alarmes](evidencias/alarmes.png) | Clique pendente |
| T04 | Comunicação BAD · dado inválido e comandos bloqueados | [Falha de comunicação](evidencias/falha-comunicacao.png) | Clique pendente |
| T05 | Parar P-101 · exibir confirmação específica | A tela pergunta “Parar a bomba P-101?” e mostra as duas opções | Clique pendente |

![Tela Processo do supervisório com nível normal de 58%](evidencias/processo-normal.png)

[Casos de teste em CSV](testes/casos_teste.csv) · [Tela Manutenção](evidencias/manutencao.png) · [Origem das capturas](evidencias/README.md)

**Apresentação offline.** Baixe o [supervisório em HTML](prototipo/supervisorio-r101.html) e abra-o no navegador. As oito telas funcionam com clique ou teclado. Seis usam exportações do projeto. As telas Processo H e Processo parado usam o desenho de Processo com os textos e estados dos respectivos frames. Os 34 destinos e as áreas de clique foram conferidos no HTML.

**Pendências.** Executar T02–T05 em Present e confirmar o acesso de visualização por quem receber o link. Na última tentativa, o navegador ficou em carregamento por falha de inicialização do WebGL.

[Enunciado da semana · Prof. Robson Calvetti](https://drive.google.com/file/d/1dGub1SgLG6ow-JXdC2GyvxlerBF-0XfF/view) · [Índice das atividades](../README.md)
