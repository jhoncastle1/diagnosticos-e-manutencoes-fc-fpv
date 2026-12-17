# Estrutura de dados

Todos os dados do manual vivem em `data/*.js`, como variáveis globais em JavaScript puro (`var FAULTS = [...]`). São JSON válido dentro da atribuição — qualquer parser de JSON lê o conteúdo sem alteração. Os equivalentes `.json` puros também estão em `data/json/` para quem preferir consumir de outro programa.

## `FAULTS` — biblioteca de falhas

Array com 26 objetos. Campos de cada falha:

| Campo | Tipo | Descrição |
|---|---|---|
| `id` | string | Identificador (`f01` … `f26`) |
| `cat` | string | Categoria — uma das chaves de `CATS` |
| `sev` | string | Severidade: `crit`, `high` ou `med` |
| `marca` | string | Abrangência: `universal` ou específica de uma família de chip |
| `titulo` | string | Nome da falha |
| `resumo` | string | Uma linha de resumo |
| `freq` | string | Frequência na bancada: `MUITO COMUM`, `COMUM`, `MENOS COMUM` |
| `sintomas` | string[] | Sintomas observados em campo |
| `causas` | string[] | Causas em ordem de incidência |
| `medir` | string[] | O que medir, com valores de referência |
| `passos` | string[] | Procedimento numerado de bancada |
| `solucao` | string | Reparo recomendado |
| `dica` | string | Atalho de diagnóstico do técnico |

## `QUIZ` — árvore da triagem interativa

Objeto indexado por nó. Cada nó tem `q` (a pergunta) e `opts`, um array de pares `[rótulo, destino]`. O destino é o id de outro nó de `QUIZ` ou de um resultado em `RESULTS`. 20 nós, todos os destinos resolvidos.

## `RESULTS` — desfechos da triagem

Objeto indexado por id de desfecho. Cada resultado traz `titulo`, `texto` e `faults`, a lista de ids de `FAULTS` que ele aponta. 34 desfechos; todas as referências a falhas existem. O desfecho `res_multimetro` tem lista vazia de propósito — é orientação, não diagnóstico.

## `CATS` — categorias

Array de triplas `[chave, nome exibido, descrição]`, na ordem em que aparecem nos filtros.

## `SEVL` — severidade

Objeto `{crit, high, med}` com o rótulo exibido de cada nível.
