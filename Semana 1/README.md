# Semana 1 — Fundamentos da automação

Material de estudo de Felipe Menegazzi. Rascunho elaborado com assistência de IA, pendente de revisão pessoal e conferência com o enunciado oficial.

## Proposta
Iluminação automática de uma sala por presença e luminosidade. Considere um sensor PIR, um sensor de luz ambiente protegido da iluminação direta da lâmpada, um controlador e um relé. Um sensor independente de estado da lâmpada permite detectar divergência entre comando e saída.

```mermaid
flowchart TD
 P[Presença] --> C[Controlador]
 L[Luz ambiente] --> C
 C --> R[Relé e lâmpada]
 R --> F[Sensor de estado]
 F --> C
```

## Exercícios de validação
- Explique por que a monitoração de retorno permite detectar falhas e em que condições há malha fechada de controle.
- Defina os limiares de luminosidade e uma estratégia para evitar oscilações.
- Defina o estado seguro considerando o risco de deixar uma área ocupada sem iluminação. Não confundir iluminação comum com iluminação de emergência.
- Simule presença em ambiente claro e escuro, ausência e sensor inválido.

| Cenário | Resultado esperado | Resultado observado |
|---|---|---|
| Presença e escuro | Acender | A preencher |
| Presença e claro | Apagar | A preencher |
| Ausência | Apagar | A preencher |
| Sensor inválido | Sinalizar falha; aplicar estado seguro definido | A preencher |

Nenhum teste físico ou simulação executado neste rascunho.

Referência consultada para o tema da semana: https://github.com/codeWithGz/SistemasAutomatizados/tree/main/Semana%201 (não foram copiados arquivos nem evidências).
