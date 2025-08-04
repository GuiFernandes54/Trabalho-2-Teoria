function removeUselessSymbols(grammar) {
  const { startSymbol, productions } = grammar;
  const generating = new Set();

  // 1ª etapa: Símbolos geradores
  let changed = true;
  while (changed) {
    changed = false;
    for (const [nt, rules] of Object.entries(productions)) {
      for (const rule of rules) {
        if ([...rule].every(c => !productions[c] || generating.has(c))) {
          if (!generating.has(nt)) {
            generating.add(nt);
            changed = true;
          }
        }
      }
    }
  }

  // 2ª etapa: Símbolos alcançáveis
  const reachable = new Set([startSymbol]);
  changed = true;
  while (changed) {
    changed = false;
    for (const [nt, rules] of Object.entries(productions)) {
      if (reachable.has(nt)) {
        for (const rule of rules) {
          for (const symbol of rule) {
            if (!reachable.has(symbol)) {
              reachable.add(symbol);
              changed = true;
            }
          }
        }
      }
    }
  }

  // 3ª etapa: Mantém apenas NTs geradores e alcançáveis
  const newProductions = {};
  for (const [nt, rules] of Object.entries(productions)) {
    if (generating.has(nt) && reachable.has(nt)) {
      newProductions[nt] = rules.filter(rule =>
        [...rule].every(symbol =>
          !productions[symbol] || (generating.has(symbol) && reachable.has(symbol))
        )
      );
    }
  }

  return { ...grammar, productions: newProductions };
}

module.exports = removeUselessSymbols;
