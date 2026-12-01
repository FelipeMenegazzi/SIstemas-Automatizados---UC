# Semana 2 — Estação de monitoramento

Material de estudo para revisão e validação pelo estudante. Os resultados esperados abaixo não representam testes já executados.

## Montagem no Wokwi
Arduino Uno: botão D2 para GND com INPUT_PULLUP, potenciômetro A0 com 5 V/GND, LED D8 com resistor 220 Ω, DHT22 em D4 com alimentação e terra. Instale a biblioteca DHT.

| Variável | Entrada/saída | Equivalente industrial |
|---|---|---|
| Presença de comando | D2 digital | Fim de curso |
| Posição | A0 analógica | Transmissor |
| Temperatura | D4 | Instrumento de temperatura |
| Indicação | D8 saída | Sinaleiro |

O LED segue o botão. A classificação serial considera falha de leitura, alarme (temperatura ≥40 °C ou bruto ≥750), atenção (≥30 °C ou ≥400), normal nos demais casos válidos.

## Testes mínimos
| Bruto | °C | Botão | Esperado | Obtido |
|---|---|---|---|---|
| 200 | 25 | Solto | Normal, LED apagado | Pendente |
| 500 | 25 | Solto | Atenção | Pendente |
| 800 | 25 | Solto | Alarme | Pendente |
| 200 | 35 | Solto | Atenção | Pendente |
| 200 | 45 | Solto | Alarme | Pendente |
| 200 | 25 | Pressionado | Normal, LED aceso | Pendente |

[ ] Criar circuito próprio, carregar sketch, executar casos, registrar link e captura de execução. A simulação não verifica calibração, imunidade eletromagnética ou segurança física.

Fonte: [material oficial do Prof. Calvetti](https://drive.google.com/file/d/1YC2IovHsvDd97F1cDA1L0QMdBfSbAcwP/view).

## Execução registrada
[Projeto Wokwi](https://wokwi.com/projects/482169843026064385) — compilação e execução confirmadas pela sessão automatizada. Cinco linhas completas observadas em [amostras_serial.csv](amostras_serial.csv): ADC 0, 24 °C, botão solto, NORMAL. Atenção, alarme, falha e acionamento do botão ainda não foram testados; captura visual pendente.
