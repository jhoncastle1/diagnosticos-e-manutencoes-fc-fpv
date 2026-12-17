# Como contribuir

O manual é um artefato de bancada: quem corrige uma falha sabe mais sobre ela do que qualquer outra pessoa. Correções de valor de referência, de ordem de incidência e de procedimento são o tipo de contribuição mais útil.

## Adicionar uma falha

1. Abra `data/faults.js` e acrescente um objeto ao fim do array `FAULTS`, seguindo os campos de `docs/ESTRUTURA-DE-DADOS.md`. Use o próximo `id` livre (`f27` hoje).
2. Prefira `"marca": "universal"` quando a falha não for específica de uma família de chip.
3. Se a falha deve aparecer na triagem interativa, crie o nó correspondente em `data/quiz.js` e um desfecho em `data/results.js` que a referencie.
4. Rode a checagem de integridade antes de abrir o pull request:

```bash
node tools/check-data.js
```

O script confirma que todo destino da triagem resolve, que todo id citado em `RESULTS` existe em `FAULTS` e que os campos obrigatórios estão presentes.

## Adicionar um diagrama

Diagramas vetoriais ficam embutidos no `index.html` como `<svg>` — edite o bloco correspondente. As duas fotografias ficam em `assets/` e são referenciadas por caminho relativo.

## Estilo

- Português do Brasil, tom técnico e direto, sem adjetivos de marketing.
- Valores de referência sempre com unidade e faixa (`3,25 a 3,35 V`).
- Uma falha por bloco; sintomas e causas separados.

## Aviso

Reparo em placa multicamada com MCU denso exige ar quente, microscópio e proteção ESD. Nunca voe com hardware reparado sem teste completo com as hélices removidas.
