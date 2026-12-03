import { defineFiche } from '../../engine/types';
import { traceSims } from '../_lib/trace';

export default defineFiche({
  id: 'python-dictionnaires',
  title: 'Les dictionnaires : paires clé → valeur',
  theme: 'python-core',
  tags: ['dictionnaires', 'erreurs'],
  keywords: ['dictionnaires', 'dict', 'clés', 'hashable', 'dict', '{}', 'clé', 'valeur', 'KeyError', 'get', 'hashable', 'unhashable type', 'hash', 'True 1', 'clé dupliquée'],
  summary: 'Stocker des **paires clé → valeur**, lire, ajouter et modifier par clé, et savoir quelles clés sont autorisées.',
  concept: `
- Un **dictionnaire** est une collection de paires **clé-valeur**, créée avec des accolades \`{}\` et la syntaxe \`clé: valeur\`.
- On accède à une valeur avec \`dictionnaire['clé']\`, comme l’indexation des listes mais avec une **clé** au lieu d’un index numérique.
- On peut créer un dictionnaire vide avec \`{}\` puis ajouter des paires une par une avec \`dictionnaire['clé'] = valeur\`.
- Les clés doivent être **hashables** : \`str\`, \`int\`, \`float\` et \`bool\` sont autorisés, pas les \`list\` ni les \`dict\`.
- Chaque clé est **unique** : si une clé est répétée, Python conserve la **première clé** et la **dernière valeur**.
- \`hash()\` convertit une clé en entier. \`hash(True)\` vaut 1 et \`hash(False)\` vaut 0, ce qui crée des **conflits** avec les clés 1 et 0.
`,
  syntax: `d = {"clé": valeur, "clé2": valeur2}   # créer
d["clé"]                               # accéder
d["nouvelle_clé"] = valeur             # ajouter
d = {}                                 # dictionnaire vide
# clés valides : int, str, float, bool (pas list ni dict)
d.get("clé", défaut)                   # lire sans KeyError (en plus)`,
  simulators: traceSims(['dico', 'in-dico', 'cles']),
  pitfalls: [
    'Clé absente → `KeyError` ; `d.get(clé, défaut)` évite l’erreur.',
    '`{1: "un", True: "vrai"}` ne contient qu’**une** clé : `{1: "vrai"}`.',
    'Une liste comme clé → `TypeError: unhashable type: \'list\'` (un tuple fonctionne).',
    'Pas d’accès par position : `d[0]` cherche la **clé** 0.',
  ],
  takeaways: ['Accès par clé, pas par position.', 'Clés uniques et hashables.', 'Ajouter ou modifier : `d[clé] = valeur`.'],
  mentalModel: {
    title: 'La règle',
    code: `# lire : KeyError si absente
stock["Paris"]
# lire, 0 si absente
stock.get("Nice", 0)
# ajouter OU remplacer
stock["Nice"] = 3
# tester une CLÉ
"Lyon" in stock
for ville, qte in stock.items(): ...`,
  },
  comparisons: [{
    title: 'Je veux lire ou remplir un dictionnaire… → [ ], get ou in ?',
    data: `# ville → cartons
stock = {"Paris": 12, "Lyon": 5}
# une vente par ligne
ventes = ["Paris", "Lyon", "Paris"]`,
    headers: ['Je veux…', 'Code', 'Résultat', 'Comment on l’obtient'],
    rows: [
      ['le stock de Paris', '`stock["Paris"]`', '`12`', 'la clé `"Paris"` donne sa valeur'],
      ['le stock de Nice (pas d’entrepôt)', '`stock["Nice"]`', '`KeyError: \'Nice\'`', 'la clé n’existe pas'],
      ['idem, sans planter', '`stock.get("Nice", 0)`', '`0`', 'sans le 2ᵉ argument : `None`'],
      ['savoir si j’ai un entrepôt à Lyon', '`"Lyon" in stock`', '`True`', '`in` cherche dans les **clés** : `5 in stock` → `False` ; `5 in stock.values()` → `True`'],
      ['ouvrir un entrepôt à Nice, ou corriger un stock', '`stock["Nice"] = 3`', '`{"Paris": 12, "Lyon": 5, "Nice": 3}`', 'crée la clé si elle manque, la remplace sinon'],
      ['compter les ventes par ville', '`for v in ventes: compte[v] = compte.get(v, 0) + 1`', '`{"Paris": 2, "Lyon": 1}`', 'à la 1ʳᵉ vente d’une ville, `get` renvoie 0'],
      ['regrouper les clients par ville', '`par_ville.setdefault(ville, []).append(client)`', '`{"Paris": ["Ana", "Chloé"], "Lyon": ["Bob"]}`', '`setdefault` crée la liste vide la 1ʳᵉ fois'],
    ],
    conclusion: 'Compter ou regrouper sans tester : `d[k] = d.get(k, 0) + 1`.',
  }, {
    title: 'Je veux exploiter tout le dictionnaire → parcourir, trier, résumer',
    data: `stock = {"Paris": 12, "Lyon": 5, "Nice": 3}`,
    headers: ['Je veux…', 'Code', 'Résultat'],
    rows: [
      ['afficher chaque ville avec son stock', '`for ville, qte in stock.items(): print(f"{ville} : {qte}")`', '`Paris : 12`, `Lyon : 5`, `Nice : 3`'],
      ['le stock total', '`sum(stock.values())`', '`20`'],
      ['l’entrepôt le mieux fourni', '`max(stock, key=stock.get)`', '`"Paris"` : `key=stock.get` compare les **stocks** ; sans lui, `max` comparerait les noms des villes'],
      ['les villes par ordre alphabétique', '`sorted(stock)`', '`["Lyon", "Nice", "Paris"]`'],
      ['les entrepôts du plus au moins fourni', '`sorted(stock.items(), key=lambda kv: kv[1], reverse=True)`', '`[("Paris", 12), ("Lyon", 5), ("Nice", 3)]`'],
    ],
    conclusion: '`for k in d` ne donne que les **clés** ; `.items()` donne les paires. Une clé doit être **non modifiable** : texte, nombre ou tuple.',
  }],
  related: ['nettoyage-pandas'],
  source: 'DataXp — Opérateurs et structures de données en Python, chapitre 4 (sources/python-core/dataxp-les-dictionnaires-python.pdf)',
});
