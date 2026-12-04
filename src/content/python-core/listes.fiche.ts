import { defineFiche } from '../../engine/types';
import { traceSims } from '../_lib/trace';

export default defineFiche({
  id: 'python-listes',
  title: 'Les listes : indexation, slicing, listes de listes',
  theme: 'python-core',
  tags: ['selection', 'references'],
  keywords: ['listes', 'indexation', 'slicing', 'liste de listes', 'list', '[]', 'len', 'index', 'indexation négative', '[-1]', 'slicing', '[m:n]', '[::-1]', 'IndexError', 'list index out of range', 'double indexation', 'sort', 'sorted', 'append', 'extend', 'copy', 'deepcopy', 'key=', 'reverse=True', 'index'],
  summary: 'Sur une classe de 4 élèves : lire un élève par sa **position**, extraire une **tranche**, lire une note dans un tableau (liste de listes), trier, ajouter, copier.',
  message: 'Une liste est une **collection ordonnée** : on lit un élément par sa **position** (de 0 à len − 1, −1 = le dernier), une **tranche** avec `[début:fin]` (fin exclue), une case d’un tableau avec `t[ligne][colonne]`. `sorted()` renvoie une nouvelle liste ; `.sort()` modifie l’originale.',
  concept: `
- Une **liste** est une collection **ordonnée** d’éléments, définie entre crochets \`[]\` et séparée par des virgules.
- L’indexation **commence à 0** : le premier élément est à l’index 0, le deuxième à l’index 1, etc.
- L’**indexation négative** accède aux éléments depuis la fin : \`-1\` pour le dernier, \`-2\` pour l’avant-dernier.
- Le **slicing** \`liste[m:n]\` extrait les éléments de l’index m (**inclus**) à l’index n (**exclu**).
- Une **liste de listes** regroupe plusieurs lignes de données dans une seule variable, comme un tableau.
`,
  data: `eleves = ["Alice", "Bruno", "Chloé", "David"]
maths = [12, 8, 17, 10]   # même ordre

# une ligne par élève :
# nom, maths, physique, info
classe = [
    ["Alice", 12, 15, 9],
    ["Bruno", 8, 11, 14],
    ["Chloé", 17, 13, 10],
    ["David", 10, 16, 12],
]`,
  syntax: `# le 1er et le dernier élève
eleves[0], eleves[-1]
# les 2 premiers : liste[début:fin]
eleves[0:2]           # fin exclue
# physique de Bruno : [ligne][colonne]
classe[1][2]          # 11
# un classement, maths intacte
sorted(maths, reverse=True)
# ajouter la note d’une élève
maths.append(14)
# travailler sans abîmer l’original
copie = maths.copy()`,
  simulators: traceSims(['indexation', 'liste-de-listes', 'liste-modifier']),
  comparisons: [{
    title: 'Je veux lire des élèves → un index ou une tranche ?',
    headers: ['Je veux…', 'Code', 'Résultat', 'Comment on l’obtient'],
    rows: [
      ['le 1er élève', '`eleves[0]`', '`"Alice"`', 'les positions commencent à **0**'],
      ['le dernier élève', '`eleves[-1]`', '`"David"`', 'un index négatif part de la fin : −1 = dernier'],
      ['combien d’élèves', '`len(eleves)`', '`4`', 'positions valides : 0 à 3 (`len − 1`)'],
      ['le 5ᵉ élève', '`eleves[4]`', '`IndexError: list index out of range`', 'il n’y a pas de position 4'],
      ['les 2 premiers', '`eleves[0:2]`', '`["Alice", "Bruno"]`', 'de 0 **inclus** à 2 **exclu** : 2 élèves'],
      ['tous sauf le premier', '`eleves[1:]`', '`["Bruno", "Chloé", "David"]`', 'sans fin : jusqu’au bout'],
      ['les 2 derniers', '`eleves[-2:]`', '`["Chloé", "David"]`', 'de l’avant-dernier jusqu’au bout'],
      ['la liste à l’envers', '`eleves[::-1]`', '`["David", "Chloé", "Bruno", "Alice"]`', 'le 3ᵉ nombre est le **pas** : −1 = à reculons'],
      ['la position de Chloé, pour lire sa note', '`eleves.index("Chloé")` puis `maths[2]`', '`2`, puis `17`', 'les deux listes sont dans le même ordre'],
    ],
    conclusion: 'Un **index** donne un élément ; une **tranche** `[début:fin]` donne une nouvelle liste, sans jamais d’erreur si la fin dépasse (`eleves[1:100]` → les 3 derniers).',
  }, {
    title: 'Je veux lire dans le tableau classe → [ligne][colonne]',
    headers: ['Je veux…', 'Code', 'Résultat', 'Comment on l’obtient'],
    rows: [
      ['toute la fiche de Bruno', '`classe[1]`', '`["Bruno", 8, 11, 14]`', 'un seul indice = une **ligne**, donc une liste'],
      ['la note de physique de Bruno', '`classe[1][2]`', '`11`', 'ligne 1 (Bruno), puis colonne 2 (nom = 0, maths = 1, **physique = 2**)'],
      ['la note d’info du dernier élève', '`classe[-1][-1]`', '`12`', 'dernière ligne, dernière colonne'],
      ['les notes d’Alice, sans son nom', '`classe[0][1:]`', '`[12, 15, 9]`', 'une tranche **dans** la ligne'],
      ['le nombre d’élèves / d’infos par élève', '`len(classe)` / `len(classe[0])`', '`4` / `4`', 'lignes / colonnes'],
      ['une 5ᵉ colonne', '`classe[1][4]`', '`IndexError: list index out of range`', 'colonnes valides : 0 à 3'],
    ],
    conclusion: '1ᵉʳ indice = la **ligne** (l’élève), 2ᵉ indice = la **colonne** (l’info).',
  }, {
    title: 'Je veux trier ou faire évoluer les notes → ce qui modifie la liste, et ce qui la laisse intacte',
    headers: ['Je veux…', 'Code', 'Ensuite, `maths` vaut', 'Comment on l’obtient'],
    rows: [
      ['un classement, en gardant l’ordre des élèves', '`classement = sorted(maths, reverse=True)`', '`[12, 8, 17, 10]` (intacte) ; `classement` = `[17, 12, 10, 8]`', '`sorted` fabrique une **nouvelle** liste'],
      ['trier une fois pour toutes', '`maths.sort()`', '`[8, 10, 12, 17]`', '`.sort()` modifie la liste et renvoie `None` ; ⚠ l’ordre ne correspond plus à `eleves`'],
      ['garder le résultat de `.sort()`', '`maths = maths.sort()`', '**`None`** : les notes sont perdues', 'on a rangé le `None` renvoyé'],
      ['classer les élèves par note de maths', '`sorted(classe, key=lambda e: e[1], reverse=True)`', 'ordre : Chloé, Alice, David, Bruno', '`key` : trier sur la colonne 1 (maths) ; chaque nom reste avec ses notes'],
      ['ajouter la note d’une nouvelle élève', '`maths.append(14)`', '`[12, 8, 17, 10, 14]`', 'ajoute **un** élément à la fin'],
      ['ajouter deux notes d’un coup', '`maths.extend([14, 9])`', '`[12, 8, 17, 10, 14, 9]`', 'ajoute **chaque** élément'],
      ['idem avec `append`', '`maths.append([14, 9])`', '`[12, 8, 17, 10, [14, 9]]`', 'la liste entière devient **un seul** élément'],
      ['corriger la note de Bruno', '`maths[1] = 10`', '`[12, 10, 17, 10]`', 'on remplace la valeur à la position 1'],
    ],
    conclusion: 'Garder l’original → `sorted`. Le modifier → `.sort()`, `.append()`, `.extend()`, `liste[i] = …`, **sans** `=` devant.',
  }, {
    title: 'Je veux corriger des notes sans abîmer l’original → copier',
    headers: ['Je veux…', 'Code', 'Ensuite', 'Comment on l’obtient'],
    rows: [
      ['corriger une note dans une « copie »', '`copie = maths` puis `copie[1] = 10`', '`maths` = `[12, 10, 17, 10]` : **l’original est modifié**', '`copie = maths` ne copie rien : deux noms pour la **même** liste'],
      ['idem avec une vraie copie', '`copie = maths.copy()` puis `copie[1] = 10`', '`maths` = `[12, 8, 17, 10]`', 'nouvelle liste (aussi : `maths[:]`, `list(maths)`)'],
      ['ajouter une élève à une copie de la classe', '`b = classe.copy()` puis `b.append(["Eva", 14, 9, 11])`', '`classe` a toujours 4 élèves', 'la liste extérieure est bien nouvelle'],
      ['corriger une note **dans** cette copie', '`b = classe.copy()` puis `b[1][1] = 10`', '`classe[1]` = `["Bruno", 10, 11, 14]` : **modifié**', 'les lignes (les élèves) sont **partagées**'],
      ['une copie totalement indépendante', '`b = copy.deepcopy(classe)` puis `b[1][1] = 10`', '`classe` intacte', 'recopie aussi chaque ligne'],
    ],
    conclusion: 'Liste de nombres ou de textes : `.copy()` suffit. Liste de listes : `copy.deepcopy`.',
  }],
  deepDives: [{
    title: 'Pourquoi classe.copy() ne suffit pas pour une liste de listes',
    body: `Une liste ne contient pas ses éléments : elle contient des **références** vers eux. \`classe.copy()\` crée une nouvelle liste… qui contient **les mêmes références** vers les 4 lignes.

Ajouter un élève à la copie ne touche pas \`classe\`. Mais la ligne de Bruno est **la même** des deux côtés : la modifier se voit partout. \`copy.deepcopy\` recopie aussi chaque ligne.`,
    code: `b = classe.copy()
b.append(["Eva", 14, 9, 11])  # classe : 4 élèves
b[1][1] = 10    # classe[1] : ["Bruno", 10, …]
                # ← ligne partagée

import copy
c = copy.deepcopy(classe)
# chaque ligne est recopiée`,
  }],
  pitfalls: [
    '`eleves[len(eleves)]` → `IndexError` : la dernière position est `len(eleves) - 1`.',
    'Une tranche trop longue ne provoque **pas** d’erreur : `eleves[1:100]` donne les 3 derniers.',
    '`eleves[1:3]` contient **2** élèves (Bruno, Chloé), pas 3.',
    '`maths.sort()` sur une liste liée à une autre (`eleves`) casse la correspondance : trier `classe` avec `key=` garde chaque nom avec ses notes.',
    '`maths = maths.sort()` → `maths` vaut `None`.',
  ],
  takeaways: ['Positions de 0 à `len − 1` ; −1 = dernier.', '`[début:fin]` : début inclus, fin exclue.', '`classe[ligne][colonne]`.', '`sorted()` = nouvelle liste ; `.sort()` = modifie.'],
  related: ['python-tuples', 'python-boucles-for', 'python-variables'],
  source: 'DataXp — Introduction à la programmation Python, chapitre 4 (sources/python-core/dataxp-les-listes-python.pdf)',
});
