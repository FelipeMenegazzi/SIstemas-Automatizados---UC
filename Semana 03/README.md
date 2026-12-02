# Semana 03 — Aquisição e escalonamento de sinais

Ler um comando digital e uma posição analógica, convertê-la para unidades de engenharia e acompanhar a tendência. Nesta montagem, a temperatura de 0 a 100 °C é calculada a partir da posição. [Abrir o projeto no Wokwi](https://wokwi.com/projects/482169718883022849)

## Entradas, saídas e conversões

| Sinal | Endereço ou origem | Tipo e função |
|---|---|---|
| Botão | D2 | Entrada digital com pull-up. Pressionado corresponde a 1 no CSV. |
| Posição | A0 | Entrada analógica. O ADC do Uno fornece um inteiro entre 0 e 1023. |
| LED | D8 | Saída digital. Acompanha o botão. |
| Percentual e temperatura | Cálculo no programa | `p = 100 × ADC / 1023`. O valor numérico da temperatura em °C é igual a `p`. |
| Corrente e tensão | Cálculo na planilha | `I = 4 + 0,16 × p` mA e `V = p / 10` V. |
| DHT22 da atividade anterior | D4 no TP02 | Entrada digital codificada de temperatura no circuito anterior. O TP03 publicado usa a temperatura calculada. |

Inicie a simulação, abra o monitor a 9600 bit/s e varie o potenciômetro. O sketch envia amostra, botão, ADC, percentual, temperatura e estado a cada segundo. [Programa](sketch.ino) · [Diagrama de ligações](diagram.json) · [Link do projeto em texto](link-wokwi.txt)

## O que as 53 leituras mostraram

| Primeira amostra da condição | ADC | Percentual | Temperatura | Estado esperado e observado |
|---:|---:|---:|---:|---|
| 1 | 0 | 0,00% | 0,00 °C | NORMAL |
| 3 | 512 | 50,05% | 50,05 °C | NORMAL |
| 5 | 716 | 69,99% | 69,99 °C | NORMAL |
| 6 | 717 | 70,09% | 70,09 °C | ATENCAO |
| 12 | 869 | 84,95% | 84,95 °C | ATENCAO |
| 13 | 870 | 85,04% | 85,04 °C | PERIGO |
| 16 | 1023 | 100,00% | 100,00 °C | PERIGO |

O canal chegou ao máximo na amostra 16 e permaneceu nesse valor até a 53. O botão foi acionado nas amostras 52 e 53, sem alterar a classificação analógica. O recálculo independente coincidiu com as 53 leituras nas duas casas decimais exibidas. [CSV das 53 amostras](evidencias/tp03.csv) · [Captura do botão](evidencias/tp03-botao.jpg)

![Temperatura calculada nas 53 amostras, com limites de atenção e perigo](evidencias/tendencia.png)

Os valores exatos de 70% e 85% ficam entre códigos inteiros do ADC. Em teste local da função `classificar` extraída do sketch, 70% retornou `ATENCAO`, 85% retornou `PERIGO` e −1% e 101% retornaram `FALHA`. Os valores fora de escala foram injetados diretamente na função.

**Planilha de aquisição.** A aba **Tendência Wokwi** da [planilha](aquisicao.xlsx) reúne as [53 leituras do monitor serial](evidencias/tp03.csv), o recálculo por ADC e o gráfico de temperatura por amostra com os limites de 70 e 85 °C. A amostra 6 entra em atenção, a 13 entra em perigo e, da 16 à 53, a temperatura permanece em 100 °C. A aba **Amostras** conserva as [dez leituras da primeira rodada](amostras_serial.csv).

### Caso A2 — botão pressionado com ADC no mínimo

No ensaio de 1 de dezembro de 2026, com o ADC em 0, as amostras 9–10 mostraram o botão solto (0), as amostras 11–15 registraram o botão pressionado (1) e as amostras 16–19 registraram a soltura (0). O percentual e a temperatura calculada permaneceram em zero, com estado `NORMAL` durante todo o trecho. [Trecho do monitor serial do Wokwi](evidencias/tp03-a2.csv)

[Enunciado da semana · Prof. Robson Calvetti](https://drive.google.com/file/d/1GXFc6svx61V-_sJiHfQAKj6fozzrrtp9/view)
