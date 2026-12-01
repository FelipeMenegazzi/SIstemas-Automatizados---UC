# Verificação documental de rede

Teste de conectividade do grafo extraído do arquivo [rede.drawio](../diagrama/rede.drawio), e verificação de unicidade do plano IP de [enderecamento.xlsx](../planilhas/enderecamento.xlsx). Não houve tráfego real, teste de CLP ou medição de tempo; conectividade física projetada não implica comunicação permitida por ACL. A preservação do controle local depende de lógica e configuração autônomas.

| Caso | Resultado obtido no modelo | Situação |
|---|---|---|
| T01 | 14 de 14 nós conectados no grafo | Coerente |
| T02 | Remoção do gateway: legado isolado; supervisão da célula A preservada | Coerente |
| T03 | Conflito 10.20.30.10 detectado; novo endereço 10.20.30.51 sem duplicidade | Coerente |
| T04 | Remoção da fibra A: CLP, HMI, remotas e inversores mantêm conectividade local | Coerente |

A verificação documental complementa os casos de teste físicos previstos, que não foram executados.
