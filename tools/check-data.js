#!/usr/bin/env node
/* Checagem de integridade dos dados do manual.
   Uso: node tools/check-data.js   (a partir da raiz do repositório) */
const fs = require('fs');
const path = require('path');
const root = path.join(__dirname, '..');

global.window = global;
for (const f of ['faults', 'quiz', 'results', 'cats', 'sevl']) {
  eval(fs.readFileSync(path.join(root, 'data', f + '.js'), 'utf8'));
}

let fail = 0;
const err = (m) => { console.log('  ERRO  ' + m); fail++; };

// 1. campos obrigatórios
const req = ['id','cat','sev','titulo','resumo','sintomas','causas','medir','passos','solucao','dica'];
const ids = new Set(FAULTS.map(f => f.id));
for (const fl of FAULTS) {
  for (const k of req) if (!fl[k] || (Array.isArray(fl[k]) && !fl[k].length)) err(fl.id + ': campo "' + k + '" ausente ou vazio');
  if (!CATS.some(c => c[0] === fl.cat)) err(fl.id + ': categoria desconhecida "' + fl.cat + '"');
  if (!SEVL[fl.sev]) err(fl.id + ': severidade desconhecida "' + fl.sev + '"');
}
if (ids.size !== FAULTS.length) err('ids duplicados em FAULTS');

// 2. destinos da triagem resolvem
for (const [k, node] of Object.entries(QUIZ)) {
  if (!node.q || !Array.isArray(node.opts)) { err('QUIZ.' + k + ': nó malformado'); continue; }
  for (const o of node.opts) {
    if (!Array.isArray(o) || o.length !== 2) { err('QUIZ.' + k + ': opção malformada'); continue; }
    if (!QUIZ[o[1]] && !RESULTS[o[1]]) err('QUIZ.' + k + ' -> destino inexistente "' + o[1] + '"');
  }
}

// 3. referências a falhas
for (const [k, res] of Object.entries(RESULTS)) {
  if (!Array.isArray(res.faults)) { err('RESULTS.' + k + ': faults ausente'); continue; }
  if (!res.faults.length) { console.log('  aviso RESULTS.' + k + ' nao aponta falha especifica (resultado orientativo)'); continue; }
  for (const fid of res.faults) if (!ids.has(fid)) err('RESULTS.' + k + ' -> falha inexistente "' + fid + '"');
}

// 4. relatório
const alcancadas = new Set();
for (const res of Object.values(RESULTS)) (res.faults || []).forEach(f => alcancadas.add(f));
const naoCitadas = FAULTS.filter(f => !alcancadas.has(f.id)).map(f => f.id);
console.log('Falhas:            ' + FAULTS.length);
console.log('Nós de triagem:    ' + Object.keys(QUIZ).length);
console.log('Resultados:        ' + Object.keys(RESULTS).length);
console.log('Categorias:        ' + CATS.length);
console.log('Falhas na triagem: ' + alcancadas.size + (naoCitadas.length ? ' (fora da triagem: ' + naoCitadas.join(', ') + ')' : ' (todas)'));
console.log(fail ? '\n' + fail + ' problema(s) encontrado(s).' : '\nDados íntegros — nenhum problema.');
process.exit(fail ? 1 : 0);
