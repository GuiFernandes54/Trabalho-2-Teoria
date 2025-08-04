const fs = require('fs');
const path = require('path');

const removeEmptyProductions = require('./simplificacao/producoes-vazias');
const removeUselessSymbols = require('./simplificacao/simbolos-inuteis');
const removeUnitProductions = require('./simplificacao/substituicoes');
const convertToChomskyNormalForm = require('./normalizacao/chomsky');
const convertToGreibachNormalForm = require('./normalizacao/greibach');
const leftFactoring = require('./melhorias/fatoracao');
const removeLeftRecursion = require('./melhorias/recursao');

const grammarPath = path.join(__dirname, 'grammar.json');
const grammar = JSON.parse(fs.readFileSync(grammarPath, 'utf-8'));

// Simplificação
let simplified = removeEmptyProductions(grammar);
simplified = removeUnitProductions(simplified);
simplified = removeUselessSymbols(simplified);
fs.writeFileSync('simplifiedGrammar.json', JSON.stringify(simplified, null, 2));

// Normalização
const chomsky = convertToChomskyNormalForm(simplified);
fs.writeFileSync('chomskyGrammar.json', JSON.stringify(chomsky, null, 2));

const greibach = convertToGreibachNormalForm(simplified);
fs.writeFileSync('greibachGrammar.json', JSON.stringify(greibach, null, 2));

// Melhorias
const factored = leftFactoring(greibach);
fs.writeFileSync('factoredGrammar.json', JSON.stringify(factored, null, 2));

const noLeftRecursion = removeLeftRecursion(factored);
fs.writeFileSync('noLeftRecursionGrammar.json', JSON.stringify(noLeftRecursion, null, 2));
