# Semana 8 — Supervisório R-101

Atividade individual de Sistemas Automatizados. Os resultados observados estão identificados abaixo.

Criar no Figma três frames navegáveis: Processo (tanque, nível, qualidade, bomba, modo, comandos e comunicação); Alarmes (horário, origem, prioridade, reconhecimento, ação); Manutenção (permissivos, comunicação, último comando/retorno e perfil). Navegação bidirecional via Processo. Confirmação específica para parar P-101.

Dicionário mínimo: LT_101.PV (REAL, %, R), LT_101.QUALITY (ENUM, R), P_101.CMD (BOOL, RW), P_101.STATUS (ENUM, R), P_101.MODE (ENUM, R), COMM_PLC (ENUM, R).

| Caso | Estímulo | Esperado | Obtido |
|---|---|---|---|
| T01 | 58%, GOOD | Normal, comandos disponíveis | Verificado visualmente em sessão anterior |
| T02 | 78% | Atenção H | Clique em Present pendente |
| T03 | 92% | Alarme HH destacado | Clique em Present pendente |
| T04 | Comunicação BAD | Dado inválido, comandos bloqueados | Clique em Present pendente |
| T05 | Parar P-101 | Confirmação específica | Clique em Present pendente |

Os arquivos [tags.csv](tags.csv) e [casos_teste.csv](casos_teste.csv) registram as variáveis e os resultados por cenário.

Fonte: [material oficial do Prof. Calvetti](https://drive.google.com/file/d/1dGub1SgLG6ow-JXdC2GyvxlerBF-0XfF/view).

## Protótipo Figma
[Supervisório R-101 — Processo](https://www.figma.com/design/IlMQtxB4Q9fQk4JgDBzCgU?node-id=1-219).
Foram criadas as telas Processo, Alarmes e Manutenção, variantes para H, HH e BAD e confirmação de parada. Foram configuradas 37 ligações de navegação. Testes no modo Present e acesso público de visualização ainda pendentes.

## Revisão de navegação

Foram adicionadas 34 áreas clicáveis alinhadas aos botões, com destinos verificados pela API do Figma. Três ações inconsistentes foram removidas. A inspeção estrutural não substitui a validação de cliques em Present. [Abrir apresentação](https://www.figma.com/proto/IlMQtxB4Q9fQk4JgDBzCgU?node-id=1-219&starting-point-node-id=1%3A219).

## Reteste de apresentação

O navegador ficou em “Loading” ao abrir o modo Present. O console informou falha de inicialização do WebGL. Na inspeção do arquivo, as [34 áreas com evento ON_CLICK](evidencias/navegacao.csv) apontam para frames existentes. Em BAD não há ação de partida ou parada. A tela Confirmar parada leva a Processo parado ao confirmar e a Processo ao cancelar. O resultado visual anterior de T01 está preservado. Os cliques de T02–T05 continuam sem confirmação em Present.

## Apresentação sem internet

Baixe [supervisorio-r101.html](prototipo/supervisorio-r101.html) e abra o arquivo no navegador. Os controles respondem a clique ou a Tab e Enter. A versão reúne as oito telas e reproduz os 34 destinos do arquivo Figma. Seis telas usam exportações do projeto. Processo H e Processo parado usam o desenho de Processo com os textos e estados lidos nos respectivos frames.

Na conferência do HTML, os 34 destinos existem e o centro de cada botão pertence a uma única área ativa. Foram conferidos os caminhos de H, HH, BAD, Alarmes, Manutenção, cancelamento, parada e nova partida. Esses resultados se referem à versão offline. O teste no modo Present do Figma continua pendente nos casos T02–T05.
