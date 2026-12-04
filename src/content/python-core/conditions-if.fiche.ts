import { defineFiche } from '../../engine/types';
import { traceSims } from '../_lib/trace';

export default defineFiche({
  id: 'python-conditions-if',
  title: 'Les conditions avec if',
  theme: 'python-core',
  tags: ['controle', 'selection'],
  keywords: ['conditions', 'if', 'booléens', 'filtrer', 'indentation', 'if', '==', '!=', 'True', 'False', 'bool', 'IndentationError', 'filtrer', 'append', 'comparaison', 'Maybe you meant'],
  summary: 'Exécuter un bloc seulement si une condition est vraie, et combiner `for` + `if` + `append()` pour filtrer une liste.',
  message: '`if` exécute un bloc **seulement si** la condition est vraie (`==` compare, `=` affecte). Avec une boucle, `for` + `if` + `append` **filtre** une liste : on ne garde que les éléments qui passent le test.',
  concept: `
- L’instruction **\`if\`** exécute un bloc de code uniquement quand la condition qui la suit vaut **True**.
- Les opérateurs **\`==\`** (égal) et **\`!=\`** (différent) comparent deux valeurs et renvoient un booléen.
- **True** et **False** sont des valeurs de type \`bool\`, un type de données à part entière.
- Le corps d’un \`if\` doit être **indenté de 4 espaces** : sans indentation, Python renvoie une \`IndentationError\`.
- On combine une boucle \`for\`, un \`if\` et \`liste.append()\` pour **filtrer** et collecter les éléments selon un critère.
`,
  data: `# 4 applis, dans le même ordre :
# leur prix (€)
prix = [0.0, 2.99, 0.0, 4.99]
# leur note utilisateurs
notes = [4.5, 3.9, 4.1, 4.8]`,
  syntax: `# == compare, = affecte
prix[0] == 0.0        # True
# garder les notes des gratuites
gardees = []
for i in range(len(prix)):
    if prix[i] == 0.0:
        gardees.append(notes[i])
# → [4.5, 4.1]`,
  simulators: traceSims(['filtrer']),
  comparisons: [{
    title: 'Je veux garder certaines applis → quelle condition ?',
    headers: ['Je veux…', 'Condition', 'Résultat', 'Comment on l’obtient'],
    rows: [
      ['les notes des applis **gratuites**', '`prix[i] == 0.0`', '`[4.5, 4.1]`', 'applis 0 et 2 : prix 0.0'],
      ['les notes des applis **payantes**', '`prix[i] != 0.0`', '`[3.9, 4.8]`', 'applis 1 et 3 : 2.99 et 4.99'],
      ['idem gratuites, en comparant à 0', '`prix[i] == 0`', '`[4.5, 4.1]`', '`0 == 0.0` vaut `True` : int et float se comparent par valeur'],
      ['les **mieux notées**', '`notes[i] >= 4.5`', '`[4.5, 4.8]`', '4.5 compte : `>=` inclut la limite'],
      ['avec un seul `=`', '`if prix[i] = 0.0:`', '`SyntaxError: … Maybe you meant \'==\' instead of \'=\'?`', '`=` range une valeur, il ne compare pas'],
      ['`append` pas indenté sous le `if`', '`if prix[i] == 0.0:`\n`gardees.append(notes[i])`', '`IndentationError: expected an indented block after \'if\'`', 'un `if` doit avoir au moins une ligne décalée de 4 espaces en dessous'],
    ],
    conclusion: '`for` + `if` + `append` = un **filtre**. Le bloc indenté sous le `if` ne s’exécute que si la condition vaut `True`.',
  }],
  pitfalls: [
    '`if prix[i] = 0.0:` (un seul `=`) → `SyntaxError` : `=` affecte, `==` compare.',
    'Corps du `if` non indenté → `IndentationError: expected an indented block after \'if\' statement`.',
    '`prix[i] == 0` marche aussi : `0 == 0.0` vaut `True`.',
  ],
  takeaways: ['`==` compare, `=` affecte.', 'Le bloc indenté ne s’exécute que si la condition est True.', 'for + if + append = filtre.'],
  related: ['python-boucles-for', 'python-conditions-multiples'],
  source: 'DataXp — Opérateurs et structures de données en Python, chapitre 2 (sources/python-core/dataxp-les-conditions-if-else-elif.pdf)',
});
