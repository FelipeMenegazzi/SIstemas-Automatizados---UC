# Semana 3 — Aquisição de sinais

Atividade individual de Sistemas Automatizados. Os resultados observados estão identificados abaixo.

Evoluir o circuito da Semana 2. Ler botão D2 e potenciômetro A0; documentar também as demais E/S utilizadas. Converter bruto (0 a 1023) em percentual e temperatura simulada (0–100 °C). Usar ponto flutuante: percentual = bruto × 100 / 1023; temperatura = percentual. Corrente equivalente = 4 + 0,16 × percentual; tensão = percentual / 10.

Estados: inválido fora de 0–100%; normal abaixo de 70%; atenção de 70% até antes de 85%; perigo de 85% a 100%. Testar mínimo, meio, máximo, botão e fronteiras; comparar com cálculo independente.

Planilha: colunas amostra, bruto, percentual, temperatura, corrente, tensão e estado. Inserir dez amostras reais do monitor serial, fórmulas e gráfico de linhas de temperatura por amostra. Não preencher amostras fictícias como observadas.


Fonte: [material oficial do Prof. Calvetti](https://drive.google.com/file/d/1GXFc6svx61V-_sJiHfQAKj6fozzrrtp9/view).

## Execução no Wokwi

[Projeto TP03](https://wokwi.com/projects/482169718883022849) · [53 amostras do monitor serial](evidencias/tp03.csv) · [Acionamento do botão](evidencias/tp03-botao.jpg)

As 53 linhas seguiram o formato do sketch publicado. Para cada amostra, foram recalculados o percentual (100 × ADC / 1023), a temperatura equivalente e a classificação. Todos os valores coincidiram nas duas casas decimais exibidas. O botão passou a 1 nas amostras 52 e 53.

| ADC | Percentual e temperatura equivalente | Estado observado |
|---:|---:|---|
| 0 | 0,00 | NORMAL |
| 512 | 50,05 | NORMAL |
| 716 | 69,99 | NORMAL |
| 717 | 70,09 | ATENCAO |
| 869 | 84,95 | ATENCAO |
| 870 | 85,04 | PERIGO |
| 1023 | 100,00 | PERIGO |

A [planilha com fórmulas e gráfico](aquisicao.xlsx) contém as [dez amostras da execução inicial](amostras_serial.csv), todas em ADC 0. A aquisição com entradas variadas está no CSV acima.
