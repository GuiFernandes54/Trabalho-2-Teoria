function removeUnitProductions(grammar) {
  const { productions } = grammar;
  const unitPairs = new Set();

  for (const nt of Object.keys(productions)) {
    unitPairs.add(`${nt},${nt}`);
  }

  let changed = true;
  while (changed) {
    changed = false;
    for (const [nt, rules] of Object.entries(productions)) {
      for (const rule of rules) {
        if (productions[rule]) {
          const key = `${nt},${rule}`;
          if (!unitPairs.has(key)) {
            unitPairs.add(key);
            changed = true;
          }
        }
      }
    }
  }

  const newProductions = {};
  for (const [nt, rules] of Object.entries(productions)) {
    newProductions[nt] = [];
  }

  for (const pair of unitPairs) {
    const [a, b] = pair.split(',');
    for (const rule of productions[b]) {
      if (!productions[rule]) {
        if (!newProductions[a].includes(rule)) {
          newProductions[a].push(rule);
        }
      }
    }
  }

  return { ...grammar, productions: newProductions };
}

module.exports = removeUnitProductions;
