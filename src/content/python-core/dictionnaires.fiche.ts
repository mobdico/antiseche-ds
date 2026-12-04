import { defineFiche } from '../../engine/types';
import { traceSims } from '../_lib/trace';

export default defineFiche({
  id: 'python-dictionnaires',
  title: 'Les dictionnaires : paires clé → valeur',
  theme: 'python-core',
  tags: ['dictionnaires', 'erreurs'],
  keywords: ['dictionnaires', 'dict', 'clés', 'hashable', 'dict', '{}', 'clé', 'valeur', 'KeyError', 'get', 'hashable', 'unhashable type', 'hash', 'True 1', 'clé dupliquée'],
  summary: 'Stocker des **paires clé → valeur**, lire, ajouter et modifier par clé, et savoir quelles clés sont autorisées.',
  message: 'Un dictionnaire range des **paires clé → valeur** : on lit, ajoute ou modifie **par clé**, jamais par position. `d.get(clé, 0)` lit sans planter, et `d[k] = d.get(k, 0) + 1` **compte** les occurrences (une table de fréquences).',
  concept: `
- Un **dictionnaire** est une collection de paires **clé-valeur**, créée avec des accolades \`{}\` et la syntaxe \`clé: valeur\`.
- On accède à une valeur avec \`dictionnaire['clé']\`, comme l’indexation des listes mais avec une **clé** au lieu d’un index numérique.
- On peut créer un dictionnaire vide avec \`{}\` puis ajouter des paires une par une avec \`dictionnaire['clé'] = valeur\`.
- Les clés doivent être **hashables** : \`str\`, \`int\`, \`float\` et \`bool\` sont autorisés, pas les \`list\` ni les \`dict\`.
- Chaque clé est **unique** : si une clé est répétée, Python conserve la **première clé** et la **dernière valeur**.
- \`hash()\` convertit une clé en entier. \`hash(True)\` vaut 1 et \`hash(False)\` vaut 0, ce qui crée des **conflits** avec les clés 1 et 0.
`,
  data: `# ville → cartons en entrepôt
stock = {"Paris": 5, "Lyon": 12, "Nice": 3}
# une vente par ligne
ventes = ["Paris", "Lyon", "Paris"]
# (client, ville)
clients = [("Ana", "Paris"), ("Bob", "Lyon"),
           ("Chloé", "Paris")]`,
  syntax: `# le stock d’une ville
stock["Lyon"]             # 12
# une ville peut-être absente
stock.get("Lille", 0)     # 0
# ouvrir ou corriger un entrepôt
stock["Lille"] = 4
# ai-je un entrepôt à Lyon ?
"Lyon" in stock           # True
# chaque ville avec son stock
for ville, qte in stock.items():
    print(ville, qte)`,
  simulators: traceSims(['dico', 'in-dico', 'items', 'cles']),
  comparisons: [{
    title: 'Je veux lire ou remplir le stock → [ ], get ou in ?',
    headers: ['Je veux…', 'Code', 'Résultat', 'Comment on l’obtient'],
    rows: [
      ['le stock de Lyon', '`stock["Lyon"]`', '`12`', 'la clé `"Lyon"` donne sa valeur'],
      ['le stock de Lille (pas d’entrepôt)', '`stock["Lille"]`', '`KeyError: \'Lille\'`', 'la clé n’existe pas'],
      ['idem, sans planter', '`stock.get("Lille", 0)`', '`0`', 'sans le 2ᵉ argument : `None`'],
      ['savoir si j’ai un entrepôt à Lyon', '`"Lyon" in stock`', '`True`', '`in` cherche dans les **clés** : `12 in stock` → `False` ; `12 in stock.values()` → `True`'],
      ['ouvrir un entrepôt à Lille', '`stock["Lille"] = 4`', '`{"Paris": 5, "Lyon": 12, "Nice": 3, "Lille": 4}`', 'la clé manque : elle est créée'],
      ['corriger le stock de Paris', '`stock["Paris"] = 8`', '`{"Paris": 8, "Lyon": 12, "Nice": 3}`', 'la clé existe : sa valeur est remplacée'],
      ['le 1er entrepôt, par position', '`stock[0]`', '`KeyError: 0`', 'pas de position dans un dictionnaire : Python cherche la **clé** 0'],
    ],
    conclusion: '`d[clé]` lit (ou plante), `d.get(clé, défaut)` lit sans planter, `d[clé] = v` crée ou remplace.',
  }, {
    title: 'Je veux compter ou regrouper → un dictionnaire qui se remplit',
    headers: ['Je veux…', 'Code', 'Résultat', 'Comment on l’obtient'],
    rows: [
      ['le nombre de ventes par ville', '`compte = {}`\n`for v in ventes:`\n`    compte[v] = compte.get(v, 0) + 1`', '`{"Paris": 2, "Lyon": 1}`', 'à la 1ʳᵉ vente d’une ville, `get` renvoie 0 ; ensuite +1'],
      ['les clients de chaque ville', '`par_ville = {}`\n`for nom, ville in clients:`\n`    par_ville.setdefault(ville, []).append(nom)`', '`{"Paris": ["Ana", "Chloé"], "Lyon": ["Bob"]}`', '`setdefault` crée la liste vide la 1ʳᵉ fois, puis on ajoute'],
    ],
  }, {
    title: 'Je veux exploiter tout le stock → parcourir, trier, résumer',
    headers: ['Je veux…', 'Code', 'Résultat', 'Comment on l’obtient'],
    rows: [
      ['afficher chaque ville avec son stock', '`for ville, qte in stock.items():`\n`    print(ville, qte)`', '`Paris 5`, `Lyon 12`, `Nice 3`', '`.items()` donne les paires (clé, valeur)'],
      ['idem, en oubliant `.items()`', '`for ville, qte in stock:`', '`ValueError: too many values to unpack (expected 2)`', 'sans `.items()` on ne parcourt que les clés : « Paris » ne se coupe pas en 2'],
      ['le stock total', '`sum(stock.values())`', '`20`', '5 + 12 + 3'],
      ['l’entrepôt le mieux fourni', '`max(stock, key=stock.get)`', '`"Lyon"`', '`key=stock.get` compare les **stocks** ; `max(stock)` seul compare les noms → `"Paris"`, le dernier dans l’alphabet'],
      ['les villes par ordre alphabétique', '`sorted(stock)`', '`["Lyon", "Nice", "Paris"]`', 'trier un dict = trier ses clés'],
      ['les entrepôts du plus au moins fourni', '`sorted(stock.items(),`\n`  key=lambda kv: kv[1], reverse=True)`', '`[("Lyon", 12), ("Paris", 5), ("Nice", 3)]`', '`kv[1]` = la quantité de chaque paire'],
    ],
    conclusion: 'Une clé doit être **non modifiable** : texte, nombre ou tuple (`{["Paris", "75"]: 5}` → `TypeError: unhashable type: \'list\'`).',
  }],
  pitfalls: [
    'Clé absente → `KeyError` ; `stock.get("Lille", 0)` évite l’erreur.',
    '`12 in stock` cherche dans les **clés** : `False`. Pour les quantités : `12 in stock.values()`.',
    '`{"Paris": 5, "Paris": 8}` ne garde qu’**une** clé : `{"Paris": 8}`. Même piège avec `1` et `True`.',
    'Une liste comme clé → `TypeError: unhashable type: \'list\'` (un tuple fonctionne).',
    'Pas d’accès par position : `stock[0]` cherche la **clé** 0.',
  ],
  takeaways: ['Accès par clé, pas par position.', 'Clés uniques et non modifiables.', 'Ajouter ou modifier : `d[clé] = valeur`.', 'Compter : `d[k] = d.get(k, 0) + 1`.'],
  related: ['nettoyage-pandas'],
  source: 'DataXp — Opérateurs et structures de données en Python, chapitre 4 (sources/python-core/dataxp-les-dictionnaires-python.pdf)',
});
