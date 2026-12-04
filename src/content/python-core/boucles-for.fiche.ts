import { defineFiche } from '../../engine/types';
import { traceSims } from '../_lib/trace';

export default defineFiche({
  id: 'python-boucles-for',
  title: 'Les boucles for : itérer et accumuler',
  theme: 'python-core',
  tags: ['controle', 'types'],
  keywords: ['boucles', 'for', 'accumulateur', 'append', 'csv', 'for', 'in', 'itération', 'indentation', 'somme', 'accumulateur', 'append', 'open', 'reader', 'csv', 'float', 'sum', 'len', 'moyenne', 'IndentationError', 'unsupported operand type'],
  summary: 'Répéter un bloc pour chaque élément d’une liste, accumuler un total, construire une liste avec `append()`.',
  message: 'Une boucle `for` répète le **même bloc indenté** pour chaque élément. Le schéma de base : **initialiser avant** la boucle (`total = 0`, `res = []`), **accumuler dedans** (`+=`, `append`), **utiliser après**.',
  concept: `
- La boucle **\`for\`** répète un bloc de code pour **chaque élément** d’une liste, indispensable pour traiter de grands jeux de données.
- Le **corps** de la boucle (le code indenté de **4 espaces**) s’exécute une fois par élément. Chaque exécution s’appelle une **itération**.
- On **accumule** des valeurs dans une variable initialisée **avant** la boucle (\`somme = 0\`), puis on utilise le résultat **après** la boucle.
- \`liste.append(valeur)\` ajoute des éléments un par un à une liste existante.
`,
  data: `# les notes de maths de 4 élèves
notes = [12, 8, 17, 10]
# des prix lus dans un CSV (texte)
prix_txt = ["2.99", "0", "4.99"]`,
  syntax: `# 1. avant : le total part de 0
somme = 0
# 2. dedans : une note par tour
for note in notes:
    somme += note
# 3. après : utiliser le résultat
moyenne = somme / len(notes)
# construire une liste de nombres
prix = []
for p in prix_txt:
    prix.append(float(p))`,
  simulators: traceSims(['accumuler', 'boucle-append']),
  comparisons: [{
    title: 'Je veux… → quelle boucle ?',
    headers: ['Je veux…', 'Code', 'Résultat', 'Comment on l’obtient'],
    rows: [
      ['la somme des notes', '`somme = 0`\n`for note in notes:`\n`    somme += note`', '`47`', '0 + 12 = 12, + 8 = 20, + 17 = 37, + 10 = 47'],
      ['la moyenne', '`somme / len(notes)`', '`11.75`', '47 / 4, calculé **après** la boucle'],
      ['la meilleure note', '`meilleure = notes[0]`\n`for note in notes:`\n`    if note > meilleure:`\n`        meilleure = note`', '`17`', 'on garde la plus grande vue jusqu’ici : 12, 12, 17, 17'],
      ['combien ont la moyenne', '`n = 0`\n`for note in notes:`\n`    if note >= 10:`\n`        n += 1`', '`3`', '12, 17 et 10 (8 ne compte pas)'],
      ['les prix en nombres', '`prix = []`\n`for p in prix_txt:`\n`    prix.append(float(p))`', '`[2.99, 0.0, 4.99]`', 'un `append` par tour : la liste grandit de 1'],
      ['la position et la note', '`for i, note in enumerate(notes):`', '`(0, 12)`, `(1, 8)`, `(2, 17)`, `(3, 10)`', '`enumerate` donne la position **et** l’élément'],
    ],
    conclusion: 'Raccourcis une fois la logique comprise : `sum(notes)` → 47, `max(notes)` → 17. La boucle sert quand on ajoute une règle (convertir, filtrer, compter).',
  }],
  pitfalls: [
    '`somme = 0` **dans** la boucle la remet à 0 à chaque tour : à la fin `somme` vaut 10 (la dernière note), moyenne 2.5.',
    '`sum(prix_txt)` → `TypeError: unsupported operand type(s) for +: \'int\' and \'str\'` : convertir d’abord.',
    '`prix = [float(p)]` dans la boucle remplace la liste : il ne reste que `[4.99]`.',
    'Oublier l’indentation → `IndentationError: expected an indented block`.',
  ],
  takeaways: ['Initialiser avant, accumuler dedans, utiliser après.', 'Construire une liste : `[]` avant, `append` dedans.', 'Corps indenté de 4 espaces.'],
  related: ['python-listes', 'python-conditions-if'],
  source: 'DataXp — Opérateurs et structures de données en Python, chapitre 1 (sources/python-core/dataxp-les-boucles-for.pdf)',
});
