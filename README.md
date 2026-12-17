# Diagnósticos e Manutenções — Flight Controllers FPV

Manual de bancada para **diagnóstico e manutenção de placas de controle FPV**. Reúne triagem interativa, biblioteca de falhas com valores de referência, componentes críticos, diagramas de medição e tabelas de consulta rápida.

Funciona **offline**, direto do disco, sem dependências, sem build e sem servidor.

## Conteúdo

| Seção | O que traz |
|---|---|
| Triagem interativa | Árvore de decisão que estreita o problema até o subsistema culpado |
| Biblioteca de falhas | 26 falhas com sintomas, causas em ordem de incidência, medições e procedimento |
| Componentes críticos | 8 componentes que concentram a maior parte dos reparos |
| Diagramas de medição | 11 figuras — 9 vetoriais e 2 fotografias — com os pontos M1, M2 e M3 |
| Técnicas de medição | Como medir ESR, corrente de trilho, continuidade e modo diodo |
| Fabricantes | Notas específicas de JHEMCU, Crazybee / Happymodel e GEPRC, mais outras marcas |
| Tabela de referência | Valores esperados por trilho e por condição |
| Fluxograma de triagem | O caminho completo, do sintoma ao reparo |
| Checklist de bancada | Lista de inspeção antes de energizar e antes de voar |

Cobertura: 25 das 26 falhas são alcançáveis pela triagem interativa; as 26 aparecem nos filtros da biblioteca. Severidade: 6 críticas, 10 altas, 10 médias.

## Estrutura do projeto

```
.
├── index.html              # marcação — só estrutura, sem CSS ou JS embutidos
├── css/
│   └── style.css           # tema escuro completo, incluindo regras de impressão
├── js/
│   └── app.js              # triagem interativa, filtros e renderização das falhas
├── data/
│   ├── faults.js           # 26 falhas (FAULTS)
│   ├── quiz.js             # 20 nós da árvore de triagem (QUIZ)
│   ├── results.js          # 34 desfechos da triagem (RESULTS)
│   ├── cats.js             # 9 categorias (CATS)
│   ├── sevl.js             # rótulos de severidade (SEVL)
│   └── json/               # os mesmos dados em .json puro
├── assets/                 # fig01.jpg, fig02.jpg (extraídas do base64 original)
├── partials/
│   └── section-diagramas.html   # seção de diagramas isolada, para reuso em outras páginas
├── docs/
│   └── ESTRUTURA-DE-DADOS.md
├── tools/
│   └── check-data.js       # validação de integridade dos dados
├── CONTRIBUTING.md
└── package.json
```

## Como usar

Basta abrir o `index.html` no navegador — clique duplo resolve, nenhuma instalação é necessária.

Se preferir servir por HTTP (útil para abrir no celular ou em outro computador da rede local):

```bash
python3 -m http.server 8080
# depois abra http://localhost:8080
```

## Validação dos dados

Os dados são checados por um script sem dependências:

```bash
node tools/check-data.js
```

Ele confirma que todo destino da triagem resolve para um nó ou para um desfecho válido, que toda falha citada em `RESULTS` existe em `FAULTS`, que os campos obrigatórios estão preenchidos e que não há ids duplicados. Saída atual:

```
Falhas:            26
Nós de triagem:    20
Resultados:        34
Categorias:        9
Falhas na triagem: 25 (fora da triagem: f16)

Dados íntegros — nenhum problema.
```

O desfecho `res_multimetro` não aponta falha específica de propósito: é a orientação para quem ainda não tem multímetro, e não um diagnóstico.

## Aviso de segurança

Reparo em placa multicamada com MCU denso exige estação de ar quente, microscópio e proteção ESD. Trabalhe sempre com fonte de bancada de corrente limitada. **Nunca voe com hardware reparado sem um teste completo e com as hélices removidas.**

Este material é um guia de bancada, não substitui o datasheet do fabricante nem o julgamento de um técnico experiente.

## Licença

MIT.
