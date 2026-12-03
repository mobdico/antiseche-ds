import { defineFiche } from '../../engine/types';
import { traceSims } from '../_lib/trace';

export default defineFiche({
  id: 'python-listes',
  title: 'Les listes : indexation, slicing, listes de listes',
  theme: 'python-core',
  tags: ['selection', 'references'],
  keywords: ['listes', 'indexation', 'slicing', 'liste de listes', 'list', '[]', 'len', 'index', 'indexation négative', '[-1]', 'slicing', '[m:n]', '[::-1]', 'IndexError', 'list index out of range', 'double indexation'],
  summary: 'Créer une liste, lire un élément par son **index** (positif ou négatif), extraire une tranche, manipuler une liste de listes.',
  concept: `
- Une **liste** est une collection **ordonnée** d’éléments, définie entre crochets \`[]\` et séparée par des virgules.
- L’indexation **commence à 0** : le premier élément est à l’index 0, le deuxième à l’index 1, etc.
- L’**indexation négative** accède aux éléments depuis la fin : \`-1\` pour le dernier, \`-2\` pour l’avant-dernier.
- Le **slicing** \`liste[m:n]\` extrait les éléments de l’index m (**inclus**) à l’index n (**exclu**).
- Une **liste de listes** regroupe plusieurs lignes de données dans une seule variable, comme un tableau.
`,
  syntax: `ma_liste = [1, 2, 3]     # créer une liste
len(ma_liste)            # longueur
ma_liste[0]              # 1er élément
ma_liste[-1]             # dernier élément
ma_liste[1:3]            # slicing (3 exclu)
donnees = [ligne_1, ligne_2]   # liste de listes
donnees[0][-1]           # double indexation`,
  simulators: traceSims(['indexation', 'liste-de-listes']),
  pitfalls: [
    '`liste[len(liste)]` → `IndexError` : le dernier index est `len(liste) - 1`.',
    'En slicing, une borne trop grande ne provoque **pas** d’erreur (`lettres[1:100]`).',
    '`liste[1:3]` contient 2 éléments, pas 3.',
    'Un slicing crée une **nouvelle** liste ; un index simple renvoie l’élément lui-même.',
  ],
  takeaways: ['Index de 0 à `len − 1` ; −1 = dernier.', '`[m:n]` : m inclus, n exclu.', '`donnees[ligne][colonne]`.'],
  mentalModel: {
    title: 'La règle',
    code: `# NOUVELLE liste, notes intacte
classement = sorted(notes, reverse=True)
# trie notes elle-même → None
notes.sort()
# pour modifier sans risque
copie = notes.copy()
# ajoute UN article
panier.append("lait")
# ajoute CHAQUE article
panier.extend(["œufs", "sel"])`,
    note: 'Une méthode qui modifie la liste sur place (`sort`, `append`, `extend`, `reverse`) renvoie `None` : ne jamais réaffecter son résultat.',
  },
  comparisons: [{
    title: 'Je veux trier… → sort ou sorted ?',
    data: `# dans l’ordre de saisie
notes = [12, 8, 17, 10]
noms = ["alice", "Bruno", "chloé"]
eleves = [("Ana", 12), ("Bob", 8),
          ("Chloé", 17)]`,
    headers: ['Je veux…', 'Code', 'Résultat', 'Comment on l’obtient'],
    rows: [
      ['un classement des notes, **sans perdre** l’ordre de saisie', '`sorted(notes, reverse=True)`', '`[17, 12, 10, 8]` ; `notes` reste `[12, 8, 17, 10]`', '`sorted` fabrique une **nouvelle** liste'],
      ['trier la liste **une fois pour toutes**', '`notes.sort()`', '`notes` devient `[8, 10, 12, 17]`', '`.sort()` modifie la liste elle-même et renvoie `None`'],
      ['garder le résultat de `.sort()`', '`notes = notes.sort()`', '`notes` vaut **`None`** : la liste est perdue', 'on a rangé le `None` renvoyé dans `notes`'],
      ['trier des prénoms par ordre alphabétique', '`sorted(noms)`', '`["Bruno", "alice", "chloé"]`', 'les **majuscules passent avant** les minuscules'],
      ['idem, sans tenir compte des majuscules', '`sorted(noms, key=str.lower)`', '`["alice", "Bruno", "chloé"]`', '`key` : chaque nom est comparé en minuscules'],
      ['classer les élèves **par note**', '`sorted(eleves, key=lambda e: e[1], reverse=True)`', '`[("Chloé", 17), ("Ana", 12), ("Bob", 8)]`', '`e[1]` = la note de chaque paire'],
      ['trier un tuple', '`(12, 8).sort()`', '`AttributeError: \'tuple\' object has no attribute \'sort\'`', 'un tuple ne se modifie pas : `sorted((12, 8))` → `[8, 12]`'],
    ],
    conclusion: 'Garder l’original → `sorted`. Le remplacer → `.sort()` seul, sans `=`.',
  }, {
    title: 'Je veux ranger des valeurs… → list, tuple ou set ?',
    data: `villes = ["Paris", "Lyon", "Paris", "Nice"]
# latitude, longitude
gps = (48.85, 2.35)
liste_noire = {"Bob", "Dan"}`,
    headers: ['Je veux…', 'Outil', 'Résultat', 'Comment on l’obtient'],
    rows: [
      ['une collection qui **évolue** (un panier, des mesures)', '`list` : `panier.append("lait")`', 'ordre et doublons gardés', 'modifiable, accès par position `panier[0]`'],
      ['un enregistrement **fixe** : des coordonnées GPS', '`tuple` : `gps[0]`', '`48.85`', '`gps[0] = 0` → `TypeError: \'tuple\' object does not support item assignment` : protégé'],
      ['les villes **différentes** de mes clients', '`set(villes)`', '`{"Paris", "Lyon", "Nice"}` (3 villes)', 'un set n’a **pas de doublon** ; son ordre n’est pas garanti'],
      ['savoir si un client est sur la liste noire', '`"Bob" in liste_noire`', '`True`', 'le test d’appartenance est la spécialité du set'],
      ['le 1ᵉʳ élément d’un set', '`liste_noire[0]`', '`TypeError: \'set\' object is not subscriptable`', 'un set n’a **pas de positions**'],
      ['une clé de dictionnaire composée : (ville, année)', '`ventes[("Paris", 2024)] = 120`', 'OK', 'avec une liste `["Paris", 2024]` → `TypeError: unhashable type: \'list\'`'],
    ],
    conclusion: 'Attention : `(1)` est un entier ; un tuple d’un seul élément s’écrit `(1,)`.',
  }, {
    title: 'Je veux une version corrigée des notes sans abîmer l’originale → copier',
    data: `notes = [12, 8, 17]
# notes par élève : [maths, physique]
classe = [[12, 15], [8, 11]]`,
    headers: ['Je veux…', 'Code', 'Après la correction', 'Comment on l’obtient'],
    rows: [
      ['corriger une note dans une « copie »', '`b = notes` puis `b[1] = 10`', '`notes` = `[12, 10, 17]` : **l’originale est modifiée**', '`b = notes` ne copie rien : deux noms pour la **même** liste'],
      ['idem avec une vraie copie', '`b = notes.copy()` puis `b[1] = 10`', '`notes` = `[12, 8, 17]`', 'nouvelle liste (aussi : `notes[:]`, `list(notes)`)'],
      ['ajouter un élève à la copie de la classe', '`b = classe.copy()` puis `b.append([17, 9])`', '`classe` intacte', 'la liste extérieure est bien nouvelle'],
      ['corriger une note **dans** la copie de la classe', '`b = classe.copy()` puis `b[1][0] = 10`', '`classe` = `[[12, 15], [10, 11]]` : **modifiée**', 'les sous-listes (les élèves) sont **partagées**'],
      ['une copie totalement indépendante', '`b = copy.deepcopy(classe)` puis `b[1][0] = 10`', '`classe` intacte', 'recopie aussi les sous-listes'],
    ],
    conclusion: 'Pour une liste de nombres ou de textes, `.copy()` suffit. Pour une liste de listes, `copy.deepcopy`.',
  }],
  deepDives: [{
    title: 'Pourquoi a.copy() ne suffit pas pour une liste de listes',
    body: `Une liste ne contient pas ses éléments : elle contient des **références** vers eux. \`a.copy()\` crée une nouvelle liste… qui contient **les mêmes références**.

Ajouter un élément à \`b\` ne touche pas \`a\`. Mais \`b[1]\` et \`a[1]\` désignent **la même** sous-liste : la modifier se voit des deux côtés. \`copy.deepcopy\` recopie aussi les sous-listes.`,
    code: `classe = [[12, 15], [8, 11]]
b = classe.copy()
b.append([17, 9])   # classe intacte
b[1][0] = 10        # classe[1] = [10, 11] !
                    # ← élève partagé

import copy
c = copy.deepcopy(classe)
# c[1] est un nouvel élève`,
  }],
  related: ['python-boucles-for', 'python-variables'],
  source: 'DataXp — Introduction à la programmation Python, chapitre 4 (sources/python-core/dataxp-les-listes-python.pdf)',
});
