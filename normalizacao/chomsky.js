function convertToChomskyNormalForm(grammar) {
  const { startSymbol, productions } = grammar;
  const newProductions = { ...productions };

  // 1: Substituir terminais em regras com mais de 1 símbolo
  for (const [nt, rules] of Object.entries(newProductions)) {
    newProductions[nt] = rules.map(rule => {
      if (rule.length > 1) {
        return [...rule].map(sym => {
          if (/[a-z]/.test(sym)) {
            const newNt = `X_${sym}`;
            if (!newProductions[newNt]) newProductions[newNt] = [sym];
            return newNt;
          }
          return sym;
        }).join('');
      }
      return rule;
    });
  }

  // 2: Quebrar regras com comprimento > 2
  const additional = {};
  for (const [nt, rules] of Object.entries(newProductions)) {
    const newRules = [];
    rules.forEach(rule => {
      if (rule.length <= 2) {
        newRules.push(rule);
      } else {
        let lastNt = rule[0];
        for (let i = 1; i < rule.length - 1; i++) {
          const newNt = `Y_${nt}_${i}`;
          additional[newNt] = [`${lastNt}${rule[i]}`];
          lastNt = newNt;
        }
        newRules.push(`${lastNt}${rule[rule.length - 1]}`);
      }
    });
    newProductions[nt] = newRules;
  }

  return { startSymbol, productions: { ...newProductions, ...additional } };
}

module.exports = convertToChomskyNormalForm;
