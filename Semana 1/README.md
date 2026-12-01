# Semana 1 — Porta automática

Material de estudo para revisão e validação pelo estudante. Os resultados esperados abaixo não representam testes já executados.

## Objetivo e fronteira
Permitir passagem de pessoas por uma porta motorizada, evitando fechamento enquanto a passagem estiver ocupada. O sistema inclui sensores, controlador, acionamento e folha móvel; pessoas e objetos pertencem ao ambiente externo.

## Modelo funcional
- Entradas: detector de aproximação, barreira de passagem, comando de emergência e sinal de diagnóstico.
- Retorno: fins de curso aberto e fechado confirmam a posição da folha.
- Processamento: abrir com solicitação válida, aguardar área livre, fechar após intervalo e interromper fechamento diante de obstáculo.
- Saídas: comandos de abertura e fechamento mutuamente exclusivos e indicação de falha.
- Classificação: automático, com lógica programável e realimentação de posição. Não é controle contínuo de velocidade.
- Perturbação: objeto bloqueando a passagem. Interromper o fechamento e reabrir.
- Falha: informação de posição incoerente. Bloquear movimento automático, impedir fechamento e sinalizar manutenção. Estado de emergência depende da análise de risco; no modelo didático assume-se rota de fuga com abertura segura quando possível.

[Diagrama editável](porta.drawio). Revise em diagrams.net; imagem disponível abaixo.

## Validação manual a realizar
| Cenário | Esperado | Observado |
|---|---|---|
| Pessoa se aproxima | Abrir | Pendente |
| Passagem livre após espera | Fechar | Pendente |
| Obstáculo durante fechamento | Parar e reabrir | Pendente |
| Posição inválida | Inibir fechamento e sinalizar | Pendente |
| Emergência | Priorizar estado seguro | Pendente |

O modelo não comprova segurança de uma instalação real.

Fonte: [material oficial do Prof. Calvetti](https://drive.google.com/file/d/1fWFDms3P_3PIxJKPwXJBi63kvNIrSt0b/view).

## Imagem do modelo
[porta.png](porta.png). [Verificação lógica complementar](../validacao_local/resultados.csv).
