import { defineFiche } from '../../engine/types';
import { traceSims } from '../_lib/trace';

export default defineFiche({
  id: 'python-fonctions',
  title: 'Créer et appeler une fonction',
  theme: 'python-core',
  tags: ['fonctions'],
  keywords: ['callable', '__call__', 'appelable', "object is not callable", 'instance callable', 'fonctions', 'def', 'return', 'paramètre', 'argument', 'def', 'return', 'None', 'paramètre', 'argument', 'len', 'sum', 'min', 'max', 'fonction intégrée', "'return' outside function"],
  summary: 'Définir une fonction avec `def`, lui passer des **arguments**, récupérer son résultat avec `return`.',
  concept: `
- Une **fonction** prend une entrée, la traite, et retourne un résultat. Les fonctions intégrées comme \`len()\`, \`sum()\`, \`min()\` et \`max()\` sont prêtes à l’emploi.
- On crée une fonction avec **\`def\`**, suivi du nom, des parenthèses contenant les **paramètres**, et de deux-points. Le corps est **indenté de 4 espaces**.
- **\`return\`** définit ce que la fonction renvoie. On peut retourner une variable ou directement une expression.
- Un **paramètre** est la variable définie dans la déclaration (\`def f(parametre)\`). Un **argument** est la valeur concrète passée lors de l’appel (\`f(42)\`).
`,
  syntax: `def nom_fonction(parametre):     # créer une fonction
    ...
    return resultat               # retourner un résultat
resultat = ma_fonction(argument)  # appeler
len(), sum(), min(), max()        # fonctions intégrées`,
  simulators: traceSims(['def-appel', 'natives', 'callable']),
  comparisons: [
    {
      title: 'Je veux passer une fonction à une autre (sorted, max, map…) → callable ou pas ?',
      data: `noms = ["alice", "Bruno", "chloé"]
prix = {"café": 8.5, "pain": 1.2, "lait": 0.9}
notes = [12, 8, 17]`,
      headers: ['Je veux…', 'Code', 'Résultat', 'Comment on l’obtient'],
      rows: [
        ['trier des prénoms sans tenir compte des majuscules', '`sorted(noms, key=str.lower)`', '`["alice", "Bruno", "chloé"]`', 'on passe la **fonction elle-même**, sans parenthèses : `sorted` l’appellera sur chaque nom'],
        ['idem avec des parenthèses', '`sorted(noms, key=str.lower())`', '`TypeError: unbound method str.lower() needs an argument`', 'les parenthèses **appellent** la fonction tout de suite, sans nom à traiter'],
        ['le produit le plus cher', '`max(prix, key=prix.get)`', '`"café"`', '`prix.get` est callable : `max` compare les prix ; sans `key`, `max(prix)` → `"pain"` (ordre alphabétique)'],
        ['additionner, après avoir appelé une variable `sum`', '`sum = 0` … `sum(notes)`', '`TypeError: \'int\' object is not callable`', 'le nom `sum` désigne maintenant un entier : `del sum`, puis choisir un autre nom (`total`)'],
        ['la 1ʳᵉ note, avec des parenthèses', '`notes(0)`', '`TypeError: \'list\' object is not callable`', 'une liste ne s’appelle pas : `notes[0]`'],
        ['savoir si un objet peut être appelé', '`callable(str.lower)`, `callable(notes)`', '`True`, `False`', 'fonctions, méthodes, classes : `True` ; nombres, textes, listes : `False`'],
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
    'Les variables créées dans la fonction (ici `x`, `resultat`) **disparaissent** après le `return` (voir le schéma mémoire).',
    '`return` en dehors d’une fonction → `SyntaxError`.',
  ],
  takeaways: ['def → paramètres ; appel → arguments.', '`return` renvoie, `print` affiche.', 'Sans return : `None`.'],
  related: ['python-arguments', 'python-scopes'],
  source: 'DataXp — Les fonctions Python, chapitre 1 (sources/python-core/dataxp-les-fonctions-en-python.pdf)',
});
