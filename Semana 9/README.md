# Semana 9 — Redes industriais

Material de estudo para revisão e validação pelo estudante. Os resultados esperados abaixo não representam testes já executados.

Cenário: sala de supervisão a 120 m das células, interferência eletromagnética elevada, tolerância de parada de 15 minutos e quatro novos nós previstos. Célula A: CLP, HMI, duas remotas e três inversores; célula B: controlador legado Modbus RTU; supervisão: SCADA.

Proposta de estudo: estrela com switch industrial na célula A e PROFINET para E/S e inversores; fibra no backbone de 120 m; gateway Ethernet/RS-485 para legado Modbus RTU na célula B. Definir três sub-redes, endereços únicos por interface, reservas para infraestrutura e expansão, ID serial único. Identificar falha de switch, gateway, fonte e backbone.

Planilha: abas Nós, Matriz, Riscos e Testes. Comparar Modbus RTU, PROFINET e Ethernet comum por compatibilidade, prazo, diagnóstico, alcance e expansão, com pesos e justificativas. Descartar opções incompatíveis antes de pontuar.

| Caso | Esperado | Obtido |
|---|---|---|
| T01 Todos enlaces ativos | Nós alcançáveis conforme política | Pendente |
| T02 Gateway B desconectado | Legado indisponível; A preservada | Pendente |
| T03 IP duplicado em A | Identificar e corrigir conflito | Pendente |
| T04 Fibra à supervisão removida | Controle local permanece | Pendente |

Pendências: validação física da rede e revisão dos resultados documentais. Não alegar tráfego ou desempenho medido em projeto apenas documental.

Fonte: [material oficial do Prof. Calvetti](https://drive.google.com/file/d/10YcaSFoi_WXUxfyV-Lhtw-oFXdbZAcPt/view).

## Arquivos e verificação
[Diagrama editável](rede.drawio) · [PDF](rede.pdf) · [Endereçamento, matriz, riscos e testes](enderecamento.xlsx) · [Verificação documental](verificacao_documental.md). A análise do grafo não substitui testes de rede física.
