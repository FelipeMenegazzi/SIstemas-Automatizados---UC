# Semana 8 — Supervisório R-101

Material de estudo para revisão e validação pelo estudante. Os resultados esperados abaixo não representam testes já executados.

Criar no Figma três frames navegáveis: Processo (tanque, nível, qualidade, bomba, modo, comandos e comunicação); Alarmes (horário, origem, prioridade, reconhecimento, ação); Manutenção (permissivos, comunicação, último comando/retorno e perfil). Navegação bidirecional via Processo. Confirmação específica para parar P-101.

Dicionário mínimo: LT_101.PV (REAL, %, R), LT_101.QUALITY (ENUM, R), P_101.CMD (BOOL, RW), P_101.STATUS (ENUM, R), P_101.MODE (ENUM, R), COMM_PLC (ENUM, R).

| Caso | Estímulo | Esperado | Obtido |
|---|---|---|---|
| T01 | 58%, GOOD | Normal, comandos disponíveis | Pendente |
| T02 | 78% | Atenção H | Pendente |
| T03 | 92% | Alarme HH destacado | Pendente |
| T04 | Comunicação BAD | Dado inválido, comandos bloqueados | Pendente |
| T05 | Parar P-101 | Confirmação específica | Pendente |

Pendências: protótipo próprio em Present, link de visualização, tags.csv, casos_teste.csv e capturas das três telas. Contingência em diagrams.net se autenticação indisponível.

Fonte: [material oficial do Prof. Calvetti](https://drive.google.com/file/d/1dGub1SgLG6ow-JXdC2GyvxlerBF-0XfF/view).

## Protótipo Figma
[Supervisório R-101 — Processo](https://www.figma.com/design/IlMQtxB4Q9fQk4JgDBzCgU?node-id=1-219).
Foram criadas as telas Processo, Alarmes e Manutenção, variantes para H, HH e BAD e confirmação de parada. Foram configuradas 37 ligações de navegação. Testes no modo Present e acesso público de visualização ainda pendentes.

## Revisão de navegação

Foram adicionadas 34 áreas clicáveis alinhadas aos botões, com destinos verificados pela API do Figma. Três ações inconsistentes foram removidas. A inspeção estrutural não substitui a validação de cliques em Present. [Abrir apresentação](https://www.figma.com/proto/IlMQtxB4Q9fQk4JgDBzCgU?node-id=1-219&starting-point-node-id=1%3A219).

## Reteste de apresentação
O reteste não confirmou transições: a ferramenta de navegador não conseguiu posicionar os cliques nas áreas dos botões. As conexões verificadas no arquivo continuam publicadas, mas não foram declaradas aprovadas em Present.
