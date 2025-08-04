function removeLeftRecursion(grammar) {
  const { startSymbol, productions } = grammar;
  const newProductions = { ...productions };

  Object.keys(productions).forEach(nt => {
    const rules = productions[nt];
    const recursive = [];
    const nonRecursive = [];

    rules.forEach(rule => {
      if (rule[0] === nt) {
        recursive.push(rule.slice(1));
      } else {
        nonRecursive.push(rule);
      }
    });

    if (recursive.length > 0) {
      const newNt = `${nt}'`;
      newProductions[nt] = nonRecursive.map(rule => rule + newNt);
      newProductions[newNt] = recursive.map(rule => rule + newNt).concat(['']);
    }
  });

  return { startSymbol, productions: newProductions };
}

module.exports = removeLeftRecursion;
