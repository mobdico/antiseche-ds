import { defineFiche } from '../../engine/types';
import { traceSims } from '../_lib/trace';

export default defineFiche({
  id: 'python-conditions-multiples',
  title: 'Les conditions multiples : and, or, elif, else',
  theme: 'python-core',
  tags: ['controle', 'erreurs'],
  keywords: ['conditions', 'and', 'or', 'elif', 'else', 'erreur logique', 'and', 'or', 'not', 'parenthèses', '>', '<', '>=', '<=', 'else', 'elif', 'erreur logique', 'priorité and or'],
  summary: 'Combiner des conditions avec `and` / `or`, contrôler la logique avec des parenthèses, enchaîner `if` / `elif` / `else`.',
  message: '`and` : **toutes** les conditions vraies ; `or` : **au moins une** ; des **parenthèses** dès qu’on les mélange. `if / elif / else` choisit **une seule** branche : la première vraie gagne, donc on va du cas **le plus restrictif** au plus large.',
  concept: `
- **\`and\`** : True uniquement si **toutes** les conditions sont True. Dès qu’une seule est False, tout est False.
- **\`or\`** : True dès qu’**au moins une** condition est True. False seulement si toutes sont False.
- **Parenthèses** : quand on combine \`and\` et \`or\`, elles contrôlent l’ordre d’évaluation. Sans elles, **\`and\` est évalué avant \`or\`**.
- Les opérateurs \`>\`, \`<\`, \`>=\`, \`<=\` comparent des valeurs numériques et renvoient un booléen.
- **\`else\`** s’exécute uniquement si le \`if\` précédent est False : il capture tous les cas restants.
- **\`elif\`** s’exécute si les conditions précédentes sont False et la sienne True. **Dès qu’un bloc est exécuté, les suivants sont ignorés.**
- **Erreur logique** : le code tourne sans erreur Python mais produit un résultat faux. Plus difficile à repérer qu’une erreur de syntaxe.
`,
  data: `# 5 applis : nom, prix (€), genre
apps = [
    ["Quiz", 0, "Games"],
    ["Golf", 2, "Games"],
    ["Chat", 0, "Social"],
    ["Photo", 3, "Social"],
    ["Radio", 0, "Music"],
]
# des abonnements à classer (€)
tarifs = [0, 5, 15, 30]`,
  syntax: `# les jeux gratuits : TOUT vrai
prix == 0 and genre == "Games"
# jeux ou réseaux : AU MOINS UN
genre == "Games" or genre == "Social"
# mélange and / or : parenthèses !
prix == 0 and (genre == "Games"
               or genre == "Social")
# une catégorie par tarif :
# du plus précis au plus large
if prix == 0:
    categorie = "gratuit"
elif prix < 10:
    categorie = "abordable"
else:
    categorie = "cher"`,
  simulators: traceSims(['and-or', 'elif']),
  comparisons: [{
    title: 'Je veux filtrer les applis → and, or, not ?',
    headers: ['Je veux…', 'Condition', 'Résultat', 'Comment on l’obtient'],
    rows: [
      ['les jeux gratuits', '`prix == 0 and genre == "Games"`', '`["Quiz"]`', 'Golf est un jeu mais coûte 2 € : `and` exige les deux'],
      ['les jeux et les réseaux sociaux', '`genre == "Games" or genre == "Social"`', '`["Quiz", "Golf", "Chat", "Photo"]`', 'une seule condition vraie suffit ; Radio (Music) est exclue'],
      ['les jeux **ou** réseaux gratuits, sans parenthèses', '`prix == 0 and genre == "Games" or genre == "Social"`', '`["Quiz", "Chat", "Photo"]` ❌', 'lu `(gratuit and jeu) or social` : Photo (3 €) passe'],
      ['idem, avec parenthèses', '`prix == 0 and (genre == "Games" or genre == "Social")`', '`["Quiz", "Chat"]`', 'd’abord « jeu ou social », puis « et gratuit »'],
      ['les applis payantes', '`not prix == 0`', '`["Golf", "Photo"]`', '`not` inverse : même résultat que `prix != 0`'],
    ],
    conclusion: 'Sans parenthèses, `and` passe **avant** `or`. Le code tourne sans erreur mais le résultat est faux : c’est une **erreur logique**.',
  }, {
    title: 'Je veux une catégorie par tarif → if / elif / else',
    headers: ['Je veux…', 'Structure', 'Résultat pour 0, 5, 15, 30', 'Comment on l’obtient'],
    rows: [
      ['gratuit / abordable (< 10) / cher (< 20) / très cher', '`if prix == 0` → `elif prix < 10` → `elif prix < 20` → `else`', 'gratuit, abordable, cher, très cher', 'Python teste dans l’ordre et **s’arrête au premier vrai**'],
      ['idem, conditions dans le désordre', '`if prix < 20` → `elif prix < 10` → `elif prix == 0` → `else`', 'cher, cher, cher, très cher ❌', '0 et 5 sont déjà `< 20` : les `elif` suivants ne sont jamais testés'],
      ['idem, avec deux `if` au lieu de `if/elif`', '`if prix == 0: …` puis `if prix < 10: … else: …`', 'abordable, abordable, très cher, très cher ❌', 'le 2ᵉ `if` est toujours testé : il écrase « gratuit », et son `else` attrape 15'],
    ],
    conclusion: 'Ranger les conditions **du plus restrictif au plus large** ; `else` capture tout le reste.',
  }],
  pitfalls: [
    '`a and b or c` se lit `(a and b) or c` : souvent pas ce qu’on voulait.',
    'Mettre la condition la plus large en premier dans un `if/elif` : les suivantes ne sont jamais atteintes.',
    'Deux `if` successifs au lieu de `if/elif` : le second peut écraser le résultat du premier.',
  ],
  takeaways: ['and : tout vrai ; or : au moins un.', 'Toujours des parenthèses quand on mélange and / or.', 'if/elif : du plus restrictif au plus large.'],
  related: ['python-conditions-if', 'pandas-selection-avancee'],
  source: 'DataXp — Opérateurs et structures de données en Python, chapitre 3 (sources/python-core/dataxp-les-conditions-multiples.pdf)',
});
