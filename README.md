# Trabalho 2 de Teoria — Simplificador e Normalizador de Gramáticas

Este projeto tem como objetivo **simplificar** e **normalizar** gramáticas livres de contexto (GLC), aplicando transformações formais como:
- remoção de produções vazias,
- substituições unitárias,
- remoção de símbolos inúteis,
- eliminação de recursão à esquerda,
- transformação para as formas normais de **Chomsky** e **Greibach**.

---

##  Funcionalidades

- ✅ Simplificação de gramáticas:
  - Remoção de produções vazias (ε-produções)
  - Eliminação de produções unitárias
  - Remoção de símbolos não alcançáveis e não geradores

- ✅ Melhorias estruturais:
  - Eliminação de recursão à esquerda

- ✅ Normalizações:
  - Conversão para **Forma Normal de Chomsky**
  - Conversão para **Forma Normal de Greibach**

---

 ## 📁 Estrutura do Projeto
 Trabalho-2-Teoria/
│
├── index.js # Ponto de entrada principal
├── grammar.json # Gramática original
├── simplifiedGrammar.json # Resultado das simplificações
├── noLeftRecursionGrammar.json # Sem recursão à esquerda
│
├── simplificacao/
│ ├── producoes-vazias.js
│ ├── substituicoes.js
│ └── simbolos-inuteis.js
│
├── melhorias/
│ └── recursao.js
│
└── normalizacao/
├── chomsky.js
└── greibach.js

