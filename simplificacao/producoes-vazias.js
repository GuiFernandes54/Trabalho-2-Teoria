function removeEmptyProductions(grammar) {
  const nullable = new Set();
  let changed = true;

  while (changed) {
    changed = false;
    for (const [nt, rules] of Object.entries(grammar.productions)) {
      for (const rule of rules) {
        if (rule === '' || [...rule].every(c => nullable.has(c))) {
          if (!nullable.has(nt)) {
            nullable.add(nt);
            changed = true;
          }
        }
      }
    }
  }

  const newProductions = {};
  for (const [nt, rules] of Object.entries(grammar.productions)) {
    newProductions[nt] = new Set();

    for (const rule of rules) {
      const symbols = [...rule];
      const total = 1 << symbols.length;

      for (let mask = 0; mask < total; mask++) {
        let newRule = '';
        for (let i = 0; i < symbols.length; i++) {
          if ((mask & (1 << i)) || !nullable.has(symbols[i])) {
            newRule += symbols[i];
          }
        }
        if (newRule !== '') newProductions[nt].add(newRule);
      }
    }

    newProductions[nt] = [...newProductions[nt]];
  }

  return { ...grammar, productions: newProductions };
}

module.exports = removeEmptyProductions;
