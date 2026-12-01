# Semana 2 — Estação de monitoramento

Atividade individual de Sistemas Automatizados. Os resultados observados estão identificados abaixo.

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
| 200 | 25 | Solto | Normal, LED apagado | NORMAL, botão 0 |
| 500 | 25 | Solto | Atenção | ATENCAO |
| 800 | 25 | Solto | Alarme | ALARME |
| 200 | 35 | Solto | Atenção | ATENCAO |
| 200 | 45 | Solto | Alarme | ALARME |
| 200 | 25 | Pressionado | Normal, LED aceso | NORMAL, botão 1 |

As classificações e o estado do botão foram lidos no monitor serial. Em uma rodada adicional com ADC 0 e 24 °C, o LED permaneceu apagado com o botão solto e acendeu durante o acionamento.

Fonte: [material oficial do Prof. Calvetti](https://drive.google.com/file/d/1YC2IovHsvDd97F1cDA1L0QMdBfSbAcwP/view).

## Execução no Wokwi

[Projeto Wokwi](https://wokwi.com/projects/482169843026064385) · [Amostras da primeira execução](amostras_serial.csv) · [Monitor serial com entradas variadas](evidencias/tp02.csv) · [Alarme](evidencias/tp02-alarme.jpg) · [Teste do botão](evidencias/tp02-botao.jpg)

O botão passou de 0 para 1 e retornou a 0 com ADC 200 e temperatura de 25 °C. As dependências da compilação estão em [libraries.txt](libraries.txt).

## Falha e recuperação do sensor

Com a ligação de dados entre D4 e o DHT22 temporariamente removida no editor, o monitor registrou `0,nan,0,FALHA`. Após restaurar a ligação e reiniciar, registrou `0,24.00,0,NORMAL`. O ensaio foi feito em uma cópia de trabalho aberta no navegador. Ao abrir o projeto publicado em uma sessão nova, o Wokwi solicitou instalar **DHT sensor library** para compilar.

[Sensor desconectado](evidencias/tp02-falha.jpg) · [LED com botão solto](evidencias/tp02-led-solto.jpg) · [LED com botão pressionado](evidencias/tp02-led-pressionado.jpg)
