# Semana 3 — Aquisição de sinais

Material de estudo para revisão e validação pelo estudante. Os resultados esperados abaixo não representam testes já executados.

Evoluir o circuito da Semana 2. Ler botão D2 e potenciômetro A0; documentar também as demais E/S utilizadas. Converter bruto (0 a 1023) em percentual e temperatura simulada (0–100 °C). Usar ponto flutuante: percentual = bruto × 100 / 1023; temperatura = percentual. Corrente equivalente = 4 + 0,16 × percentual; tensão = percentual / 10.

Estados: inválido fora de 0–100%; normal abaixo de 70%; atenção de 70% até antes de 85%; perigo de 85% a 100%. Testar mínimo, meio, máximo, botão e fronteiras; comparar com cálculo independente.

Planilha: colunas amostra, bruto, percentual, temperatura, corrente, tensão e estado. Inserir dez amostras reais do monitor serial, fórmulas e gráfico de linhas de temperatura por amostra. Não preencher amostras fictícias como observadas.

Pendências: link público Wokwi, link da planilha, tabela de E/S, casos com esperado/obtido/situação e conclusão sobre limites do ADC e simulação.

Fonte: [material oficial do Prof. Calvetti](https://drive.google.com/file/d/1GXFc6svx61V-_sJiHfQAKj6fozzrrtp9/view).

## Execução Wokwi

[Projeto próprio TP03](https://wokwi.com/projects/482169718883022849). Compilação e execução confirmadas. O arquivo [amostras_serial.csv](amostras_serial.csv) registra dez linhas consecutivas obtidas do monitor serial. Todas possuem ADC 0, botão 0, percentual e temperatura 0,00, estado NORMAL. A mudança do potenciômetro e os testes dos demais limites não foram concluídos pela automação.
