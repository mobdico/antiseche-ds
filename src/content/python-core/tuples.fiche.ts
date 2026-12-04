import { defineFiche } from '../../engine/types';
import { traceSims } from '../_lib/trace';

export default defineFiche({
  id: 'python-tuples',
  title: 'Les tuples : une fiche aux champs fixes',
  theme: 'python-core',
  tags: ['types', 'selection', 'erreurs'],
  keywords: ['tuple', '()', 'immuable', 'dépaquetage', 'unpacking', 'too many values to unpack', 'does not support item assignment',
    'clé composée', 'unhashable type', 'tuple à un élément', '("a",)', 'key=lambda', 'sorted', 'max', '_'],
  summary: 'Ranger les champs d’un même enregistrement (ville, code postal, ventes) dans un **tuple** : on le lit comme une liste, on ne le modifie pas, on le dépaquette, et il peut servir de **clé** de dictionnaire.',
  message: 'Un **tuple** range les **champs fixes** d’un même enregistrement (ville, code postal, ventes) : on le lit comme une liste, on le **dépaquette** (`a, b, c = t`), mais on ne le **modifie pas** — ce qui lui permet d’être une **clé** de dictionnaire.',
  concept: `
- Un **tuple** s’écrit entre parenthèses : \`("Paris", "75001", 120)\`. Comme une liste, il est **ordonné** et se lit par position (\`t[0]\`, \`t[-1]\`).
- Il est **immuable** : une fois créé, on ne peut ni changer, ni ajouter, ni retirer un élément. Pour corriger, on en **recrée** un.
- On l’utilise pour **un enregistrement à champs fixes** : chaque position a un sens (0 = ville, 1 = code postal, 2 = ventes). Une liste sert plutôt à une **collection** qui grandit (des notes, des clients).
- Le **dépaquetage** \`ville, cp, ventes = paris\` range chaque champ dans un nom ; il faut **autant de noms que de champs**.
- Parce qu’il est immuable, un tuple peut être une **clé de dictionnaire** : \`stock[("Lyon", "vélo")]\`.
`,
  useCase: 'Une liste de magasins (ville, code postal, ventes) à parcourir, trier, résumer ; un stock repéré par deux informations à la fois (ville et produit).',
  data: `# un magasin :
# (ville, code postal, ventes)
paris = ("Paris", "75001", 120)
# tous les magasins
magasins = [
    ("Paris", "75001", 120),
    ("Lyon", "69002", 80),
    ("Nice", "06000", 95),
]
# stock repéré par (ville, produit)
stock = {("Paris", "vélo"): 4,
         ("Lyon", "vélo"): 7}`,
  syntax: `# lire un champ par sa position
paris[0]                # 'Paris'
# ranger les 3 champs dans 3 noms
ville, cp, ventes = paris
# parcourir tous les magasins
for ville, cp, ventes in magasins:
    print(ville, ventes)
# le magasin qui vend le plus
max(magasins, key=lambda m: m[2])
# une clé à 2 morceaux
stock[("Lyon", "vélo")]   # 7`,
  simulators: traceSims(['tuple-lire', 'tuple-magasins']),
  comparisons: [{
    title: 'Je veux lire ou corriger un magasin → index, dépaquetage, recréer',
    headers: ['Je veux…', 'Code', 'Résultat (exécuté)', 'Comment on l’obtient'],
    rows: [
      ['la ville', '`paris[0]`', '`\'Paris\'`', 'position 0 = 1er champ, comme une liste'],
      ['les ventes', '`paris[-1]`', '`120`', '−1 = le dernier champ'],
      ['les 3 champs dans 3 noms', '`ville, cp, ventes = paris`', '`ville` = `\'Paris\'`, `cp` = `\'75001\'`, `ventes` = `120`', 'dépaquetage : 1er champ → 1er nom, etc.'],
      ['seulement la ville et les ventes', '`ville, _, ventes = paris`', '`\'Paris\'`, `120`', '`_` = « champ que je n’utilise pas »'],
      ['2 noms pour 3 champs', '`ville, cp = paris`', '`ValueError: too many values to unpack (expected 2)`', 'il faut **autant** de noms que de champs'],
      ['corriger les ventes à 130', '`paris[2] = 130`', '`TypeError: \'tuple\' object does not support item assignment`', 'un tuple est **immuable**'],
      ['idem, en recréant le tuple', '`paris = (paris[0], paris[1], 130)`', '`(\'Paris\', \'75001\', 130)`', 'un **nouveau** tuple, rangé sous le même nom'],
      ['un tuple d’un seul champ', '`("Paris")` / `("Paris",)`', 'type `str` / type `tuple`', 'c’est la **virgule** qui fait le tuple, pas les parenthèses'],
    ],
    conclusion: 'Lire : comme une liste. Modifier : impossible, on recrée (ou `list(paris)` si les champs doivent vraiment changer souvent).',
  }, {
    title: 'Je veux exploiter tous les magasins → boucle, max, sorted',
    headers: ['Je veux…', 'Code', 'Résultat (exécuté)', 'Comment on l’obtient'],
    rows: [
      ['afficher chaque ville et ses ventes', '`for ville, cp, ventes in magasins:`\n`    print(ville, ventes)`', '`Paris 120`, `Lyon 80`, `Nice 95`', 'chaque tour reçoit un tuple, dépaqueté en 3 noms'],
      ['le total des ventes', '`total = 0`\n`for ville, cp, ventes in magasins:`\n`    total += ventes`', '`295`', '120 + 80 + 95'],
      ['le magasin qui vend le plus', '`max(magasins, key=lambda m: m[2])`', '`(\'Paris\', \'75001\', 120)`', '`key` dit à `max` de comparer le champ 2 (les ventes)'],
      ['du meilleur au moins bon', '`sorted(magasins, key=lambda m: m[2],`\n`       reverse=True)`', 'Paris 120, Nice 95, Lyon 80', 'même `key`, ordre décroissant'],
      ['par ordre alphabétique', '`sorted(magasins)`', 'Lyon, Nice, Paris', 'sans `key`, Python compare le **1er champ** (puis le 2ᵉ en cas d’égalité)'],
    ],
  }, {
    title: 'Je veux repérer un stock par deux informations → un tuple comme clé',
    headers: ['Je veux…', 'Code', 'Résultat (exécuté)', 'Comment on l’obtient'],
    rows: [
      ['le stock de vélos à Lyon', '`stock[("Lyon", "vélo")]`', '`7`', 'la clé est le couple (ville, produit)'],
      ['ajouter les vélos de Nice', '`stock[("Nice", "vélo")] = 2`', 'une 3ᵉ clé `("Nice", "vélo")`', 'on modifie le **dictionnaire**, pas le tuple'],
      ['savoir si Paris a une ligne vélos', '`("Paris", "vélo") in stock`', '`True`', '`in` cherche dans les clés'],
      ['la même clé, écrite en liste', '`stock[["Lyon", "vélo"]]`', '`TypeError: unhashable type: \'list\'`', 'une clé doit être immuable : tuple oui, liste non'],
    ],
    conclusion: 'Tuple = un **enregistrement** (champs fixes, chacun son sens) ; liste = une **collection** qui grandit. Voir aussi `return a, b, c` (fiche Retours et scopes), qui renvoie un tuple.',
  }],
  pitfalls: [
    '`paris[2] = 130` → `TypeError: \'tuple\' object does not support item assignment` : recréer le tuple.',
    '`ville, cp = paris` (2 noms, 3 champs) → `ValueError: too many values to unpack`.',
    '`("Paris")` n’est **pas** un tuple mais un `str` : écrire `("Paris",)`.',
    'Une liste comme clé de dictionnaire → `TypeError: unhashable type: \'list\'` ; un tuple fonctionne.',
  ],
  takeaways: [
    'Tuple = champs fixes, immuable ; liste = collection modifiable.',
    'Lire : `t[0]` ; dépaqueter : `a, b, c = t` (autant de noms que de champs).',
    'Un tuple peut être une clé de dictionnaire.',
  ],
  related: ['python-listes', 'python-dictionnaires', 'python-scopes'],
  source: 'Exemples exécutés avec Python 3.13',
});
