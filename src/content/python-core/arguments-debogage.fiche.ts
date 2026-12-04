import { defineFiche } from '../../engine/types';
import { traceSims } from '../_lib/trace';

export default defineFiche({
  id: 'python-arguments',
  title: 'Arguments, paramètres et débogage',
  theme: 'python-core',
  tags: ['fonctions', 'erreurs'],
  keywords: ['fonctions', 'arguments', 'positionnels', 'nommés', 'traceback', 'débogage', 'argument positionnel', 'argument nommé', 'keyword', 'traceback', 'TypeError', 'missing 1 required positional argument', 'unsupported operand type(s)', 'ZeroDivisionError', 'débogage'],
  summary: 'Rendre une fonction réutilisable avec des paramètres, appeler par position ou par nom, combiner des fonctions et **lire un traceback**.',
  message: 'Un **paramètre** rend la fonction réutilisable pour n’importe quelle donnée ; à l’appel, on passe les arguments **par position** ou **par nom**. Quand ça plante, le **traceback** se lit **de bas en haut** : l’erreur en dernière ligne, le chemin qui y mène au-dessus.',
  concept: `
- Les **paramètres** rendent une fonction **réutilisable** : au lieu de coder en dur un dataset ou un indice, on les passe en paramètre.
- Les **arguments nommés** utilisent \`parametre=valeur\` : l’ordre n’a pas d’importance.
- Les **arguments positionnels** sont passés sans nom : \`table_freq(donnees_apps, 7)\`. L’**ordre est crucial**.
- On peut **réutiliser des fonctions** à l’intérieur d’autres fonctions pour construire des opérations complexes.
- Un **traceback** remonte la chaîne d’appels. La **dernière ligne** indique le type d’erreur ; les lignes précédentes montrent **où** elle s’est produite.
`,
  data: `# 3 applis : nom, prix (€), genre
apps = [
    ["Quiz", 0, "Games"],
    ["Golf", 2, "Games"],
    ["Radio", 0, "Music"],
]
notes = [12, 8, 17, 10]
# notes lues dans un CSV : du texte
notes_csv = ["12", "8"]`,
  syntax: `# une fonction, 2 réglages
def table_freq(dataset, indice):
    freq = {}
    for ligne in dataset:
        v = ligne[indice]
        freq[v] = freq.get(v, 0) + 1
    return freq
# par position : l’ordre compte
table_freq(apps, 2)
# par nom : l’ordre est libre
table_freq(indice=2, dataset=apps)
# une erreur ? lire la DERNIÈRE
# ligne du traceback, puis remonter`,
  simulators: traceSims(['positionnels-nommes', 'traceback']),
  comparisons: [{
    title: 'Je veux compter les applis → comment passer les arguments ?',
    headers: ['Je veux…', 'Appel', 'Résultat', 'Comment on l’obtient'],
    rows: [
      ['compter les applis par genre', '`table_freq(apps, 2)`', '`{"Games": 2, "Music": 1}`', '`dataset` ← `apps`, `indice` ← 2 (colonne genre), **dans l’ordre**'],
      ['compter les applis par prix', '`table_freq(apps, 1)`', '`{0: 2, 2: 1}`', 'même fonction, autre colonne : 2 gratuites, 1 à 2 €'],
      ['par genre, en nommant les arguments', '`table_freq(dataset=apps, indice=2)`', '`{"Games": 2, "Music": 1}`', 'chaque valeur va au paramètre nommé'],
      ['idem, dans un autre ordre', '`table_freq(indice=2, dataset=apps)`', '`{"Games": 2, "Music": 1}`', 'nommés : l’ordre ne compte plus'],
      ['positionnels inversés', '`table_freq(2, apps)`', '`TypeError: \'int\' object is not iterable`', '`dataset` reçoit 2 : `for ligne in 2` plante, **loin** de l’appel'],
      ['en oubliant la colonne', '`table_freq(apps)`', '`TypeError: table_freq() missing 1 required positional argument: \'indice\'`', 'chaque paramètre sans valeur par défaut est obligatoire'],
    ],
  }, {
    title: 'Je veux comprendre une erreur → lire le traceback de bas en haut',
    headers: ['Je veux…', 'Appel', 'Dernière ligne du traceback', 'Comment on l’obtient'],
    rows: [
      ['la moyenne de la classe', '`moyenne(notes)`', 'pas d’erreur : `11.75`', '`moyenne` appelle `somme` (47), puis divise par 4'],
      ['la moyenne des notes du CSV', '`moyenne(notes_csv)`', '`TypeError: unsupported operand type(s) for +=: \'int\' and \'str\'`', 'au-dessus : `moyenne` → `somme` → `total += v`. Cause : `"12"` est du texte → convertir avec `float`'],
      ['la moyenne d’une classe vide', '`moyenne([])`', '`ZeroDivisionError: division by zero`', 'au-dessus : la ligne `somme(col) / len(col)` de `moyenne`, avec `len([])` = 0'],
    ],
    conclusion: 'La **dernière ligne** dit *quoi* ; les lignes `File …, line …, in …` au-dessus disent *où*, de l’appel jusqu’à la ligne fautive.',
  }],
  pitfalls: [
    'Arguments positionnels dans le mauvais ordre : l’erreur apparaît **loin** de l’appel (`\'int\' object is not iterable`).',
    'Argument oublié → `TypeError: … missing 1 required positional argument`.',
    'Un traceback se lit **de bas en haut** : commencer par la dernière ligne.',
  ],
  takeaways: ['Positionnels = par ordre ; nommés = par nom.', 'Traceback : erreur en bas, chemin au-dessus.', 'Petites fonctions combinées (`moyenne` utilise `somme`).'],
  related: ['python-fonctions', 'python-fonctions-natives'],
  source: 'DataXp — Les fonctions Python, chapitre 2 (sources/python-core/dataxp-arguments-parametres-debogage.pdf)',
});
