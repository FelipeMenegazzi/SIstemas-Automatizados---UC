# Sistemas Automatizados

*Engenharia de Software · Universidade São Judas Tadeu*  
*Professor Robson Calvetti*

## Atividades individuais — Semanas 1 a 9


| Semana | Atividade | Material no README |
|---|---|---|
| [Semana 01](Semana%201/README.md) | Porta automática | Diagrama funcional e cinco cenários |
| [Semana 02](Semana%202/README.md) | Estação de monitoramento | Circuito, monitor serial e falha do DHT22 |
| [Semana 03](Semana%203/README.md) | Aquisição e escalonamento de sinais | Wokwi, planilha e tendência de 53 amostras |
| [Semana 04](Semana%204/README.md) | Partida condicionada | Portas lógicas e comparação CircuitVerse × Ladder |
| [Semana 05](Semana%205/README.md) | Semáforo em GRAFCET | Etapas, tempos e percurso do ciclo |
| [Semana 06](Semana%206/README.md) | Partida com selo em Ladder | Sete testes de partida, retenção e proteção |
| [Semana 07](Semana%207/README.md) | Partida temporizada com TON | Cinco testes do temporizador de 3 s |
| [Semana 08](Semana%208/README.md) | Supervisório R-101 | Figma, apresentação offline e casos em Present |
| [Semana 09](Semana%209/README.md) | Projeto de rede industrial | Endereçamento, seleção de protocolo e cinco testes documentais |

[Consultar as pendências e o registro de validação](STATUS_VALIDACAO.md).

## Projeto A3 — Semáforo Inteligente

### Objetivo do Projeto
Para o projeto da A3, nosso grupo escolheu o desenvolvimento de um *Sistema Automatizado de Semáforo Inteligente*. O objetivo é projetar e simular o controle de tráfego de um cruzamento urbano, integrando sinais para veículos e pedestres de forma segura e eficiente.

### Definição do Funcionamento
O sistema funcionará através de um Controlador Lógico Programável (CLP), com as seguintes características operacionais:

* *Controle Sequencial Básico:* Gerenciamento automático dos ciclos de luzes (verde, amarelo, vermelho) para organizar o tráfego regular.
* *Interação com Pedestres:* Implementação de um botão de solicitação de travessia. Quando acionado, o sistema fará a transição segura do fluxo de veículos para liberar a passagem de pedestres.
* *Tempo Adaptativo:* Utilização de sensores de veículos para detectar a demanda de tráfego no cruzamento, permitindo que os tempos de abertura do semáforo sejam ajustados dinamicamente de acordo com o volume de carros.
* *Travamento de Segurança:* Programação de temporizadores e intertravamentos de segurança para garantir que fluxos conflitantes nunca recebam sinal verde simultaneamente.

### Como vamos construir
* *Lógica de Controle:* Toda a inteligência do sistema será modelada utilizando programação em linguagem estruturada *Ladder*.
* *Validação e Testes:* O funcionamento será validado em ambiente virtual através de simuladores online de CLP (como PLC Fiddle ou similares), que permitirão testar as entradas (sensores e botões) e visualizar as saídas (luzes do semáforo) em tempo real.

### Integrantes da Equipe
* Alissa Novais Wenceslau Ferreira - 823115360
* Carolina Ornelas de Almeida - 823115679
* Carlos
* Jessica Thais Quenallata Cuela - 82423659
* Mayara
* Felipe Menegazzi - 824152542
* Támer Issa Ubaid - 823119535
