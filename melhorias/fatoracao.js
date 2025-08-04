function leftFactoring(grammar) {
  const { startSymbol, productions } = grammar;
  const newProductions = { ...productions };

  Object.keys(productions).forEach(nt => {
    const rules = productions[nt];
    const prefixMap = {};

    rules.forEach(rule => {
      const prefix = rule[0];
      prefixMap[prefix] = prefixMap[prefix] || [];
      prefixMap[prefix].push(rule.slice(1));
    });

    const newRules = [];
    Object.entries(prefixMap).forEach(([prefix, suffixes]) => {
      if (suffixes.length > 1) {
        const newNt = `${nt}_${prefix}`;
        newProductions[newNt] = suffixes.map(suffix => suffix || '');
        newRules.push(`${prefix}${newNt}`);
      } else {
        newRules.push(`${prefix}${suffixes[0]}`);
      }
    });

    newProductions[nt] = newRules;
  });

  return { startSymbol, productions: newProductions };
}

module.exports = leftFactoring;
