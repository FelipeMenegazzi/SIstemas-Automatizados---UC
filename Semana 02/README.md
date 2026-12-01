# Semana 02 — Estação de monitoramento

A estação usa um Arduino Uno para ler posição, temperatura e um comando digital. O monitor serial classifica o processo, enquanto o LED acompanha o botão. [Abrir o projeto no Wokwi](https://wokwi.com/projects/482169843026064385)

## Montagem e reprodução

| Variável | Componente e ligação | Resposta |
|---|---|---|
| Comando | Botão entre D2 e GND, com `INPUT_PULLUP` | Solto = HIGH e botão lógico 0. Pressionado = LOW e botão lógico 1. |
| Posição | Potenciômetro entre 5 V e GND, cursor em A0 | Leitura analógica de 0 a 1023, equivalente à entrada de um transmissor. |
| Temperatura | DHT22 com sinal em D4, alimentação e terra | Temperatura em °C. Uma leitura inválida gera `FALHA`. |
| Sinalização | LED em D8, em série com resistor de 220 Ω | Acende enquanto o comando está ativo. |

Abra o projeto, inicie a simulação e observe o monitor serial a 9600 bit/s. Se o Wokwi solicitar a dependência `DHT.h`, instale **DHT sensor library** no gerenciador do projeto. A cada dois segundos, o programa registra ADC, temperatura, botão e estado. [Sketch](sketch.ino) · [Circuito](diagram.json) · [Bibliotecas](libraries.txt) · [Link do projeto em texto](link-wokwi.txt)

## Resultados no Wokwi

Uma falha de leitura tem a maior prioridade. Com o sensor válido, basta ADC ≥ 750 ou temperatura ≥ 40 °C para gerar alarme. Abaixo desses limites, ADC ≥ 400 ou temperatura ≥ 30 °C gera atenção.

| Caso | ADC | Temperatura | Botão | Esperado | Obtido no monitor |
|---|---:|---|---|---|---|
| T01 | 200 | 25 °C | Solto | Normal | `NORMAL`, botão 0 |
| T02 | 500 | 25 °C | Solto | Atenção pela posição | `ATENCAO` |
| T03 | 800 | 25 °C | Solto | Alarme pela posição | `ALARME` |
| T04 | 200 | 35 °C | Solto | Atenção pela temperatura | `ATENCAO` |
| T05 | 200 | 45 °C | Solto | Alarme pela temperatura | `ALARME` |
| T06 | 200 | 25 °C | Pressionado | Normal com botão ativo | `NORMAL`, botão 1. Ao soltar, voltou a 0. |
| T07 | 0 | Sinal desconectado | Solto | Falha do sensor | `0,nan,0,FALHA`. Após reconectar D4, voltou a `0,24.00,0,NORMAL`. |

O LED apagado e aceso foi observado em um ensaio separado com ADC 0 e 24 °C. A desconexão do sensor foi temporária. A simulação demonstra leitura e sinalização, mas não mede calibração ou imunidade a ruído.

![LED aceso durante o acionamento e valor do botão no monitor serial](evidencias/tp02-led-pressionado.jpg)

[CSV inicial](amostras_serial.csv) · [CSV com entradas variadas](evidencias/tp02.csv) · [Alarme](evidencias/tp02-alarme.jpg) · [Botão](evidencias/tp02-botao.jpg) · [LED solto](evidencias/tp02-led-solto.jpg) · [Falha do DHT22](evidencias/tp02-falha.jpg)

## Séries intermediárias no Wokwi

Em 1 de dezembro de 2026, o monitor serial registrou as três séries abaixo. O CSV contém uma leitura por ponto observado e identifica cada acionamento e soltura.

| Série | Condição mantida | Leituras e resultado |
|---|---|---|
| Posição | DHT22 a 25 °C, botão solto | ADC 0 e 399 deram `NORMAL`. Em 400, 401, 512 e 749 apareceu `ATENCAO`. Em 750, 751 e 1023 apareceu `ALARME`. |
| Temperatura | ADC 200, botão solto | 29,9 °C deu `NORMAL`. 30,0, 30,1 e 39,9 °C deram `ATENCAO`. 40,0 e 40,1 °C deram `ALARME`. |
| Botão | ADC 200, DHT22 a 25 °C | Nos cinco ciclos consecutivos, o comando passou de 0 para 1 ao pressionar e voltou a 0 ao soltar. O estado permaneceu `NORMAL`. |

[26 observações do monitor serial](evidencias/tp02-series.csv)

[Enunciado da semana · Prof. Robson Calvetti](https://drive.google.com/file/d/1YC2IovHsvDd97F1cDA1L0QMdBfSbAcwP/view) · [Índice das atividades](../README.md)
