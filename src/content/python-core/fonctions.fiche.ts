import { defineFiche } from '../../engine/types';
import { traceSims } from '../_lib/trace';

export default defineFiche({
  id: 'python-fonctions',
  title: 'Créer et appeler une fonction',
  theme: 'python-core',
  tags: ['fonctions'],
  keywords: ['callable', '__call__', 'appelable', "object is not callable", 'instance callable', 'fonctions', 'def', 'return', 'paramètre', 'argument', 'def', 'return', 'None', 'paramètre', 'argument', 'len', 'sum', 'min', 'max', 'fonction intégrée', "'return' outside function"],
  summary: 'Définir une fonction avec `def`, lui passer des **arguments**, récupérer son résultat avec `return`.',
  message: 'Une fonction **range un calcul sous un nom** pour le réutiliser : `def` la définit avec des **paramètres**, l’appel lui passe des **arguments**, et `return` **renvoie** le résultat (alors que `print` ne fait que l’afficher ; sans `return`, on récupère `None`).',
  concept: `
- Une **fonction** prend une entrée, la traite, et retourne un résultat. Les fonctions intégrées comme \`len()\`, \`sum()\`, \`min()\` et \`max()\` sont prêtes à l’emploi.
- On crée une fonction avec **\`def\`**, suivi du nom, des parenthèses contenant les **paramètres**, et de deux-points. Le corps est **indenté de 4 espaces**.
- **\`return\`** définit ce que la fonction renvoie. On peut retourner une variable ou directement une expression.
- Un **paramètre** est la variable définie dans la déclaration (\`def f(parametre)\`). Un **argument** est la valeur concrète passée lors de l’appel (\`f(42)\`).
`,
  data: `# les notes de maths de 4 élèves
notes = [12, 8, 17, 10]
noms = ["alice", "Bruno", "chloé"]
# produit → prix (€)
prix = {"café": 8.5, "pain": 1.2,
        "lait": 0.9}`,
  syntax: `# une fois : écrire la recette
def moyenne(liste):
    total = sum(liste)
    return total / len(liste)
# à chaque besoin : l’appeler
moyenne(notes)          # 11.75
# garder le résultat
m = moyenne([15, 9])    # 12.0
# passer une fonction, SANS ()
max(prix, key=prix.get) # "café"`,
  simulators: traceSims(['def-appel', 'natives', 'callable']),
  comparisons: [
    {
      title: 'Je veux une moyenne réutilisable → def, return, appel',
      headers: ['Je veux…', 'Code', 'Résultat', 'Comment on l’obtient'],
      rows: [
        ['la moyenne de la classe', '`moyenne(notes)`', '`11.75`', '`liste` reçoit `notes` ; `total` = 47 ; 47 / 4'],
        ['la moyenne d’une autre liste, gardée', '`m = moyenne([15, 9])`', '`m` vaut `12.0`', 'même recette, autre argument : 24 / 2'],
        ['l’afficher au lieu de la renvoyer', '`print(total / len(liste))` à la place du `return`', 'affiche `11.75`, mais `m` vaut `None`', 'sans `return`, la fonction ne **renvoie** rien'],
        ['la moyenne d’une liste vide', '`moyenne([])`', '`ZeroDivisionError: division by zero`', '`len([])` vaut 0'],
        ['`return` aligné avec `def`', '`return total / len(liste)` sans retrait', '`SyntaxError: \'return\' outside function`', 'la ligne n’est plus dans la fonction'],
        ['sans écrire de fonction', '`len`, `sum`, `min`, `max`, `sorted` appliquées à `notes`', '`4`, `47`, `8`, `17`, `[8, 10, 12, 17]`', 'fonctions intégrées, prêtes à l’emploi'],
      ],
      conclusion: '**Paramètre** = le nom dans `def moyenne(liste)`. **Argument** = la valeur donnée à l’appel (`notes`).',
    },
    {
      title: 'Je veux passer une fonction à une autre (sorted, max, map…) → callable ou pas ?',
      headers: ['Je veux…', 'Code', 'Résultat', 'Comment on l’obtient'],
      rows: [
        ['trier des prénoms sans tenir compte des majuscules', '`sorted(noms, key=str.lower)`', '`["alice", "Bruno", "chloé"]`', 'on passe la **fonction elle-même**, sans parenthèses ; sans `key` : `["Bruno", "alice", "chloé"]` (les majuscules passent avant)'],
        ['idem avec des parenthèses', '`sorted(noms, key=str.lower())`', '`TypeError: unbound method str.lower() needs an argument`', 'les parenthèses **appellent** la fonction tout de suite, sans nom à traiter'],
        ['le produit le plus cher', '`max(prix, key=prix.get)`', '`"café"`', '`prix.get` est callable : `max` compare les prix ; sans `key`, `max(prix)` → `"pain"` (ordre alphabétique)'],
        ['additionner, après avoir appelé une variable `sum`', '`sum = 0` … `sum(notes)`', '`TypeError: \'int\' object is not callable`', 'le nom `sum` désigne maintenant un entier : `del sum`, puis choisir un autre nom (`total`)'],
        ['la 1ʳᵉ note, avec des parenthèses', '`notes(0)`', '`TypeError: \'list\' object is not callable`', 'une liste ne s’appelle pas : `notes[0]`'],
        ['savoir si un objet peut être appelé', '`callable(moyenne)`, `callable(notes)`', '`True`, `False`', 'fonctions, méthodes, classes : `True` ; nombres, textes, listes : `False`'],
      ],
      conclusion: 'Une fonction **sans** parenthèses = l’objet fonction, qu’on peut passer à `sorted`, `max`, `map`, `apply`. **Avec** parenthèses = son résultat.',
    },
  ],
  deepDives: [
    {
      title: 'Le concept de callable',
      body: `Un objet est **callable** si \`objet(...)\` est valide. Python regarde le **type** de l’objet : s’il définit \`__call__\`, l’appel est possible. \`callable(obj)\` fait exactement ce test.

Il y a **deux niveaux**, et c’est ce qui surprend :

- \`Remise(20)\` : on appelle la **classe** ; c’est \`type.__call__\` qui s’exécute et **fabrique une instance**. Toute classe est donc callable.
- \`soldes(50)\` : on appelle l’**instance** ; Python exécute \`type(soldes).__call__(soldes, 50)\`, c’est-à-dire \`Remise.__call__\`. Ça ne marche que si la classe l’a défini.

En data, cela explique les erreurs \`'int' object is not callable\` (un nom de fonction écrasé : \`sum = 0\` puis \`sum(...)\`) et pourquoi \`map\`, \`apply\` ou \`sorted(key=…)\` attendent une fonction **sans** parenthèses.`,
      code: `class Remise:
    def __init__(self, pct):
        self.pct = pct
    def __call__(self, prix):
        return prix * (1 - self.pct / 100)

soldes = Remise(20)  # appeler la CLASSE
                     # → crée un objet
soldes(50)           # 40.0 : appeler l’OBJET
                     # → Remise.__call__
callable(soldes)     # True`,
    },
  ],
  pitfalls: [
    '`print()` dans une fonction **affiche** mais ne renvoie rien : le résultat récupéré vaut `None`.',
    'Les variables créées dans la fonction (ici `total`) **disparaissent** après le `return` (voir le schéma mémoire).',
    '`return` en dehors d’une fonction → `SyntaxError`.',
  ],
  takeaways: ['def → paramètres ; appel → arguments.', '`return` renvoie, `print` affiche.', 'Sans return : `None`.'],
  related: ['python-arguments', 'python-scopes'],
  source: 'DataXp — Les fonctions Python, chapitre 1 (sources/python-core/dataxp-les-fonctions-en-python.pdf)',
});
