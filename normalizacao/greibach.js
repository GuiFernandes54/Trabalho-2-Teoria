function convertToGreibachNormalForm(grammar) {
  const { startSymbol, productions } = grammar;
  const newProductions = { ...productions };

  // Adiciona novo símbolo inicial
  const newStartSymbol = 'S0';
  newProductions[newStartSymbol] = [startSymbol];

  // Transformação simplificada: substitui produções que começam com não-terminal
  Object.keys(newProductions).forEach(nt => {
    newProductions[nt] = newProductions[nt].flatMap(rule => {
      if (/^[A-Z]/.test(rule[0])) {
        const firstNt = rule[0];
        const suffix = rule.slice(1);
        return newProductions[firstNt].map(subRule => subRule + suffix);
      }
      return rule;
    });
  });

  return { startSymbol: newStartSymbol, productions: newProductions };
}

module.exports = convertToGreibachNormalForm;
