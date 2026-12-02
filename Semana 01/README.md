# Semana 01 — Porta automática

Modelar uma porta de acesso que abre quando uma pessoa se aproxima e impede o fechamento enquanto a passagem estiver ocupada. O modelo reúne sensores, controlador, acionamento e folha móvel. Pessoas e objetos ficam fora dessa fronteira.

**Classificação.** A porta é um sistema automatizado discreto e sequencial de malha fechada. O comando depende da etapa do movimento e das entradas dos sensores. Os fins de curso informam ao controlador quando a folha atingiu a posição aberta ou fechada.

**Perturbação.** Uma pessoa entra no vão durante o fechamento. A barreira detecta a obstrução e o controlador interrompe o fechamento e solicita a reabertura (T03).

**Falha.** Se os fins de curso indicarem porta aberta e fechada ao mesmo tempo, a posição é incoerente. O controlador bloqueia o movimento automático e sinaliza a falha (T04).

## Como a porta decide o movimento

| Elemento | Papel no modelo |
|---|---|
| Presença e barreira | A aproximação solicita abertura. A interrupção da barreira durante o fechamento solicita reabertura. |
| Fins de curso | Devolvem ao controlador a informação de porta aberta ou fechada. |
| Emergência e diagnóstico | Têm prioridade sobre os pedidos de movimento. Uma posição incoerente bloqueia o fechamento e sinaliza falha. |
| Controlador e acionamento | Comandam abertura ou fechamento, com um sentido ativo por vez. Depois da passagem, a porta aguarda a área ficar livre para fechar. |

![Diagrama funcional da porta com a fronteira, os sinais e o retorno dos fins de curso](porta.png)

[Diagrama editável no diagrams.net](porta.drawio) · [Imagem em tamanho original](porta.png)

## Verificação dos cinco cenários

| Caso | Condição | Resposta prevista | Saída do modelo lógico |
|---|---|---|---|
| T01 | Porta fechada, pessoa detectada | Iniciar abertura | `ABRINDO` |
| T02 | Porta aberta, passagem livre e espera concluída | Iniciar fechamento | `FECHANDO` |
| T03 | Barreira interrompida durante o fechamento | Interromper e reabrir | `REABRINDO` |
| T04 | Posição inválida com pedido de fechamento | Bloquear movimento automático | `BLOQUEADO` |
| T05 | Emergência durante o fechamento | Priorizar a condição de emergência | `SEGURO` |

A conferência do diagrama acompanhou o caminho sensor → controlador → acionamento → folha → fins de curso → controlador e a saída de alarme. Os cinco resultados acima vieram da execução do modelo JavaScript. O cenário de emergência pressupõe uma rota de fuga com abertura segura quando possível. O diagrama representa a lógica funcional e não mede tempo de reação da porta.

**Percurso documental dos cinco casos.** Em T01, o sinal de presença percorre sensor → controlador → abertura. Em T02, a área livre e a espera concluída autorizam o fechamento. Em T03, a barreira informa o obstáculo ao controlador durante o fechamento e a regra do projeto pede a reabertura. Em T04, o diagnóstico entra pelo bloco prioritário e a lógica inibe o comando e sinaliza falha. Em T05, a entrada de emergência domina o pedido de movimento. A regra de espera e a política de emergência estão descritas no texto do projeto. O desenho as representa em nível de blocos.

**Situação da entrega.** A revisão documental cobriu os cinco cenários, e o modelo lógico produziu as cinco respostas previstas. A atividade entrega um modelo funcional de porta.

[Enunciado da semana · Prof. Robson Calvetti](https://drive.google.com/file/d/1fWFDms3P_3PIxJKPwXJBi63kvNIrSt0b/view)
